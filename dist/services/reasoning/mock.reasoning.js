"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockReasoning = exports.ReasoningAdapter = void 0;
class ReasoningAdapter {
    async decideNextStep(userMessage, previousSteps) {
        const lowerMessage = userMessage.toLowerCase();
        const isSearchRequest = lowerMessage.includes("search") || lowerMessage.includes("find") || lowerMessage.includes("buy");
        // Step 1: Logic to trigger tool (Mock AI)
        if (isSearchRequest && previousSteps.length === 0) {
            let query = "laptop"; // Default
            let maxPrice;
            // Simple extraction logic
            if (lowerMessage.includes("phone"))
                query = "phone";
            if (lowerMessage.includes("headphone"))
                query = "headphones";
            const priceMatch = userMessage.match(/(\d+)/);
            if (priceMatch) {
                maxPrice = parseInt(priceMatch[0]);
            }
            return {
                thought: `The user wants to find a ${query}. I should use the productSearch tool to find relevant items.${maxPrice ? ` They have a budget of ${maxPrice}.` : ""}`,
                requiresTool: true,
                toolName: "productSearch",
                toolInput: { query, maxPrice },
            };
        }
        // Step 2: Logic after tool execution (Synthesize answer)
        if (previousSteps.length > 0) {
            const lastObservation = previousSteps[previousSteps.length - 1]?.observation;
            return {
                thought: "I have the search results. I will assume the user wants me to list them.",
                requiresTool: false,
                finalAnswer: `Here are the products I found based on your request:\n${lastObservation}`,
            };
        }
        // Step 3: Fallback for generic chat
        return {
            thought: "The user is greeting me or asking a question I cannot answer with tools.",
            requiresTool: false,
            finalAnswer: "Hello! I am your AI shopping assistant. I can help you find products. Try saying 'Find me a phone under 1000'.",
        };
    }
}
exports.ReasoningAdapter = ReasoningAdapter;
exports.mockReasoning = new ReasoningAdapter();
//# sourceMappingURL=mock.reasoning.js.map