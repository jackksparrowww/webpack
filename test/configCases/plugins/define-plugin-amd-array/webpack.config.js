"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.DefinePlugin({
			DEPS: '["./a", "./b"]',
			MIXED: '["./a", Math.random() > 2 ? "./a" : "./b"]',
			LOCAL_DEPS: '["./dep"]',
			SPECIAL_DEPS: '["exports", "require"]',
			// Item offsets in the defined code fall inside the identifier's span
			A_LONG_DEFINED_DEPENDENCY_LIST: '[       "./a", "./b"]',
			// Item offsets in the defined code equal the identifier's span
			DEPSX: '[     "./a"]',
			// A defined AMD `define` array with a non-string item: the request
			// cannot be statically analyzed, so the build must surface a diagnostic
			// rather than silently dropping the whole `define()` call.
			BAD_DEPS: '["./a", 2]'
		})
	]
};
