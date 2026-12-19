"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	output: {
		chunkFilename: "[name].js"
	},
	optimization: {
		chunkIds: "named",
		// A worker entry runs as a script with no importer, so production
		// tree-shaking would drop its exports before the merge validation reads
		// them. Keep them so the conflicting-name check is actually evaluated.
		usedExports: false
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("Test", (requests) => [
					...requests,
					path.resolve(__dirname, "extra.js")
				]);
			});
		}
	]
};
