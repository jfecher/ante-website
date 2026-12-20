// Runs one compiled program. Each run gets a worker of its own, so that a program which never
// finishes can be stopped by terminating its worker.
import { WASI, File, OpenFile, ConsoleStdout } from '../js/vendor/wasi-shim.js';

// The program doesn't return to the event loop while it runs, so output is sent in batches
// when enough has built up or enough time has passed since the last one.
const BATCH_BYTES = 8192;
const BATCH_MILLISECONDS = 40;

self.onmessage = async ({ data }) => {
    let batch = [];
    let batchSize = 0;
    let lastFlush = performance.now();

    const flush = () => {
        if (batch.length) self.postMessage({ output: batch });
        batch = [];
        batchSize = 0;
        lastFlush = performance.now();
    };

    const stream = name => {
        const decoder = new TextDecoder();
        return new ConsoleStdout(bytes => {
            const text = decoder.decode(bytes, { stream: true });
            if (!text) return;
            const last = batch[batch.length - 1];
            if (last && last[0] === name) last[1] += text;
            else batch.push([name, text]);
            batchSize += text.length;
            if (batchSize >= BATCH_BYTES || performance.now() - lastFlush >= BATCH_MILLISECONDS) flush();
        });
    };

    // There is nothing to read from stdin, and no files
    const files = [new OpenFile(new File([])), stream('stdout'), stream('stderr')];
    const wasi = new WASI(['program'], [], files, { debug: false });

    let status = 0;
    let trap = null;
    const started = performance.now();
    try {
        const module = await WebAssembly.compile(data.wasm);
        const instance = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: wasi.wasiImport });
        status = wasi.start(instance);
    } catch (error) {
        trap = String(error.message || error);
    }
    flush();
    self.postMessage({ exit: { status, trap, milliseconds: performance.now() - started } });
};
