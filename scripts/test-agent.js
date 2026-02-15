"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function testAgent() {
    const query = "Find me a phone under 1000";
    console.log(`Testing Agent with query: "${query}"...`);
    try {
        const response = await fetch("http://localhost:5000/api/agent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: query }),
        });
        const data = await response.json();
        console.log("Agent Response:", JSON.stringify(data, null, 2));
    }
    catch (error) {
        console.error("Error testing agent:", error);
    }
}
testAgent();
//# sourceMappingURL=test-agent.js.map