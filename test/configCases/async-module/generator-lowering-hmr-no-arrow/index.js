it("should lower HMR accept handlers to arrow-free generators", function () {
	return Promise.all([
		import("./middle.js"),
		import("./plain.js"),
		import("./suspend.js")
	]).then(function (modules) {
		const combined = modules[0].combined;
		const plain = modules[1].plain;
		const suspended = modules[2].suspended;
		expect(combined).toBe(42);
		expect(plain).toBe(33);
		expect(suspended).toBe(33);
	});
});

it("should drive the accept handlers through the generator helper", function () {
	const fs = require("fs");
	const path = require("path");
	const dir = path.dirname(__filename);
	const source = fs
		.readdirSync(dir)
		.filter(function (f) {
			return f.endsWith(".js");
		})
		.map(function (f) {
			return fs.readFileSync(path.join(dir, f), "utf8");
		})
		.join("\n");
	// `ecmaConformance: true` parses every emitted asset at the target's
	// ecmaVersion and rejects `async`/`await` and `ArrowFunctionExpression`
	// under `arrowFunction: false` — the minification-robust guarantee. This
	// presence check confirms the lowered shape; the helper property name and
	// `yield`/`function*` survive minification.
	expect(source).toContain("__webpack_require__.aG(function*");
	expect(source).toContain(["yi", "eld "].join(""));
});
