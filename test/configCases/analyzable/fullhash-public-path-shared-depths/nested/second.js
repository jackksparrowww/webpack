import { url } from "../shared.js";

// The `it` call ensures the URL reference is not tree-shaken from this entry's
// chunk: the "should change the content-hashed filename" test in main reads this
// chunk's emitted bytes, which must carry the baked compilation hash.
it("should bake the URL at the nested depth", () => {
	const { hash } = __STATS__.children[__STATS_I__];
	expect(url.href).toContain(`/static/${hash}/assets/asset.txt`);
});
