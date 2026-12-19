"use strict";

// The worker is only compiled here; the case asserts that the merge validation
// (`compilation.hooks.afterChunks`) now runs for an async entrypoint and flags a
// name two of its entry modules bind differently, which the gate used to skip.
new Worker(
	/* webpackEntryOptions: { name: "merged-worker-conflict", library: { entryExports: "all" } } */
	new URL("./worker.js", import.meta.url)
);
