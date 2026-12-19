"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * The entry name `js/../a` carries an interior `..` segment that the on-disk
 * file (`a.js`) folds away, and the runtime chunk `js/runtime` is written to
 * `js/runtime.js`. The `require` one points at the other must stay relative to
 * the on-disk names; with the unnormalized template it pointed at a file that
 * does not exist.
 * @type {Configuration}
 */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node",
	entry: {
		"js/../a": "./index.js"
	},
	output: {
		filename: "[name].js"
	},
	optimization: {
		runtimeChunk: {
			name: "js/runtime"
		}
	}
};
