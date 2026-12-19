"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// `__VARIANT__` changes only the compilation hash; the shared `new URL` sits in
// two initial chunks at different depths under a `[fullhash]` public path.

/**
 * @param {string} variant a value the main entry bakes in, giving the two otherwise
 * identical compilations different compilation hashes
 * @returns {Configuration} the config
 */
const base = (variant) => ({
	name: variant,
	target: "node",
	mode: "production",
	devtool: false,
	entry: {
		main: "./main.js",
		second: "./nested/second.js"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	},
	output: {
		module: true,
		publicPath: "static/[fullhash]/",
		filename: `${variant}-[name].[contenthash].mjs`,
		assetModuleFilename: "assets/[name][ext]"
	},
	optimization: {
		realContentHash: false,
		concatenateModules: false,
		splitChunks: false,
		chunkIds: "named",
		minimize: false
	},
	plugins: [
		new webpack.DefinePlugin({
			__VARIANT__: JSON.stringify(variant)
		}),
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("DepthTest", (compilation) => {
					compilation.hooks.afterChunks.tap("DepthTest", (chunks) => {
						for (const chunk of chunks) {
							if (chunk.name === "second") {
								chunk.filenameTemplate = `nested/${variant}-[name].[contenthash].mjs`;
							}
						}
					});
				});
			}
		}
	]
});

/** @type {Configuration[]} */
module.exports = [base("a"), base("b")];
