"use strict";

/** @import { Configuration } from "../../../../" */

// A module library with `entryExports: "all"` keeps every entry module wrapped
// in its module function rather than inlined at the chunk's top level. When an
// entry module is a concatenation (it absorbed a re-exported module that
// declares a mutable `let`), its bindings sit inside that wrapper, not at the
// chunk scope. The live-binding hoisting machinery must still move them so the
// ESM export reads the live value and not a one-shot const snapshot.
/** @type {Configuration[]} */
module.exports = [
	{ concatenateModules: false, minimize: false },
	{ concatenateModules: true, minimize: false }
].map((optimization, index) => ({
	target: "node14",
	entry: {
		main: "./index.js",
		library: {
			import: ["./a.js", "./g.js", "./b.js"],
			library: { type: "module", entryExports: "all" }
		}
	},
	output: { module: true, filename: `[name]-${index}.mjs` },
	externalsType: "module",
	externals: { "./library.mjs": `./library-${index}.mjs` },
	optimization
}));
