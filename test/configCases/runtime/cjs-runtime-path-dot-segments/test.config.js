"use strict";

module.exports = {
	unminified: true,
	findBundle() {
		return ["./js/runtime.js", "./a.js"];
	}
};
