"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * The entry name `js/../a` carries an interior `..` segment that the on-disk
 * file (`a.mjs`) folds away. How one chunk imports another is computed from
 * the unnormalized template, which produced a specifier pointing at a file
 * that does not exist; this case holds that math to the on-disk name.
 * @type {Configuration}
 */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node",
	entry: {
		"js/../a": "./index.js",
		"js/../b": "./b.js"
	},
	output: {
		filename: "[name].mjs",
		chunkFilename: "[name].mjs",
		module: true,
		chunkFormat: "module"
	},
	optimization: {
		splitChunks: {
			chunks: "all",
			minSize: 0,
			name: "js/shared"
		}
	}
};
