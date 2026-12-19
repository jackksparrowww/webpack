"use strict";

const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

// `maxLength: 1` gives DeterministicModuleIdsPlugin a fixed range of 10 ids.
// Reserving 9 of them leaves a single free id, while two real modules need
// one — the second module cannot get an id and the space is exhausted.
/** @type {WebpackPluginInstance} */
const reserveIds = {
	apply(compiler) {
		compiler.hooks.compilation.tap("ReserveModuleIds", (compilation) => {
			compilation.hooks.moduleIds.tap(
				{ name: "ReserveModuleIds", stage: -100 },
				() => {
					const usedIds =
						compilation.usedModuleIds ||
						(compilation.usedModuleIds = new Set());
					for (let i = 0; i < 9; i++) usedIds.add(i);
				}
			);
		});
	}
};

// After DeterministicModuleIdsPlugin gave up, assign any still-id-less module
// an id so the build can finish and report only the exhaustion error instead
// of secondary "no id assigned" errors.
/** @type {WebpackPluginInstance} */
const fallbackIds = {
	apply(compiler) {
		compiler.hooks.compilation.tap("FallbackModuleIds", (compilation) => {
			compilation.hooks.moduleIds.tap(
				{ name: "FallbackModuleIds", stage: 100 },
				() => {
					const { chunkGraph } = compilation;
					let next = 999;
					for (const module of compilation.modules) {
						if (chunkGraph.getModuleId(module) === null) {
							chunkGraph.setModuleId(module, next++);
						}
					}
				}
			);
		});
	}
};

/** @type {Configuration} */
module.exports = {
	optimization: {
		moduleIds: false,
		concatenateModules: false,
		minimizer: []
	},
	plugins: [
		reserveIds,
		new webpack.ids.DeterministicModuleIdsPlugin({
			maxLength: 1,
			fixedLength: true
		}),
		fallbackIds
	]
};
