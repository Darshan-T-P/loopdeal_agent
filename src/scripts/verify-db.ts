
import mongoose from "mongoose";
import { InteractionModel } from "../models/interaction.model";
import { env } from "../config/env";

async function verifyDB() {
  try {
    await mongoose.connect(env.mongoUri);
    console.log("Connected to DB");

    const interactions = await InteractionModel.find({}).sort({ createdAt: -1 }).limit(2);
    
    console.log("Recent Interactions:");
    interactions.forEach(i => {
        // @ts-ignore
        console.log(`SessionID: ${i.sessionId} | User: ${i.userMessage} | Response: ${(i.finalResponse || "").substring(0, 50)}...`);
    });

    if (interactions.length > 0 && interactions[0].sessionId) {
        console.log("✅ Session ID found in latest interaction.");
    } else {
        console.log("❌ Session ID missing.");
    }

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

verifyDB();
