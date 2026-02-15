import { ReasoningResult } from "./types";
export declare class OllamaReasoningAdapter {
    decideNextStep(userMessage: string, previousSteps: {
        thought: string;
        action: string;
        observation: string;
    }[]): Promise<ReasoningResult>;
}
export declare const ollamaAdapter: OllamaReasoningAdapter;
//# sourceMappingURL=ollama.adapter.d.ts.map