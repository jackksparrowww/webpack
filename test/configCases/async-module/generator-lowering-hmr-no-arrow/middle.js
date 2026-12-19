// async by propagation with `arrowFunction: false`: the lowered accept handler
// must use `function`/`function*` (no arrows) just like the surrounding body.
import { value } from "./leaf.js";

export const combined = value + 9;

if (module.hot) {
	module.hot.accept("./leaf.js", function () {});
}
