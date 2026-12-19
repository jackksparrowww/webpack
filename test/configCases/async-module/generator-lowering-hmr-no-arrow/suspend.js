// `callbackSuspends` under `arrowFunction: false`: the awaited callback
// expression is evaluated where it is written and passed into the wrapper,
// whose body must drive a generator without `async`/`await` or arrows.
import { value } from "./leaf.js";

export const suspended = value;

if (module.hot) {
	module.hot.accept("./leaf.js", await Promise.resolve(function () {}));
}
