import { Router } from "express";

import { criar, listar, buscarPorId, alterar } from "../servicos/solicitacaoServicos";
import { validarAlteracao, validarCriacao } from "../validacoes/solicitacaoValidacao";


export const solicitacaoRotas = Router();

solicitacaoRotas.post("/", (req, res) => {

    const erro = validarCriacao(req.body);

    if(erro) {
        res.status(400).json({erro});
        return
    }

    const { title, description, requester, priority} = req.body;

    const solicitacao = criar({title, description, requester, priority});

    res.status(201).json(solicitacao);
});

solicitacaoRotas.get("/", (_req, res) => {
    const solicitacoes = listar();

    res.json(solicitacoes);

})

solicitacaoRotas.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const solicitacao = buscarPorId(id);

    if(!solicitacao){
        res.status(404).json({erro: "Solicitação não encontrada"});
        return
    }

    res.json(solicitacao);
})

solicitacaoRotas.patch("/:id", (req, res) => {
    const erro = validarAlteracao(req.body);

    if(erro) {
        res.status(400).json({erro});
        return
    }

    const id = Number(req.params.id);

    const solicitacao = alterar(id, req.body);

    if (!solicitacao) {
    res.status(404).json({ erro: "Solicitação não encontrada" });
    return;
    }

    res.json(solicitacao);
})