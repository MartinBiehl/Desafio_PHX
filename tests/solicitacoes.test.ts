import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app";
import { db } from "../src/database/conexao";

const valida = {
    title : "Solicitação teste",
    description: "Solicito acesso ao painel interno.",
    requester: "Ana Souza",
    priority: "medium"

};

beforeEach(() => {
    db.exec("DELETE FROM requests");

});

describe("POST /requests", () => {
    it("cria uma solicitação válida", async () => {
        const resposta = await request(app).post("/requests").send(valida);

    expect(resposta.status).toBe(201);
    expect(resposta.body).toMatchObject(valida);
    expect(resposta.body.status).toBe("open");
    });

    it("recusa título vazio", async () => {
    const resposta = await request(app).post("/requests").send({ ...valida, title: "   " });
    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toContain("title");    

    })

    it("recusa prioridade inválida", async () => {
    const resposta = await request(app).post("/requests").send({ ...valida, priority: "urgente" });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toContain("priority");
});


});


describe("GET /requests", () => {
    it("filtra por prioridade", async () => {
        await request(app).post("/requests").send(valida);
        await request(app).post("/requests").send({...valida, priority:"high"});

        const resposta = await request(app).get("/requests?priority=high");

        expect(resposta.status).toBe(200);
        expect(resposta.body).toHaveLength(1);
        expect(resposta.body[0].priority).toBe("high");
    })

    it("busca pelo id, com ou sem #", async () => {
        const criada = await request(app).post("/requests").send(valida);
        await request(app).post("/requests").send(valida);
        const id = criada.body.id;

        for (const busca of [`${id}`, `#${id}`]) {
            const resposta = await request(app).get("/requests").query({ search: busca });

            expect(resposta.status).toBe(200);
            expect(resposta.body).toHaveLength(1);
            expect(resposta.body[0].id).toBe(id);
        }
    })

    it("continua buscando por texto", async () => {
        await request(app).post("/requests").send(valida);
        await request(app).post("/requests").send({ ...valida, requester: "Martin" });

        const resposta = await request(app).get("/requests?search=martin");

        expect(resposta.body).toHaveLength(1);
        expect(resposta.body[0].requester).toBe("Martin");
    })
})

describe("id inexistente", () =>{
    it("responde 404 ao consultar", async () => {
        const resposta = await request(app).get("/requests/99");

        expect(resposta.status).toBe(404);
        expect(resposta.body.erro).toBe("Solicitação não encontrada");

    });

    it("responde 404 ao atualizar", async () => {
        const resposta = await request(app)
            .patch("/requests/99")
            .send({ status: "completed" });

        expect(resposta.body.erro).toBe("Solicitação não encontrada");

        expect(resposta.status).toBe(404);
    });
});