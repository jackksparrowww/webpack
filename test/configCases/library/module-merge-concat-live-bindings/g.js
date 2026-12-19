import { helper } from "./h.js";

export let gv = 1;
export function gbump() {
	gv++;
	helper();
}
