"use strict";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

// The external `require("path")` is resolved by webpack to an `ExternalModule`,
// so `pathExt` is the real node `path` builtin at runtime.
const pathExt = require("path");

const source = fs.readFileSync(
	path.join(STATS_JSON.outputPath, "bundle.mjs"),
	"utf8"
);

// Built dynamically so the asserted phrases never appear verbatim in this file,
// which is itself embedded into the bundle being inspected.
const externalGetter = (name) =>
	`module.exports = process.${"getBuiltinModule"}(${JSON.stringify(name)});`;
const externalCreateRequire = (name) =>
	`module.exports = ${"__WEBPACK_EXTERNAL_createRequire"}_require(${JSON.stringify(
		name
	)});`;

it("should load the external at runtime", () => {
	expect(typeof pathExt).toBe("object");
	expect(typeof pathExt.join).toBe("function");
});

it("should regenerate the external loader when the builtin-getter option changes", () => {
	if (WATCH_STEP === "0") {
		// getter on -> the external is read through `process.getBuiltinModule`
		expect(source).toContain(externalGetter("path"));
		expect(source).not.toContain(externalCreateRequire("path"));
	} else {
		// getter off -> the restored external must rebuild to `createRequire`,
		// instead of replaying the stale `process.getBuiltinModule` loader
		expect(source).not.toContain(externalGetter("path"));
		expect(source).toContain(externalCreateRequire("path"));
	}
});
