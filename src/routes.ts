import { Router } from "express";

import alunoController from "./controllers/alunos";

const routes = Router();

routes.get("/", (request, response) =>
  response.status(200).json("Servidor rodando"),
);

// Rotas de alunos
routes.post("/alunos", alunoController.create);
routes.get("/alunos", alunoController.list);
routes.get("/alunos/:id", alunoController.getById);
routes.put("/alunos/:id", alunoController.update);
routes.delete("/alunos/:id", alunoController.delete);

export default routes;
