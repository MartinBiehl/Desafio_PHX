import express from "express";
import { criarTabela } from "./database/schema";
import { solicitacaoRotas } from "./rotas/solicitacaoRotas";

export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});



criarTabela();

app.use("/requests", solicitacaoRotas);

app.use(express.static("public"));