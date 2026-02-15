"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const agent_controller_1 = require("../controllers/agent.controller");
const router = (0, express_1.Router)();
// Wrap the async handler to catch errors properly or use a wrapper function
router.post("/", (req, res) => agent_controller_1.agentController.handleAgentRequest(req, res));
exports.default = router;
//# sourceMappingURL=agent.routes.js.map