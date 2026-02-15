import { ReasoningResult } from "./types";
export declare class ReasoningAdapter {
    decideNextStep(userMessage: string, previousSteps: {
        thought: string;
        action: string;
        observation: string;
    }[]): Promise<ReasoningResult>;
}
export declare const mockReasoning: ReasoningAdapter;
//# sourceMappingURL=mock.reasoning.d.ts.map