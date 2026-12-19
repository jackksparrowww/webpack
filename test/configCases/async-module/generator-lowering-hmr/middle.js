// async by propagation: importing an async module makes this module async too,
// so on a target without `async`/`await` its body is generator-lowered. The
// accept handler with a callback must be lowered too.
import { value } from "./leaf.js";

export const combined = value + 20;

if (module.hot) {
	module.hot.accept("./leaf.js", () => {
		// re-read after an update
	});
}
