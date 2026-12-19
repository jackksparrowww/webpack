"use strict";

module.exports = {
	unminified: true,
	findBundle() {
		return ["./a.mjs", "./b.mjs"];
	}
};
