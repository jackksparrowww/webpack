"use strict";

it("should require the runtime chunk by a relative path when the entry name has a .. segment", () => {
	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	// `js/../a` is written to `a.js`, so the entry's own asset sits at the
	// output root; the runtime chunk `js/runtime` is written to `js/runtime.js`.
	const entrySource = fs.readFileSync(path.join(__dirname, "a.js"), "utf-8");
	expect(entrySource).toMatch(/require\("\.{1,2}\/[^"]*runtime\.js"\)/);
});
