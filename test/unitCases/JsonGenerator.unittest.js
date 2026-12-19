"use strict";

const path = require("path");
const RequestShortener = require("../../lib/util/RequestShortener");
const RuntimeTemplate = require("../../lib/template/RuntimeTemplate");
const JsonGenerator = require("../../lib/json/JsonGenerator");

/** @import { OutputNormalizedWithDefaults as OutputOptions } from "../../lib/config/defaults" */
/** @import Compilation from "../../lib/Compilation" */

const testDirectory = path.resolve(__dirname, "..");

/**
 * Builds a `RuntimeTemplate` over a compilation that holds only these options,
 * mirroring the helper in `RuntimeTemplate.unittest.js`.
 * @param {{ environment: Partial<OutputOptions["environment"]> }} outputOptions the output options the tested methods read
 * @returns {RuntimeTemplate} a runtime template over a compilation that holds only these options
 */
const createRuntimeTemplate = (outputOptions) => {
	const compilation = /** @type {Compilation} */ ({
		options: { output: outputOptions, optimization: {} }
	});
	return new RuntimeTemplate(
		compilation,
		compilation.options.output,
		new RequestShortener(testDirectory)
	);
};

/**
 * A minimal accumulating hash like the one `updateHash` writes into. The
 * `Hash` interface only requires `update` returning `this`, but the value
 * matters: webpack serializes a digest, so two `digest()`s equal here means
 * the same hash reached the code-generation cache key.
 * @returns {{ update: (s: string) => any, digest: () => string }} an in-memory hash that concatenates updates
 */
const createHash = () => {
	let value = "";
	return {
		update(chunk) {
			value += String(chunk);
			return this;
		},
		digest() {
			return value;
		}
	};
};

/**
 * Runs the generator's `updateHash` and returns the accumulated digest.
 * @param {JsonGenerator} generator generator under test
 * @param {{ runtimeTemplate?: RuntimeTemplate }} context context handed to `updateHash`
 * @returns {string} the digest the generator produced
 */
const digestFor = (generator, context) => {
	const hash = createHash();
	generator.updateHash(/** @type {any} */ (hash), /** @type {any} */ (context));
	return hash.digest();
};

// An ES5 target turns every ES2015+ grammar flag off, so an own `__proto__`
// key cannot be kept through a computed property and `renderConst()` yields
// `var`.
const es5 = createRuntimeTemplate({
	environment: {
		arrowFunction: false,
		asyncFunction: false,
		bigIntLiteral: false,
		const: false,
		destructuring: false,
		dynamicImport: false,
		forOf: false,
		generator: false,
		let: false,
		logicalAssignment: false,
		methodShorthand: false,
		optionalChaining: false,
		spread: false,
		templateLiteral: false
	}
});
// A current target leaves every ES2015+ flag on: computed property keys are
// available and `renderConst()` yields `const`.
const modern = createRuntimeTemplate({
	environment: {
		arrowFunction: true,
		asyncFunction: true,
		bigIntLiteral: true,
		const: true,
		destructuring: true,
		dynamicImport: true,
		forOf: true,
		generator: true,
		let: true,
		logicalAssignment: true,
		methodShorthand: true,
		optionalChaining: true,
		spread: true,
		templateLiteral: true
	}
});

describe("JsonGenerator.updateHash", () => {
	it("hashes the JSONParse option", () => {
		const withJsonParse = new JsonGenerator({ JSONParse: true });
		const withoutJsonParse = new JsonGenerator({ JSONParse: false });
		expect(digestFor(withJsonParse, { runtimeTemplate: modern })).toContain(
			"json-parse"
		);
		expect(
			digestFor(withoutJsonParse, { runtimeTemplate: modern })
		).not.toContain("json-parse");
	});

	it("produces the same digest for the same environment", () => {
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: modern })).toBe(
			digestFor(generator, { runtimeTemplate: modern })
		);
		expect(digestFor(generator, { runtimeTemplate: es5 })).toBe(
			digestFor(generator, { runtimeTemplate: es5 })
		);
	});

	it("does not hash the computed-key branch when computed keys are supported", () => {
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: modern })).not.toContain(
			"no-computed-property-keys"
		);
	});

	it("hashes the computed-key branch when the target cannot parse them", () => {
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: es5 })).toContain(
			"no-computed-property-keys"
		);
	});

	it("hashes the renderConst() outcome (const/let/var)", () => {
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: modern })).toContain(
			"|const"
		);
		expect(digestFor(generator, { runtimeTemplate: es5 })).toContain("|var");
	});

	it("produces a different digest for an ES5 target than for a modern one", () => {
		// The bug: a shared cache served the modern `{ ["__proto__"]: 1 }` form
		// to an ES5 build because updateHash ignored the environment. With the
		// environment hashed, the digest has to change with the target.
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: modern })).not.toBe(
			digestFor(generator, { runtimeTemplate: es5 })
		);
	});

	it("distinguishes a const-only difference from a modern target", () => {
		// `renderConst()` reads `const` then `let`; turning only `const` off
		// keeps computed property keys but changes the declaration keyword.
		const noConst = createRuntimeTemplate({
			environment: { const: false, let: true, methodShorthand: true }
		});
		const generator = new JsonGenerator({});
		expect(digestFor(generator, { runtimeTemplate: modern })).not.toBe(
			digestFor(generator, { runtimeTemplate: noConst })
		);
		expect(digestFor(generator, { runtimeTemplate: noConst })).toContain(
			"|let"
		);
	});

	it("keeps the JSONParse decision distinct from the environment ones", () => {
		const generator = new JsonGenerator({ JSONParse: true });
		const digest = digestFor(generator, { runtimeTemplate: es5 });
		expect(digest).toContain("json-parse");
		expect(digest).toContain("no-computed-property-keys");
		expect(digest).toContain("|var");
	});

	describe("without a runtimeTemplate", () => {
		// `runtimeTemplate` is optional on `UpdateHashContext`; an absent
		// runtime template must not throw, and only the option decision
		// remains (the pre-#23366 behavior).
		it("does not hash the environment branches and does not throw", () => {
			const generator = new JsonGenerator({ JSONParse: true });
			expect(digestFor(generator, {})).toBe("json-parse");
		});

		it("produces an empty digest with no options and no runtimeTemplate", () => {
			const generator = new JsonGenerator({});
			expect(digestFor(generator, {})).toBe("");
		});
	});
});
