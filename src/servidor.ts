import { app } from "./app";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Desafio da PHX rodando em http://localhost:${PORT}`);
});