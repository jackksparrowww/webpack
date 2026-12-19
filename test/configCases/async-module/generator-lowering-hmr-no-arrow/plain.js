// no-callback accept under `arrowFunction: false`.
import { value } from "./leaf.js";

export const plain = value;

if (module.hot) {
	module.hot.accept("./leaf.js");
}
