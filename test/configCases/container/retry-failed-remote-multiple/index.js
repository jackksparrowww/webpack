"use strict";

it("should retry a sync-failing multi-external remote with the original error", async () => {
	// First attempt: both externals throw synchronously, loop exhausts, throws.
	await expect(import("syncFail/thing")).rejects.toThrow("boom-b");
	// Retry: without the fix the stale FallbackModule cache ({ exports: {} })
	// would surface as `TypeError: fn is not a function`. With the fix the
	// loop re-runs and re-throws the original error.
	await expect(import("syncFail/thing")).rejects.toThrow("boom-b");
	// A third attempt keeps re-running the loop and re-throwing.
	await expect(import("syncFail/thing")).rejects.toThrow("boom-b");
});

it("should reject concurrent imports of a failing multi-external remote", async () => {
	const outcomes = await Promise.all([
		import("syncFail/thing").then(() => "resolved", () => "rejected"),
		import("syncFail/thing").then(() => "resolved", () => "rejected")
	]);
	expect(outcomes).toEqual(["rejected", "rejected"]);
});

it("should re-run the fallback loop on async retries (single suffix)", async () => {
	// First attempt: both var externals reject asynchronously.
	let firstError;
	try {
		await import("asyncFail/thing");
	} catch (e) {
		firstError = e;
	}
	expect(firstError.message).toMatch(/B unavailable/);
	// "while loading" suffix is appended exactly once.
	expect(firstError.message.match(/while loading/g)).toHaveLength(1);

	// Retry before recovery: the loop must re-run (not reuse the cached
	// rejected promise), otherwise the suffix would be appended again.
	let retryError;
	try {
		await import("asyncFail/thing");
	} catch (e) {
		retryError = e;
	}
	expect(retryError.message).toMatch(/B unavailable/);
	expect(retryError.message.match(/while loading/g)).toHaveLength(1);
});

it("should load an async-failing multi-external remote after recovery", async () => {
	// Before recovery: still fails.
	await expect(import("asyncFail/thing")).rejects.toThrow("B unavailable");
	// Recover the externals.
	__recoverRemotes();
	// After recovery: the loop re-runs and the first external yields a
	// container, so the import resolves instead of re-rejecting with the
	// cached error.
	const mod = await import("asyncFail/thing");
	expect(mod.default).toBe("recovered-a ./thing");
});
