"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const interaction_model_1 = require("../models/interaction.model");
const env_1 = require("../config/env");
async function verifyDB() {
    try {
        await mongoose_1.default.connect(env_1.env.mongoUri);
        console.log("Connected to DB");
        const interactions = await interaction_model_1.InteractionModel.find({}).sort({ createdAt: -1 }).limit(2);
        console.log("Recent Interactions:");
        interactions.forEach(i => {
            // @ts-ignore
            console.log(`SessionID: ${i.sessionId} | User: ${i.userMessage} | Response: ${(i.finalResponse || "").substring(0, 50)}...`);
        });
        if (interactions.length > 0 && interactions[0].sessionId) {
            console.log("✅ Session ID found in latest interaction.");
        }
        else {
            console.log("❌ Session ID missing.");
        }
        process.exit(0);
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
}
verifyDB();
//# sourceMappingURL=verify-db.js.map