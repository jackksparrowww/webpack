it("should not stamp a defer-only peer's evaluation error onto a successful module", async () => {
	// `a` and `b` are async modules connected only through `import defer`
	// edges, which never evaluate their target, so they are separate evaluation
	// components: one member's failure must not stamp its error onto the other.

	// Import `b` first. Building `b`'s deferred namespace for `a` evaluates `a`
	// synchronously (while `b` is still evaluating, so `a` does not await `b`);
	// `a` completes successfully, then `b` fails.
	let errorFromB = null;
	try {
		await import("./b.js");
	} catch (err) {
		errorFromB = err;
	}
	expect(errorFromB).toBeInstanceOf(Error);
	expect(errorFromB.message).toBe("async error in B");

	// `a` already evaluated successfully, and the two modules are joined only by
	// defer edges, so a later import must return `a`'s exports rather than throw
	// the peer's evaluation error.
	const aNs = await import("./a.js");
	expect(aNs.a).toBe("a-value");
});
