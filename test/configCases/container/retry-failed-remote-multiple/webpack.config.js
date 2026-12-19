"use strict";

const { ContainerReferencePlugin } = require("../../../../").container;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		chunkFilename: "[id].js"
	},
	optimization: {
		chunkIds: "named",
		moduleIds: "named"
	},
	plugins: [
		new ContainerReferencePlugin({
			remoteType: "var",
			remotes: {
				// Two var externals that always throw synchronously; the
				// FallbackModule loop exhausts and the factory throws,
				// exercising the stale-cache-after-sync-throw path.
				syncFail: ["var __getSyncFailA()", "var __getSyncFailB()"],
				// Two var externals that reject async before recovery and
				// yield containers after __recoverRemotes(), exercising the
				// stale-rejected-promise and recovery paths.
				asyncFail: ["var __getRemoteA()", "var __getRemoteB()"]
			}
		})
	]
};
