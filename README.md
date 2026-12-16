# Kit da lista de tarefas (Projeto 3)

Este projeto é uma aplicação de gerenciamento de tarefas desenvolvida em JavaScript. A tela permite adicionar, visualizar, concluir e remover tarefas, além de organizar prioridades, acompanhar prazos e cadastrar tarefas recorrentes.

O projeto foi desenvolvido com classes, funções, módulos e testes automatizados, seguindo as etapas propostas no curso.

## O que o projeto faz

- Adiciona tarefas com título, prioridade e prazo.
- Valida os dados informados antes de cadastrar uma tarefa.
- Organiza tarefas por prioridade e situação do prazo.
- Permite concluir e remover tarefas.
- Cria automaticamente uma nova tarefa quando uma tarefa recorrente é concluída.
- Impede o cadastro de tarefas pendentes com títulos repetidos.
- Exibe um resumo das tarefas pendentes, atrasadas e concluídas.
- Salva e recupera tarefas utilizando o armazenamento do navegador.
- Busca tarefas de exemplo pela internet, tratando erros de conexão e do servidor.

## A tela

A aplicação possui uma interface para visualizar e gerenciar as tarefas, acompanhar seus prazos e utilizar as funcionalidades implementadas no projeto.

### Computador

![A lista de tarefas no computador](docs/computador.png)

### Celular

![A lista de tarefas no celular](docs/celular.png)

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor local:

```bash
npx serve .
```

3. Abra o endereço abaixo no navegador:

```text
http://localhost:3000/web/
```

Não abra o arquivo `index.html` diretamente. Utilize o servidor local para que os módulos JavaScript funcionem corretamente.

## Testes

O projeto utiliza Jest para testar as funções e classes implementadas.

Para executar os testes:

```bash
npm test
```

## Estrutura do projeto

A lógica da aplicação fica na pasta `src/`, organizada em modelos, regras, serviços e utilitários.

| Pasta | Responsabilidade |
|---|---|
| `src/modelos/` | Classes responsáveis pelas tarefas, listas de tarefas e erros. |
| `src/regras/` | Funções que calculam e organizam os prazos e prioridades. |
| `src/servicos/` | Funções responsáveis pelo armazenamento e pela busca de tarefas de exemplo. |
| `src/utils/` | Funções auxiliares para trabalhar com datas. |
| `web/` | Interface da aplicação, com HTML, CSS e JavaScript. |

## Tecnologias utilizadas

- JavaScript
- Jest
- HTML
- CSS
- Node.js