import { BaseTool } from "./tools/base.tool";
import { ProductSearchTool } from "./tools/productSearch.tool";

class ToolService {
  private tools: Map<string, BaseTool> = new Map();

  constructor() {
    this.registerTool(new ProductSearchTool());
  }

  registerTool(tool: BaseTool) {
    this.tools.set(tool.name, tool);
  }

  getTool(name: string): BaseTool | undefined {
    return this.tools.get(name);
  }

  async executeTool(name: string, input: any): Promise<string> {
    const tool = this.tools.get(name);
    if (!tool) {
      return `Error: Tool '${name}' not found.`;
    }

    try {
      console.log(`🛠️ Executing Tool: ${name} with input:`, input);
      const output = await tool.execute(input);
      return typeof output === "string" ? output : JSON.stringify(output);
    } catch (error: any) {
      return `Error executing tool '${name}': ${error.message}`;
    }
  }

  getToolsMetadata(): { name: string; description: string }[] {
    return Array.from(this.tools.values()).map((tool) => ({
      name: tool.name,
      description: tool.description,
    }));
  }
}

export const toolService = new ToolService();
