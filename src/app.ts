import type { FastifyInstance } from "fastify";
import cpfRoutes from "./routes/cpf.routes.js";

export default async function routes(app: FastifyInstance) {
  app.register(cpfRoutes, { prefix: "cpf" });
}
