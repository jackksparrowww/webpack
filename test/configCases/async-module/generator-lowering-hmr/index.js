it("should lower every HMR accept shape for an async dependency to a generator", () =>
	Promise.all([
		import("./middle.js"),
		import("./plain.js"),
		import("./suspend.js")
	]).then(([{ combined }, { plain }, { suspended }]) => {
		expect(combined).toBe(42);
		expect(plain).toBe(22);
		expect(suspended).toBe(22);
	}));

it("should drive the accept handlers through the generator helper", () => {
	const fs = require("fs");
	const path = require("path");
	const dir = path.dirname(__filename);
	const source = fs
		.readdirSync(dir)
		.filter((f) => f.endsWith(".js"))
		.map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
		.join("\n");
	// `ecmaConformance: true` (in test.config.js) already parses every emitted
	// asset at the target's ecmaVersion and rejects `async`/`await` syntax —
	// that is the minification-robust guarantee. These presence checks confirm
	// the lowered shape; property names and `yield`/`function*` survive minification.
	expect(source).toContain("__webpack_require__.aG(function*");
	expect(source).toContain(["yi", "eld "].join(""));
});
