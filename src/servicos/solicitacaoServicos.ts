import { inserir } from "../dados/solicitacaoDados";
import type { NovaSolicitacao, Solicitacao} from "../dados/solicitacaoDados";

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