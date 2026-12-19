// async by propagation AND top-level await: the awaited callback expression
// (`callbackSuspends`) is evaluated where it is written and passed into the
// accept wrapper, whose body must drive a generator instead of using `async`.
import { value } from "./leaf.js";

export const suspended = value;

if (module.hot) {
	module.hot.accept("./leaf.js", await Promise.resolve(() => {}));
}
