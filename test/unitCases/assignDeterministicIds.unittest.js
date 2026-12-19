"use strict";

const { assignDeterministicIds } = require("../../lib/ids/IdHelpers");

/** @typedef {{ name: string, id?: number }} Item */

describe("assignDeterministicIds", () => {
	it("assigns unique ids when the range can grow", () => {
		/** @type {Item[]} */
		const items = Array.from({ length: 25 }, (_, i) => ({
			name: `module-${i}-identifier`
		}));
		const used = new Set();
		assignDeterministicIds(
			items,
			(item) => item.name,
			(a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
			(item, id) => {
				const size = used.size;
				used.add(`${id}`);
				if (size === used.size) return false;
				item.id = id;
				return true;
			},
			[10],
			10,
			0,
			0
		);
		expect(used.size).toBe(25);
		expect(items.every((item) => item.id !== undefined)).toBe(true);
	});

	it("fills the range exactly without a false exhaustion (demand == range)", () => {
		/** @type {Item[]} */
		const items = Array.from({ length: 10 }, (_, i) => ({
			name: `fill-${i}-token`
		}));
		const used = new Set();
		assignDeterministicIds(
			items,
			(item) => item.name,
			(a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
			(item, id) => {
				const size = used.size;
				used.add(`${id}`);
				if (size === used.size) return false;
				item.id = id;
				return true;
			},
			[10],
			0,
			0,
			0
		);
		expect(used.size).toBe(10);
		expect(items.length).toBe(10);
	});

	it("throws instead of hanging when the fixed range is exhausted", () => {
		// 11 items, range frozen at 10: one item can never get an id.
		/** @type {Item[]} */
		const items = Array.from({ length: 11 }, (_, i) => ({
			name: `exhaust-${i}-key`
		}));
		const used = new Set();
		expect(() =>
			assignDeterministicIds(
				items,
				(item) => item.name,
				(a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
				(item, id) => {
					const size = used.size;
					used.add(`${id}`);
					if (size === used.size) return false;
					item.id = id;
					return true;
				},
				[10],
				0,
				0,
				0
			)
		).toThrow(
			/^Assigning deterministic ids failed: the id space of size \d+ is exhausted by \d+ items\./
		);
	});

	it("throws when pre-existing ids (extraSpace) leave too few free slots", () => {
		// range 10, 8 ids already used, 3 items need ids => only 2 free.
		/** @type {Item[]} */
		const items = Array.from({ length: 3 }, (_, i) => ({
			name: `extra-${i}-slot`
		}));
		const used = new Set();
		for (let i = 0; i < 8; i++) used.add(`${i}`);
		expect(() =>
			assignDeterministicIds(
				items,
				(item) => item.name,
				(a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
				(item, id) => {
					const size = used.size;
					used.add(`${id}`);
					if (size === used.size) return false;
					item.id = id;
					return true;
				},
				[10],
				0,
				8,
				0
			)
		).toThrow(/is exhausted by 3 items\./);
	});

	it("never false-throws when free ids remain, across many salts", () => {
		// range 10, 7 used, 2 free, but only 1 item needs an id.
		// A naive `attempts > range` cap would false-positive ~37% here; the
		// Set-based guard must always find the free id.
		for (let salt = 0; salt < 500; salt++) {
			/** @type {Item[]} */
			const items = [{ name: `single-${salt}-qn-${salt * 3 + 1}` }];
			const used = new Set();
			for (let i = 0; i < 9; i++) used.add(`${i}`);
			assignDeterministicIds(
				items,
				(item) => item.name,
				() => 0,
				(item, id) => {
					const size = used.size;
					used.add(`${id}`);
					if (size === used.size) return false;
					item.id = id;
					return true;
				},
				[10],
				0,
				9,
				salt
			);
			expect(items[0].id).toBe(9);
		}
	});
});
