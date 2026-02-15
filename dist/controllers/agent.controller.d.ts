import { Request, Response } from "express";
declare class AgentController {
    handleAgentRequest(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export declare const agentController: AgentController;
export {};
//# sourceMappingURL=agent.controller.d.ts.map