export interface ReasoningResult {
  thought: string;
  requiresTool: boolean;
  toolName?: string;
  toolInput?: any;
  finalAnswer?: string;
}
