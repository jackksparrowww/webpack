"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// `es2016` supports generators but not `async`/`await`, so async modules are
// lowered to generator functions. Combined with HMR, the accept handler that
// re-imports an async dependency must be lowered too.
/** @type {Configuration} */
module.exports = {
	target: ["node", "es2016"],
	plugins: [new webpack.HotModuleReplacementPlugin()],
	experiments: {
		topLevelAwait: true
	}
};
