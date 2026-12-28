// 1. ELEMENTOS DA PÁGINA
const lista = document.getElementById("lista");       // o <ul>
const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo-formulario");      // o <h2> do formulário
const mensagem = document.getElementById("mensagem");
const botaoNova = document.getElementById("nova");
const botaoRemover = document.getElementById("remover");

// 2. ESTADO: null = criando; um número = editando esse id
let idSelecionado = null;

// 3. FALAR COM A API
async function chamarApi(caminho, opcoes) {
    const resposta = await fetch("/requests" + caminho, opcoes); // rota base da API

    if (resposta.status === 204) {   // código do DELETE, que vem sem corpo
        return null;
    }

    const dados = await resposta.json();   // converte o corpo de JSON para objeto

    if (!resposta.ok) {
        throw new Error(dados.erro);  // campo em que o back-end manda o erro
    }

    return dados;
}

// 4. LISTAR
async function carregarLista() {
    const solicitacoes = await chamarApi("");

    lista.innerHTML = "";   // limpa a lista antes de redesenhar

    for (const solicitacao of solicitacoes) {
        const item = document.createElement("li");
        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = solicitacao.title;
        botao.addEventListener("click", () => abrirEdicao(solicitacao));

        item.appendChild(botao);
        lista.appendChild(item);
    }
}

// 5. MODOS DO FORMULÁRIO
function abrirNova() {
    idSelecionado = null;              // null = criando
    formulario.reset();                // limpa os campos
    titulo.textContent = "Nova solicitação";
    mensagem.textContent = "";         // apaga erro antigo
    botaoRemover.hidden = true;        // não há o que remover ainda
}

function abrirEdicao(solicitacao) {
    idSelecionado = solicitacao.id;    // guarda qual está sendo editada
    formulario.elements.title.value = solicitacao.title;
    formulario.elements.description.value = solicitacao.description;
    formulario.elements.requester.value = solicitacao.requester;
    formulario.elements.priority.value = solicitacao.priority;
    formulario.elements.status.value = solicitacao.status;
    titulo.textContent = "Editar solicitação";
    mensagem.textContent = "";
    botaoRemover.hidden = false;       // agora existe algo para remover
}

// 6. SALVAR (criar ou editar)
async function salvar(evento) {
    evento.preventDefault();   // impede o navegador de recarregar a página

    const dados = Object.fromEntries(new FormData(formulario));
    const editando = idSelecionado !== null;

    try {
        await chamarApi(editando ? "/" + idSelecionado : "", {
            method: editando ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),   // objeto -> texto JSON
        });

        abrirNova();
        await carregarLista();   // atualiza a lista na tela
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// 7. REMOVER
async function remover() {
    if (!confirm("Remover esta solicitação?")) return;

    try {
        await chamarApi("/" + idSelecionado, { method: "DELETE" });
        abrirNova();
        await carregarLista();
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// 8. LIGAR OS EVENTOS E INICIAR
formulario.addEventListener("submit", salvar);
botaoNova.addEventListener("click", abrirNova);
botaoRemover.addEventListener("click", remover);   // sem parênteses: por quê?

abrirNova();
carregarLista().catch((erro) => {
    mensagem.textContent = erro.message;
});