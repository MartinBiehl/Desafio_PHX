// 1. ELEMENTOS DA PÁGINA
const lista = document.getElementById("lista");       // o <ul>
const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo-formulario");      // o <h2> do formulário
const mensagem = document.getElementById("mensagem");
const botaoNova = document.getElementById("nova");
const botaoRemover = document.getElementById("remover");
const campoId = document.getElementById("campo-id");
const listaSolicitantes = document.getElementById("solicitantes");   // o <datalist>
const filtros = document.getElementById("filtros");                  // o <form> da busca
const botaoLimpar = document.getElementById("limpar");
const mensagemLista = document.getElementById("mensagem-lista");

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
// Monta o texto dos filtros, ex.: "?search=ana&priority=high"
function montarFiltros() {
    const parametros = new URLSearchParams();

    for (const [campo, valor] of new FormData(filtros)) {
        const texto = valor.trim();
        if (texto !== "") {              // filtro vazio não é enviado: a API recusaria
            parametros.set(campo, texto);
        }
    }

    return "?" + parametros;
}

async function carregarLista() {
    const solicitacoes = await chamarApi(montarFiltros());

    lista.innerHTML = "";   // limpa a lista antes de redesenhar
    mensagemLista.textContent = solicitacoes.length === 0 ? "Nenhuma solicitação encontrada." : "";

    for (const solicitacao of solicitacoes) {
        const item = document.createElement("li");
        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = "#" + solicitacao.id + " - " + solicitacao.title;
        botao.addEventListener("click", () => abrirEdicao(solicitacao));

        item.appendChild(botao);
        lista.appendChild(item);
    }
}

// Preenche as sugestões do campo Solicitante com os nomes já cadastrados
async function carregarSolicitantes() {
    const solicitacoes = await chamarApi("");   // sem filtros, para pegar todos os nomes
    const nomes = new Set(solicitacoes.map((solicitacao) => solicitacao.requester.trim()));   // Set não repete valores

    listaSolicitantes.innerHTML = "";

    for (const nome of nomes) {
        const opcao = document.createElement("option");
        opcao.value = nome;
        listaSolicitantes.appendChild(opcao);
    }
}

// Atualiza a lista e as sugestões; se der erro, mostra acima da lista
async function atualizarTela() {
    try {
        await carregarLista();
        await carregarSolicitantes();
    } catch (erro) {
        mensagemLista.textContent = erro.message;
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
    campoId.value = solicitacao.id;    // só mostra; o campo é readonly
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
        await atualizarTela();   // atualiza a lista e os nomes na tela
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
        await atualizarTela();
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// 8. BUSCAR E LIMPAR FILTROS
function buscar(evento) {
    evento.preventDefault();   // impede o navegador de recarregar a página
    atualizarTela();
}

function limparFiltros() {
    filtros.reset();
    atualizarTela();
}

// 9. LIGAR OS EVENTOS E INICIAR
formulario.addEventListener("submit", salvar);
botaoNova.addEventListener("click", abrirNova);
botaoRemover.addEventListener("click", remover);   // sem parênteses: por quê?
filtros.addEventListener("submit", buscar);
botaoLimpar.addEventListener("click", limparFiltros);

abrirNova();
atualizarTela();