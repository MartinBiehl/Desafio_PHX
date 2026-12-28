# Gerenciador de Solicitações

Desafio PHX - Martin Biehl

Case técnico para organizar as solicitações diferentes de um ambiente. Centraliza o fluxo de solicitações.

## Tecnologias

- **Node.js e TypeScript:** Backend em JavaScript com tipos. O Node.js executa o JavaScript fora do navegador, e é nele que o servidor roda.
- **Express:** Biblioteca que roda em cima do node e cria as rotas.
- **SQLite (better-sqlite3):** Banco de dados SQL que fica em um arquivo local, facilitando rodar a aplicação sem precisar instalar um servidor de banco separado.
- **Vitest e Supertest:** Automação e configuração de testes.
- **HTML, CSS e JavaScript puro:** Frontend clássico. Javascript conecta as funções da tela com a API.

## Como rodar

Pré-requisito: Node.js (desenvolvido na versão v24.21.0). 

```bash
git clone https://github.com/MartinBiehl/Desafio_PHX.git
cd Desafio_PHX
npm install
npm run dev
```

Acesse http://localhost:3000. 

O arquivo do banco, `dados.db`, é criado automaticamente.

### Variáveis de ambiente (opcionais)

| Variável | Para que serve | Padrão |
|---|---|---|
| `PORT` | Porta em que o servidor roda | `3000` |
| `DB_PATH` | Caminho do arquivo do banco SQLite | `dados.db` |

## Testes

```bash
npm test            # testes automáticos
npm run conferir  # roda o tsc e confere os tipos do TypeScript em src e tests.
```

Os testes usam um banco em memória, para não alterar nada no banco real do programa.

Eles cobrem: criação de solicitação válida, recusa de título vazio e de prioridade inválida, filtro por prioridade, busca por id (com ou sem `#`) e por texto, e erro 404 ao consultar ou atualizar um id inexistente.

## Rotas da API

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| POST | `/requests` | Publica e salva a nova solicitação. | 201 | 400 |
| GET | `/requests` | Busca no banco as solicitações para visualizar. | 200 | 400 |
| GET | `/requests/:id` | Busca no banco a solicitação específica (por id), e visualiza. | 200 | 404 |
| PATCH | `/requests/:id` | Edita a solicitação selecionada. | 200 | 400, 404 |
| DELETE | `/requests/:id` | Apaga a solicitação selecionada. | 204 | 404 |

Filtros de `GET /requests`, que podem ser combinados:

- `status`: `open`, `in_progress` ou `completed`
- `priority`: `low`, `medium` ou `high`
- `search`: procura no título, na descrição e no solicitante, ou pelo id exato (`3` ou `#3`; na URL, o `#` deve ser escrito como `%23`)

Exemplo: `/requests?status=open&priority=high`

Exemplo de corpo para criar:

```json
{
  "title": "Acesso ao painel interno",
  "description": "Preciso de acesso ao painel para consultar relatórios.",
  "requester": "Ana Souza",
  "priority": "medium"
}
```

Os erros seguem o formato `{ "erro": "mensagem" }`.

## Estrutura

```
src/
  rotas/        recebe os pedidos HTTP e devolve as respostas
  validacoes/   confere os dados recebidos
  servicos/     regras da aplicação, como status inicial e datas
  dados/        comandos SQL
  database/     conexão com o banco e criação da tabela
public/         tela (HTML, CSS e JavaScript)
tests/          testes automáticos da API
```

## Decisões

- **Separação em camadas:** cada pasta tem uma responsabilidade, então dá para mudar uma parte, como o banco, mexendo pouco nas outras.
- **Status inicial sempre `open`:** toda solicitação nova começa aberta. Quem define isso é o back-end, e o status só muda depois, na edição.
- **Ordenação da lista:** prioridade alta primeiro, depois média e baixa. Dentro da mesma prioridade, as mais antigas vêm antes.
- **Validação no back-end, mesmo com `required` no HTML:** o `required` só protege a tela. A API também pode ser chamada diretamente, sem passar por ela.
- **Valores do SQL enviados com `?`:** os valores vão separados do comando SQL, o que evita SQL injection.


