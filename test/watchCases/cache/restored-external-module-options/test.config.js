"use strict";

module.exports = {
	// The case reads the loader webpack generates for the external.
	unminified: true,
	// Step 0 fills the filesystem pack; step 1 restores it and must rebuild the
	// `ExternalModule` under the changed option — a single watch run would keep
	// the in-memory module and hide the stale-cache path.
	restartCompiler: true
};
