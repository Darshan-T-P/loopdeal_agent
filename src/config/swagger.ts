
import swaggerJsdoc from "swagger-jsdoc";
import { env } from "./env";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "ReAct Agent API",
      version: "1.0.0",
      description: "API documentation for the ReAct Agent Service",
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: "Development server",
      },
    ],
  },
  apis: ["./src/routes/*.ts"], 
};

export const swaggerSpec = swaggerJsdoc(options);
