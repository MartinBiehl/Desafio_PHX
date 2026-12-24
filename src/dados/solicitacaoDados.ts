import { db } from "../database/conexao";

export type Prioridade = "low" | "medium" | "high";
export type Status = "open" | "in_progress" | "completed";

export type Solicitacao = {
    id: number;
    title: string;
    description: string;
    requester: string;
    priority: Prioridade;
    status: Status;
    createdAt: string;
    updatedAt: string;

};

export type NovaSolicitacao = Omit<Solicitacao, "id">;

export function inserir(nova: NovaSolicitacao): number{
    const comando = db.prepare(`
        INSERT INTO requests (title, description, requester, priority, status, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

    const resultado = comando.run(nova.title, nova.description, nova.requester, nova.priority, nova.status, nova.createdAt, nova.updatedAt);

    return Number(resultado.lastInsertRowid);
}