"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

const step = () => Number(currentWatchStep.step);

/**
 * `output.module` stays true in both steps. Only the builtin getter toggle
 * changes, so the module-graph hash would otherwise be stable and the restored
 * `ExternalModule` could replay stale loader code.
 * @type {Configuration}
 */
module.exports = {
	mode: "production",
	target: "node",
	optimization: { minimize: false },
	output: {
		module: true,
		environment: {
			nodeBuiltinModuleGetter: true
		}
	},
	externalsType: "node-commonjs",
	externals: {
		// `path` is a node core module, so the external routes through the
		// builtin getter in step 0. The entry reads its own bundle via
		// `__non_webpack_require__("fs")`, so the external tokens don't collide.
		path: "path"
	},
	cache: { type: "filesystem" },
	plugins: [
		(compiler) => {
			// Step 0 routes node core modules through `process.getBuiltinModule`;
			// step 1 turns it off, so a restored `ExternalModule` must rebuild
			// to `createRequire`. Read here so each restartCompiler step sees it.
			compiler.options.output.environment.nodeBuiltinModuleGetter =
				step() === 0;
		}
	]
};
