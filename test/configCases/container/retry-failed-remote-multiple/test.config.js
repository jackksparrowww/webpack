"use strict";

/**
 * @param {string} name container label
 * @returns {{ get: (module: string) => Promise<() => string> }} container
 */
const makeContainer = (name) => ({
	get: (module) => Promise.resolve(() => `${name} ${module}`)
});

const state = { recovered: false };

module.exports = {
	moduleScope(scope) {
		// Synchronous failure: always throws when the factory runs.
		scope.__getSyncFailA = () => {
			throw new Error("boom-a");
		};
		scope.__getSyncFailB = () => {
			throw new Error("boom-b");
		};
		// Asynchronous failure: returns a rejected promise until recovery.
		scope.__getRemoteA = () =>
			state.recovered
				? makeContainer("recovered-a")
				: Promise.reject(new Error("A unavailable"));
		scope.__getRemoteB = () =>
			state.recovered
				? makeContainer("recovered-b")
				: Promise.reject(new Error("B unavailable"));
		scope.__recoverRemotes = () => {
			state.recovered = true;
		};
	}
};
