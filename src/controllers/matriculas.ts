import { Request, Response } from "express";
import { handleErrors } from "../helpers/handleErrors";
import { prisma } from "../../config/prisma";

export default {
  create: async (request: Request, response: Response) => {
    try {
      const { cursos_ids } = request.body;
      const { id } = request.params;

      const aluno = await prisma.alunos.update({
        where: {
          id: Number(id),
        },
        data: {
          cursos: {
            connect: cursos_ids.map((curso_id: number) => ({ id: curso_id })),
          },
        },
      });
      return response.status(201).json(aluno);
    } catch (e) {
      return handleErrors(e, response);
    }
  },

  delete: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;
      const { cursos_ids } = request.body;
      const aluno = await prisma.alunos.update({
        where: {
          id: Number(id),
        },
        data: {
          cursos: {
            disconnect: cursos_ids.map((curso_id: number) => ({
              id: curso_id,
            })),
          },
        },
      });
      return response.status(200).json(aluno);
    } catch (e) {
      return handleErrors(e, response);
    }
  },
};
