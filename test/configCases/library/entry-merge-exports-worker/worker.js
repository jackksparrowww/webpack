import { parentPort } from "worker_threads";

export const fromWorker = "worker";

// The bootstrap merges this module's exports with the additional entry's,
// using `__webpack_require__.r`/`__webpack_require__.d`, after every entry
// module has run. Posting on the next turn proves that codegen ran without
// throwing, which it did not before the gate recognized async entrypoints.
setTimeout(() => {
	parentPort.postMessage("ok");
}, 0);
