"use strict";

/** @import { Configuration } from "../../../../" */

// `es2016` supports generators but not `async`/`await`, so the async module
// (and its HMR accept handler) are generator-lowered. The HotModuleReplacement
// plugin is added by the hot-case harness.
/** @type {Configuration} */
module.exports = {
	target: ["node", "es2016"],
	experiments: {
		topLevelAwait: true
	}
};
