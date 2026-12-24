import express from "express";

export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

import { criarTabela } from "./database/schema";

criarTabela();


app.use(express.static("public"));