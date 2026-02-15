import { BaseTool } from "./base.tool";
export declare class ProductSearchTool extends BaseTool {
    name: string;
    description: string;
    execute(input: {
        query: string;
        maxPrice?: number;
    }): Promise<any>;
}
//# sourceMappingURL=productSearch.tool.d.ts.map