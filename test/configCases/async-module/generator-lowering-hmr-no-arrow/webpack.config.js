"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// `es2016` (generators, no `async`/`await`) with `arrowFunction: false` forces
// the generator-lowered accept handler into its `function`/`function*` form.
/** @type {Configuration} */
module.exports = {
	target: ["node", "es2016"],
	plugins: [new webpack.HotModuleReplacementPlugin()],
	output: {
		environment: { arrowFunction: false }
	},
	experiments: {
		topLevelAwait: true
	}
};
