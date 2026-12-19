const a = require("./a.js");
const b = require("./b.js");

it("should not be reached — the build fails to assign module ids", () => {
	expect(a).toBe("a-value");
	expect(b).toBe("b-value");
});
