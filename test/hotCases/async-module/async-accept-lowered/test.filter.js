"use strict";

// Generators (and the `__webpack_require__.aG` runtime) are needed for the
// lowering; the node variant runs the bundle in this process's realm.
module.exports = (config) => config.name === "node";
