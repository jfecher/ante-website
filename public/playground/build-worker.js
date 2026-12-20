// Builds the C which the Ante compiler emits into a WebAssembly program, using a build of
// clang and wasm-ld which itself runs in WebAssembly (https://yowasp.org). It is large, so it
// is only downloaded when a program is first run, and the browser caches it from then on.
const TOOLCHAIN = 'https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20695-13/gen/bundle.js';

// As the native compiler passes to cc
const FLAGS = ['-O1', '-fno-strict-aliasing', '-fwrapv', '-w'];

let toolchain = null;
// The runtime is the same for every program, so it is compiled once
let runtime = null;

async function clang(files, args) {
    let output = '';
    const decoder = new TextDecoder();
    const collect = bytes => { if (bytes) output += decoder.decode(bytes, { stream: true }); };
    try {
        const result = await toolchain.runClang(['clang', ...args], files, { stdout: collect, stderr: collect });
        return { files: result, output };
    } catch (error) {
        // clang exiting with an error is thrown as an Exit, with what it printed in `output`
        return { failed: output || String(error.message || error) };
    }
}

async function build(c) {
    if (!toolchain) {
        self.postMessage({ stage: 'download' });
        const fetchProgress = ({ doneLength, totalLength }) => {
            self.postMessage({ progress: totalLength ? doneLength / totalLength : 0 });
        };
        try {
            const loaded = await import(TOOLCHAIN);
            // Its files are downloaded by the first command run, so run one which does nothing else
            await loaded.runLLVM(['clang', '--version'], {}, { stdout: () => {}, stderr: () => {}, fetchProgress });
            toolchain = loaded;
        } catch (error) {
            return { unavailable: "Couldn't download the C compiler used to build programs. Check your connection and try again." };
        }
    }

    if (!runtime) {
        const response = await fetch(new URL('runtime.c', import.meta.url));
        if (!response.ok) return { unavailable: "Couldn't load Ante's runtime to build programs with." };
        const built = await clang({ 'runtime.c': await response.text() }, [...FLAGS, '-c', 'runtime.c', '-o', 'runtime.o']);
        if (built.failed) return { failed: built.failed };
        runtime = built.files['runtime.o'];
    }

    self.postMessage({ stage: 'build' });
    const built = await clang({ 'program.c': c, 'runtime.o': runtime }, [...FLAGS, 'program.c', 'runtime.o', '-o', 'program.wasm']);
    if (built.failed) return { failed: built.failed };
    return { wasm: built.files['program.wasm'] };
}

self.onmessage = async ({ data }) => {
    let result;
    try {
        result = await build(data.c);
    } catch (error) {
        result = { failed: String(error.message || error) };
    }
    self.postMessage({ id: data.id, ...result });
};
