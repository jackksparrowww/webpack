"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// The case reads the code webpack generates, so the minify run leaves it alone.
	unminified: true,
	findBundle(i, options) {
		const dir = /** @type {string} */ (options.output.path);
		const prefix = /** @type {string} */ (options.name);
		const paths = [];
		const main = fs
			.readdirSync(dir)
			.find(
				(name) => name.startsWith(`${prefix}-main.`) && /\.mjs$/.test(name)
			);
		if (main) paths.push(`./${main}`);
		const nestedDir = path.join(dir, "nested");
		if (fs.existsSync(nestedDir)) {
			const second = fs
				.readdirSync(nestedDir)
				.find(
					(name) => name.startsWith(`${prefix}-second.`) && /\.mjs$/.test(name)
				);
			if (second) paths.push(`nested/${second}`);
		}
		return paths.length ? paths : undefined;
	}
};
