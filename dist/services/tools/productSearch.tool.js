"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductSearchTool = void 0;
const base_tool_1 = require("./base.tool");
const PRODUCTS = [
    { id: "1", name: "MacBook Pro 16", price: 2500, category: "Laptop" },
    { id: "2", name: "Dell XPS 13", price: 1200, category: "Laptop" },
    { id: "3", name: "iPhone 15 Pro", price: 999, category: "Phone" },
    { id: "4", name: "Samsung S24 Ultra", price: 1100, category: "Phone" },
    { id: "5", name: "Sony WH-1000XM5", price: 350, category: "Headphones" },
];
class ProductSearchTool extends base_tool_1.BaseTool {
    constructor() {
        super(...arguments);
        this.name = "productSearch";
        this.description = "Search for products by name and optional max price. Input: { query: string, maxPrice?: number }";
    }
    async execute(input) {
        const { query, maxPrice } = input;
        if (!query) {
            return "Error: Missing 'query' parameter.";
        }
        const lowerQuery = query.toLowerCase();
        let results = PRODUCTS.filter((p) => p.name.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery));
        if (maxPrice !== undefined) {
            results = results.filter((p) => p.price <= maxPrice);
        }
        if (results.length === 0) {
            return `No products found matching '${query}'${maxPrice ? ` under $${maxPrice}` : ""}.`;
        }
        return JSON.stringify(results, null, 2);
    }
}
exports.ProductSearchTool = ProductSearchTool;
//# sourceMappingURL=productSearch.tool.js.map