"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentService = void 0;
const interaction_model_1 = require("../models/interaction.model");
const reasoning_1 = require("./reasoning");
const tool_service_1 = require("./tool.service");
class AgentService {
    constructor() {
        this.MAX_STEPS = 5;
    }
    async runAgent(userMessage, sessionId) {
        console.log(`🤖 New Agent Request: "${userMessage}" (Session: ${sessionId})`);
        // 0. Fetch Conversation History (Memory)
        const history = await interaction_model_1.InteractionModel.find({ sessionId, status: "completed" })
            .sort({ createdAt: -1 })
            .limit(5) // Remember last 5 turns
            .select("userMessage finalResponse");
        // Convert history to format suitable for reasoning adapter
        // We reverse it because we fetched with sort -1 (newest first)
        const conversationHistory = history.reverse().map(h => `User: ${h.userMessage}\nAssistant: ${h.finalResponse}`);
        // Join history to prepend to current message or pass context object
        // For now, simpler to verify is to just log it, but in reality we'd pass it to decideNextStep
        // We'll prepend it to the userMessage for the adapter 
        const contextAwareMessage = conversationHistory.length > 0
            ? `History:\n${conversationHistory.join("\n")}\n\nCurrent Request: ${userMessage}`
            : userMessage;
        // 1. Create Initial Interaction Record
        const interaction = await interaction_model_1.InteractionModel.create({
            sessionId,
            userMessage,
            reasoningLogs: [],
            status: "pending",
        });
        let stepsFound = 0;
        let finalAnswer = "";
        // We keep track of the conversation context for the reasoning adapter
        const previousSteps = [];
        try {
            // 2. Start ReAct Loop
            while (stepsFound < this.MAX_STEPS) {
                // A. Reasoning Step
                console.log(`[ReAct] Step ${stepsFound + 1}: Reasoning...`);
                // Pass the context-aware message to the adapter
                const decision = await reasoning_1.reasoningAdapter.decideNextStep(contextAwareMessage, previousSteps);
                console.log(`🧠 Thought: ${decision.thought}`);
                const currentLog = {
                    thought: decision.thought,
                    timestamp: new Date(),
                };
                if (decision.finalAnswer) {
                    finalAnswer = decision.finalAnswer;
                    currentLog.action = "Final Answer";
                    currentLog.observation = finalAnswer;
                    interaction.reasoningLogs.push(currentLog);
                    break; // Exit loop
                }
                if (decision.requiresTool && decision.toolName) {
                    // B. Action Step
                    console.log(`🛠️ Action: ${decision.toolName} with input`, decision.toolInput);
                    currentLog.action = `Call ${decision.toolName} with ${JSON.stringify(decision.toolInput)}`;
                    // C. Observation Step
                    const observation = await tool_service_1.toolService.executeTool(decision.toolName, decision.toolInput);
                    console.log(`👀 Observation: ${observation.substring(0, 100)}...`);
                    currentLog.observation = observation;
                    previousSteps.push({
                        thought: decision.thought,
                        action: currentLog.action,
                        observation: observation,
                    });
                }
                else {
                    // Fallback: Model returned requiresTool=false but no finalAnswer
                    // Force a break to prevent infinite loops if model is confused
                    console.warn("⚠️ Model did not provide final answer or tool action.");
                    finalAnswer = "I am not sure how to proceed. Please clarify your request.";
                    currentLog.action = "Error";
                    currentLog.observation = "Model stuck.";
                    interaction.reasoningLogs.push(currentLog);
                    break;
                }
                interaction.reasoningLogs.push(currentLog);
                // Save intermediate state
                await interaction.save();
                stepsFound++;
            }
            if (!finalAnswer && stepsFound >= this.MAX_STEPS) {
                finalAnswer = "I reached the maximum number of reasoning steps without a final answer.";
            }
            // 3. Finalize Interaction
            interaction.finalResponse = finalAnswer || "I could not find an answer within the limit.";
            interaction.status = "completed";
            await interaction.save();
            return {
                interactionId: interaction._id,
                finalResponse: interaction.finalResponse,
                logs: interaction.reasoningLogs,
            };
        }
        catch (error) {
            console.error("❌ Agent Error:", error);
            interaction.status = "failed";
            interaction.metadata = { error: error.message };
            await interaction.save();
            throw error;
        }
    }
}
exports.agentService = new AgentService();
//# sourceMappingURL=agent.service.js.map