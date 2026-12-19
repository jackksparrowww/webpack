"use strict";

module.exports = {
	// Hold every emitted asset to `output.environment` (no `async`/`await`):
	// before the fix, the accept handler emitted `async`/`await` and this failed.
	ecmaConformance: true
};
