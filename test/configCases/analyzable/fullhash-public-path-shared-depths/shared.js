// This module ends up in two initial chunks emitted at different depths, so the
// specifier baking its URL is reserved (not all-literal) — yet the public path it
// carries resolves to a literal still holding the reserved full-hash token.
export const url = new URL("./assets/asset.txt", import.meta.url);
