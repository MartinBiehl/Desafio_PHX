import { buscarTodas, buscarUma, inserir, atualizar, excluir } from "../dados/solicitacaoDados";
import type { Filtros, NovaSolicitacao, Solicitacao } from "../dados/solicitacaoDados";

export type DadosCriacao = Omit<NovaSolicitacao, "status" | "createdAt" | "updatedAt">;

export function criar(dados: DadosCriacao): Solicitacao{
    const agora = new Date().toISOString();

    const nova: NovaSolicitacao = {
        ...dados,
        status: "open",
        createdAt: agora,
        updatedAt: agora
    };

    const id = inserir(nova);
    
    return{ id, ...nova};

}

export function listar(filtros: Filtros): Solicitacao[] {
    return buscarTodas(filtros);
}

export function buscarPorId(id: number): Solicitacao | undefined{
    return buscarUma(id);
}

export type DadosAlteracao = Partial<Omit<Solicitacao, "id" | "createdAt" | "updatedAt">>;

export function alterar(id: number, dados: DadosAlteracao): Solicitacao | undefined {
    const atual = buscarUma(id);

    if (!atual) {
        return undefined;
    }

    const alterada: Solicitacao = {
        ...atual,
        ...dados,
        updatedAt: new Date().toISOString()
    };

    atualizar(alterada);

    return alterada;
}

export function remover(id: number): boolean {
    return excluir(id);
}

