// async by propagation: an accept handler WITHOUT a callback must still avoid
// `async`/`await` when the module is generator-lowered.
import { value } from "./leaf.js";

export const plain = value;

if (module.hot) {
	module.hot.accept("./leaf.js");
}
