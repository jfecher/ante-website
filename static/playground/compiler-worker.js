// Runs the Ante compiler, built to WebAssembly from the `ante-wasm` crate, off the main thread.
// It checks the program as it is edited, answers the editor's questions about it (what could be
// written here, what this name's type is, where it is defined) and compiles it to C when it is run.
import { WASI, File, OpenFile, ConsoleStdout } from '../js/vendor/wasi-shim.js';

const moduleUrl = new URL('ante.wasm', import.meta.url);

async function fetchModule() {
    try {
        return await WebAssembly.compileStreaming(fetch(moduleUrl));
    } catch (_) {
        // A server which doesn't label the file as wasm can't be streamed from
        const response = await fetch(moduleUrl);
        if (!response.ok) throw new Error(`Couldn't load the compiler (${response.status})`);
        return WebAssembly.compile(await response.arrayBuffer());
    }
}

const compiled = fetchModule();
let compiler = null;
// What the compiler printed, which is only the message of a crash
let stderr = '';

async function instantiate() {
    stderr = '';
    const wasi = new WASI([], [], [
        new OpenFile(new File([])),
        ConsoleStdout.lineBuffered(() => {}),
        ConsoleStdout.lineBuffered(line => { stderr += line + '\n'; }),
    ], { debug: false });
    const instance = await WebAssembly.instantiate(await compiled, { wasi_snapshot_preview1: wasi.wasiImport });
    wasi.initialize(instance);
    return instance.exports;
}

// A string is passed as a pointer and a length. A result is a pointer to its length in 4
// bytes followed by that many bytes of JSON.
function call(name, source, ...rest) {
    const bytes = new TextEncoder().encode(source);
    const pointer = compiler.ante_playground_alloc(bytes.length);
    new Uint8Array(compiler.memory.buffer, pointer, bytes.length).set(bytes);
    const result = compiler[name](pointer, bytes.length, ...rest);
    compiler.ante_playground_free(pointer, bytes.length);

    const length = new DataView(compiler.memory.buffer).getUint32(result, true);
    const json = new TextDecoder().decode(new Uint8Array(compiler.memory.buffer, result + 4, length));
    compiler.ante_playground_free_result(result);
    return JSON.parse(json);
}

// What the page can ask for. Those about a place in the program take `offset`, the byte it is at.
const requests = {
    check: ({ source }) => call('ante_playground_check', source),
    compile: ({ source }) => call('ante_playground_compile', source),
    fixes: ({ source }) => call('ante_playground_fixes', source),
    complete: ({ source, offset }) => call('ante_playground_complete', source, offset),
    definition: ({ source, offset }) => call('ante_playground_definition', source, offset),
    // A name's type along with where it is defined, which is what is shown on hovering over it
    hover: ({ source, offset }) => ({
        text: call('ante_playground_hover', source, offset),
        definition: call('ante_playground_definition', source, offset),
    }),
};

self.onmessage = async ({ data }) => {
    try {
        compiler ??= await instantiate();
    } catch (error) {
        self.postMessage({ id: data.id, failed: String(error.message || error) });
        return;
    }
    try {
        self.postMessage({ id: data.id, result: requests[data.kind](data) });
    } catch (error) {
        // A trap leaves the compiler's memory in an unknown state, so the next request starts over
        compiler = null;
        self.postMessage({ id: data.id, crashed: stderr.trim() || String(error.message || error) });
    }
};

compiled.then(() => self.postMessage({ ready: true }), error => self.postMessage({ failed: String(error.message || error) }));
