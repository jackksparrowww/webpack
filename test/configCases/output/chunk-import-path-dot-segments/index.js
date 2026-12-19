import value from "./shared.js";

it("should link the shared chunk by a relative specifier when the entry name has a .. segment", () => {
	expect(value).toBe("shared");
	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	// `js/../a` is written to `a.mjs`, so the entry's own asset sits at the
	// output root; the shared chunk `js/shared` is written to `js/shared.mjs`.
	const entrySource = fs.readFileSync(
		path.join(__dirname, "a.mjs"),
		"utf-8"
	);
	expect(entrySource).toMatch(
		/import \* as __webpack_chunk_\d+__ from "\.{1,2}\/[^"]*shared\.mjs";/
	);
});
