"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentController = void 0;
const agent_service_1 = require("../services/agent.service");
class AgentController {
    async handleAgentRequest(req, res) {
        try {
            const { message, sessionId } = req.body;
            if (!message) {
                return res.status(400).json({ error: "Message is required" });
            }
            // Default to a temporary session if none provided (or throw error depending on requirements)
            const activeSessionId = sessionId || "default-session-" + Date.now();
            const result = await agent_service_1.agentService.runAgent(message, activeSessionId);
            return res.json(result);
        }
        catch (error) {
            console.error("Agent Controller Error:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
}
exports.agentController = new AgentController();
//# sourceMappingURL=agent.controller.js.map