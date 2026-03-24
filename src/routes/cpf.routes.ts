import type { FastifyInstance } from "fastify";
import { getCpfController } from "../controllers/cpf.controllers.js";
import { getCpfResponseSchema, getCpfSchema } from "../schemas/cpf.schemas.js";
import z from "zod";

export default async function cpfRoutes(app: FastifyInstance) {
  app.get(
    "/:cpf",
    {
      schema: {
        description: "Rota de consulta de dados pelo cpf",
        tags: ["CPF"],
        security: [{ "x-api-key": [] }],
        // params: {
        //   type: "object",
        //   properties: {
        //     cpf: {
        //       type: "string",
        //       description: "CPF",
        //     },
        //   },
        // },
        params: getCpfSchema,
        // response: {
        //   200: getCpfResponseSchema.describe("Ok"),
        //   401: z.object({ message: z.string() }).describe("Unathourized"),
        // },
      },
    },
    getCpfController,
  );
}
