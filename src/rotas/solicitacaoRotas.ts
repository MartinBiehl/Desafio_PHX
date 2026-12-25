import { Router } from "express";

import { criar, listar, buscarPorId, alterar, remover } from "../servicos/solicitacaoServicos";
import { validarAlteracao, validarCriacao, validarFiltros } from "../validacoes/solicitacaoValidacao";
import type { Filtros } from "../dados/solicitacaoDados";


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

solicitacaoRotas.get("/", (req, res) => {
    const erro = validarFiltros(req.query);

    if(erro) {
        res.status(400).json({erro});
        return
    }

    const solicitacoes = listar(req.query as Filtros);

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


solicitacaoRotas.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const removida = remover(id);

    if (!removida){
    res.status(404).json({ erro: "Solicitação não encontrada" });
    return;
    
    }

    res.status(204).end();


});