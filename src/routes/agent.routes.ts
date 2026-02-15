import { Router } from "express";
import { agentController } from "../controllers/agent.controller";

const router = Router();

import { validate } from "../middleware/validate.middleware";
import { agentRequestSchema } from "../schemas/agent.schema";

// Wrap the async handler to catch errors properly or use a wrapper function
router.post("/", validate(agentRequestSchema), (req, res) => agentController.handleAgentRequest(req, res));

export default router;
