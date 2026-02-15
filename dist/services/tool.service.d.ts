import { BaseTool } from "./tools/base.tool";
declare class ToolService {
    private tools;
    constructor();
    registerTool(tool: BaseTool): void;
    getTool(name: string): BaseTool | undefined;
    executeTool(name: string, input: any): Promise<string>;
    getToolsMetadata(): {
        name: string;
        description: string;
    }[];
}
export declare const toolService: ToolService;
export {};
//# sourceMappingURL=tool.service.d.ts.map