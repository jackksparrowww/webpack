import fs from "fs";
import path from "path";

import { url } from "./shared.js";

// __VARIANT__ is "a" or "b" — it changes this entry module's hash so the two
// otherwise identical compilations differ only in the compilation hash. Neither
// shared.js nor nested/second.js reads it.
const variant = __VARIANT__;

// Built at runtime so the token itself is not a literal in the emitted source —
// otherwise the "no reserved name" test would match its own code.
const token = (...parts) => parts.join("");

// The content-hash portion of an emitted filename (the hex between the last `.`
// and `.mjs`), so two same-prefix configs can be compared by that alone.
const contentHashOf = (name) =>
	/** @type {string} */ (name.match(/\.([a-f0-9]+)\.mjs$/)?.[1]);

const findSecond = (stats) =>
	stats.assets.find(
		(a) => a.name.includes("second") && /\.mjs$/.test(a.name)
	).name;

it("should bake the compilation hash into urls at every depth", () => {
	const { hash } = __STATS__.children[__STATS_I__];
	expect(url.href).toContain(`/static/${hash}/assets/asset.txt`);
});

it("should change the content-hashed filename when the compilation hash changes", () => {
	const statsA = __STATS__.children[0];
	const statsB = __STATS__.children[1];
	const secondA = findSecond(statsA);
	const secondB = findSecond(statsB);

	// Neither the second entry nor the shared module reads __VARIANT__, so the only
	// thing that can move the second chunk's content hash between the two builds is
	// the deferred fill — folding the compilation hash in, as the fix restores.
	expect(contentHashOf(secondA)).not.toBe(contentHashOf(secondB));

	const dir = statsA.outputPath;
	const bytesA = fs.readFileSync(path.join(dir, secondA), "utf8");
	const bytesB = fs.readFileSync(path.join(dir, secondB), "utf8");

	expect(bytesA).toContain(`/static/${statsA.hash}/assets/asset.txt`);
	expect(bytesB).toContain(`/static/${statsB.hash}/assets/asset.txt`);
	expect(bytesA).not.toBe(bytesB);
});

it("should leave no reserved name behind", () => {
	const stats = __STATS__.children[__STATS_I__];
	const dir = stats.outputPath;
	for (const asset of stats.assets) {
		if (!/\.mjs$/.test(asset.name)) continue;
		const text = fs.readFileSync(path.join(dir, asset.name), "utf8");
		expect(text).not.toContain(token("@@webpack", "FullHash"));
		expect(text).not.toContain(token("@@webpack", "AnalyzableChunk"));
	}
});
