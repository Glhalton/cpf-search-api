import type { FastifyReply, FastifyRequest } from "fastify";
import { getCpfService } from "../services/cpf.services.js";
import { getCpfSchema } from "../schemas/cpf.schemas.js";

export async function getCpfController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { cpf } = getCpfSchema.parse(request.params);
    const token = request.headers["x-api-key"] as string;

    if (!token) {
      return reply.status(401).send({ message: "Token não fornecido." });
    }

    const cpfData = await getCpfService(cpf, token);

    return reply.status(200).send(cpfData);
  } catch (error: unknown) {
    return reply.status(500).send(error);
  }
}
