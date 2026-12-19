"use strict";

const supportsProcessGetBuiltinModule = require("../../../helpers/supportsProcessGetBuiltinModule");

// Step 0 emits `process.getBuiltinModule` (Node >= 22.3).
module.exports = () => supportsProcessGetBuiltinModule();
