import { Request, Response } from "express";
import { agentService } from "../services/agent.service";

class AgentController {
  async handleAgentRequest(req: Request, res: Response) {
    try {
      const { message, sessionId } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Default to a temporary session if none provided (or throw error depending on requirements)
      const activeSessionId = sessionId || "default-session-" + Date.now();

      const result = await agentService.runAgent(message, activeSessionId);
      return res.json(result);
    } catch (error: any) {
      console.error("Agent Controller Error:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
}

export const agentController = new AgentController();
