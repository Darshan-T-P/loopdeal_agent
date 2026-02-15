import { ollamaAdapter } from "./ollama.adapter";
import { mockReasoning } from "./mock.reasoning";

// Export the selected adapter. verify that you change the agent calling code to import from here.
export const reasoningAdapter = mockReasoning;
