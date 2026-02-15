"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toolService = void 0;
const productSearch_tool_1 = require("./tools/productSearch.tool");
class ToolService {
    constructor() {
        this.tools = new Map();
        this.registerTool(new productSearch_tool_1.ProductSearchTool());
    }
    registerTool(tool) {
        this.tools.set(tool.name, tool);
    }
    getTool(name) {
        return this.tools.get(name);
    }
    async executeTool(name, input) {
        const tool = this.tools.get(name);
        if (!tool) {
            return `Error: Tool '${name}' not found.`;
        }
        try {
            console.log(`🛠️ Executing Tool: ${name} with input:`, input);
            const output = await tool.execute(input);
            return typeof output === "string" ? output : JSON.stringify(output);
        }
        catch (error) {
            return `Error executing tool '${name}': ${error.message}`;
        }
    }
    getToolsMetadata() {
        return Array.from(this.tools.values()).map((tool) => ({
            name: tool.name,
            description: tool.description,
        }));
    }
}
exports.toolService = new ToolService();
//# sourceMappingURL=tool.service.js.map