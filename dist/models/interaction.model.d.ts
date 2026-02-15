import mongoose, { Document } from "mongoose";
export interface IReasoningLog {
    thought: string;
    action?: string;
    observation?: string;
    timestamp: Date;
}
export interface IInteraction extends Document {
    sessionId: string;
    userMessage: string;
    reasoningLogs: IReasoningLog[];
    finalResponse?: string;
    status: "pending" | "completed" | "failed";
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}
export declare const InteractionModel: mongoose.Model<IInteraction, {}, {}, {}, mongoose.Document<unknown, {}, IInteraction, {}, mongoose.DefaultSchemaOptions> & IInteraction & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IInteraction>;
//# sourceMappingURL=interaction.model.d.ts.map