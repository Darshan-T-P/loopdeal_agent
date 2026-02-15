"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ollamaAdapter = exports.OllamaReasoningAdapter = void 0;
const axios_1 = __importDefault(require("axios"));
const tool_service_1 = require("../tool.service");
const OLLAMA_URL = "http://localhost:11434/api/generate";
const MODEL_NAME = "llama3";
class OllamaReasoningAdapter {
    async decideNextStep(userMessage, previousSteps) {
        // 1. Construct System Prompt
        const tools = tool_service_1.toolService.getToolsMetadata();
        const toolsDesc = tools
            .map((t) => `- ${t.name}: ${t.description}`)
            .join("\n");
        const systemPrompt = `
You are a ReAct agent. You solve problems by reasoning and acting.
You have access to the following tools:
${toolsDesc}

RULES:
1. You run in a loop: Thought -> Action -> Observation -> Thought ...
2. At each step, output strictly JSON.
3. Your JSON must strictly follow this schema:
{
  "thought": "your reasoning here",
  "requiresTool": boolean,
  "toolName": "name of tool if requiresTool is true",
  "toolInput": { "arg": "value" } (if requiresTool is true),
  "finalAnswer": "your final response to the user if no tool is needed"
}
4. If you have enough information to answer, set "requiresTool" to false and provide "finalAnswer".
5. If you need more information, set "requiresTool" to true and provide "toolName" and "toolInput".
6. Do NOT output markdown. Do NOT output code fences. Do NOT output anything other than JSON.
    `;
        // 2. Construct User Context
        let prompt = `User Request: "${userMessage}"\n\n`;
        if (previousSteps.length > 0) {
            prompt += "History:\n";
            previousSteps.forEach((step, index) => {
                prompt += `Step ${index + 1}:\n`;
                prompt += `Thought: ${step.thought}\n`;
                prompt += `Action: ${step.action}\n`;
                prompt += `Observation: ${step.observation}\n\n`;
            });
        }
        prompt += "Next Step (JSON only):";
        try {
            // 3. Call Ollama
            console.log("🤔 Asking Ollama (llama3)...");
            const response = await axios_1.default.post(OLLAMA_URL, {
                model: MODEL_NAME,
                prompt: prompt,
                system: systemPrompt,
                stream: false,
                format: "json", // Enforce JSON mode if supported by Ollama/Model
                options: {
                    temperature: 0 // Deterministic
                }
            });
            let responseText = response.data.response;
            // 4. Clean and Parse JSON
            // Remove any potential markdown fences if the model ignores the instruction
            responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
            const result = JSON.parse(responseText);
            // Validate structure (basic check)
            if (!result.thought || (result.requiresTool === undefined)) {
                throw new Error("Invalid JSON structure from LLM");
            }
            return {
                thought: result.thought,
                requiresTool: result.requiresTool,
                toolName: result.toolName,
                toolInput: result.toolInput,
                finalAnswer: result.finalAnswer,
            };
        }
        catch (error) {
            console.error("❌ Ollama Reasoning Error:", error.message);
            if (error.response?.data) {
                console.error("Ollama Details:", error.response.data);
            }
            // Attempt to list available models for debugging
            try {
                const tagsResponse = await axios_1.default.get("http://localhost:11434/api/tags");
                console.error("Available Ollama Models:", tagsResponse.data?.models?.map((m) => m.name));
            }
            catch (tagError) {
                console.error("Could not fetch available models.");
            }
            // Fallback to prevent crash
            return {
                thought: "I encountered an error connecting to my brain (Ollama). I cannot proceed.",
                requiresTool: false,
                finalAnswer: "I apologize, but I am currently unable to reason about your request due to an internal system error. Please ensure Ollama is running and the 'llama3' model is pulled.",
            };
        }
    }
}
exports.OllamaReasoningAdapter = OllamaReasoningAdapter;
exports.ollamaAdapter = new OllamaReasoningAdapter();
//# sourceMappingURL=ollama.adapter.js.map