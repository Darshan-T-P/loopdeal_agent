import mongoose, { Schema, Document } from "mongoose";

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

const ReasoningLogSchema = new Schema<IReasoningLog>({
  thought: { type: String, required: true },
  action: { type: String },
  observation: { type: String },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const InteractionSchema = new Schema<IInteraction>(
  {
    sessionId: { type: String, required: true, index: true },
    userMessage: { type: String, required: true },
    reasoningLogs: [ReasoningLogSchema],
    finalResponse: { type: String },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const InteractionModel = mongoose.model<IInteraction>(
  "Interaction",
  InteractionSchema
);
