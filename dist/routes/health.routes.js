"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get("/", (_req, res) => {
    res.json({
        status: "OK",
        message: "Agentic Commerce Backend Running",
    });
});
exports.default = router;
//# sourceMappingURL=health.routes.js.map