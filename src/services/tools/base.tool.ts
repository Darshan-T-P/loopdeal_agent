export abstract class BaseTool {
  abstract name: string;
  abstract description: string;

  abstract execute(input: any): Promise<any>;
}
