import * as library from "./library.mjs";

it("should keep live bindings live for re-exported inner module of concatenated entry", () => {
	expect(library.clive).toBe(1);
	library.cbump();
	expect(library.clive).toBe(2);
	library.cbump();
	expect(library.clive).toBe(3);
});

it("should keep live bindings live for direct export from concat entry root", () => {
	expect(library.gv).toBe(1);
	library.gbump();
	expect(library.gv).toBe(2);
	library.gbump();
	expect(library.gv).toBe(3);
});

it("should keep live bindings live for own (non-concatenated) entry module", () => {
	expect(library.own).toBe(10);
	library.ownBump();
	expect(library.own).toBe(11);
});
