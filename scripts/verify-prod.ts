
import axios from "axios";
import { env } from "../src/config/env";

const BASE_URL = `http://localhost:${env.PORT}`;

async function runVerification() {
  console.log("🔍 Starting Production Readiness Verification...");

  try {
    // 1. Health Check & Security Headers
    console.log("\n1️⃣ Testing Health Endpoint & Security Headers...");
    const healthRes = await axios.get(`${BASE_URL}/api/health`);
    
    if (healthRes.status === 200) {
      console.log("✅ Health check passed");
    } else {
      console.error("❌ Health check failed");
    }

    const headers = healthRes.headers;
    if (headers["x-dns-prefetch-control"] && headers["x-frame-options"]) {
      console.log("✅ Helmet security headers detected");
    } else {
      console.warn("⚠️ Helmet security headers missing or not standard");
    }

    // 2. Swagger Documentation
    console.log("\n2️⃣ Testing Swagger Documentation...");
    try {
      const docsRes = await axios.get(`${BASE_URL}/api/docs/`);
      if (docsRes.status === 200) {
        console.log("✅ Swagger UI is accessible");
      }
    } catch (e) {
      console.error("❌ Swagger UI not accessible");
    }

    // 3. Validation Middleware
    console.log("\n3️⃣ Testing Validation Middleware...");
    // Assuming there's an agent endpoint like POST /api/agent/chat
    // We send invalid data to trigger validation error
    try {
      await axios.post(`${BASE_URL}/api/agent`, {
        // Missing required fields
      });
      console.error("❌ Validation failure expected but request succeeded");
    } catch (error: any) {
      if (error.response && error.response.status === 400 && error.response.data.status === "fail") {
        console.log("✅ Validation middleware correctly rejected invalid request");
      } else {
        console.error("❌ Unexpected error response for validation test:");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", JSON.stringify(error.response.data, null, 2));
        } else {
            console.error(error.message);
        }
      }

    }

    console.log("\n🎉 Verification Complete!");
    
  } catch (error: any) {
    console.error("\n❌ Verification Script Failed:", error.message);
    if (error.code === 'ECONNREFUSED') {
        console.error("👉 Make sure the server is running!");
    }
  }
}

runVerification();
