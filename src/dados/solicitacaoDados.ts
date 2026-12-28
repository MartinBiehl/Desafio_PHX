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


export type Filtros = {
    status?: Status;
    priority?: Prioridade;
    search?: string;
};



export function buscarTodas(filtros: Filtros): Solicitacao[] {
    const condicoes: string[] = [];
    const valores: string[] = [];

    if (filtros.status) {
        condicoes.push("status = ?");
        valores.push(filtros.status);
    }

    if (filtros.priority) {
        condicoes.push("priority = ?");
        valores.push(filtros.priority);
    }

    if (filtros.search) {
    condicoes.push("(title LIKE ? OR description LIKE ? OR requester LIKE ? OR id = ?)");
    const texto = `%${filtros.search}%`;
    const id = filtros.search.replace("#", "");   // aceita "3" e "#3"
    valores.push(texto, texto, texto, id);
}

    const where = condicoes.length > 0 ? `WHERE ${condicoes.join(" AND ")}` : "";

    const comando = db.prepare(`
        SELECT * FROM requests
        ${where}
        ORDER BY
            CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END,
        createdAt`);
    

    return comando.all(...valores) as Solicitacao[];
}

export function buscarUma (id: number): Solicitacao | undefined{
    const comando = db.prepare(`
        SELECT * FROM requests WHERE id = ?`)

    return comando.get(id) as Solicitacao | undefined;
}

export function atualizar(solicitacao: Solicitacao): void {
    const comando = db.prepare(`
        UPDATE requests
        SET title = ?, description = ?, requester = ?, priority = ?, status = ?, updatedAt = ?
        WHERE id = ?
    `);

    comando.run(solicitacao.title, solicitacao.description, solicitacao.requester, solicitacao.priority, solicitacao.status, solicitacao.updatedAt, solicitacao.id);
}

export function excluir(id: number): boolean{
    const comando = db.prepare(`
        DELETE FROM requests WHERE id = ?`);
    
        const resultado = comando.run(id);

        return resultado.changes > 0;
}