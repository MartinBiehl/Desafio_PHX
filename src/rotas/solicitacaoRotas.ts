import { Router } from "express";

import { criar } from "../servicos/solicitacaoServicos";
import { validarCriacao } from "../validacoes/solicitacaoValidacao";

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