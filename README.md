# API Connect

**Trabalho Acadêmico** — Disciplina de Desenvolvimento Back-end  
> *MVP de uma API RESTful para gerenciamento de usuários desenvolvida em Node.js e Express.*

## Sobre o Projeto

A **API Connect** foi desenvolvida como uma atividade prática de faculdade para demonstrar a criação e estruturação de rotas HTTP no ecossistema Node.js. A aplicação opera sob a arquitetura **REST**, utilizando o princípio da **Separação de Responsabilidades (SoC)** para isolar a lógica de roteamento, controladores e persistência de dados.

Por se tratar de um projeto didático de escopo simplificado, a persistência de dados é simulada diretamente em **memória RAM**, dispensando a configuração de bancos de dados relacionais ou NoSQL.

---

## Tecnologias Utilizadas

| Tecnologia | Função no Projeto |
| :--- | :--- |
| **Node.js (v22+)** | Ambiente de execução JavaScript no lado do servidor |
| **Express.js** | Framework para gestão de rotas e middlewares HTTP |
| **Nodemon** | Utilitário para live-reload durante o desenvolvimento |
| **ES Modules** | Padrão nativo de modularização (`import` / `export`) |

---

## Estrutura de Arquivos

```text
api-connect/
├── package.json
├── server.js
├── .gitignore
├── README.md
└── src/
    ├── app.js
    ├── controllers/
    │   └── usuarioController.js
    ├── data/
    │   └── usuarios.js
    └── routes/
        └── usuarioRoutes.js
```

## Pré-requisitos:
- Node.js instalado
- Git instalado


## Exemplos de Payload e Respostas

**Corpo da Requisição (Body JSON):**
---
> {
  "nome": "Gabriel Stein",
  "email": "gabriel@email.com"
}

**Resposta de Sucesso (201 Created):**

> {
  "success": true,
  "data": {
    "id": 3,
    "nome": "Gabriel Stein",
    "email": "gabriel@email.com"
  }
}

**Resposta de Erro — Campo Ausente (400 Bad Request):**

> {
  "success": false,
  "error": "O campo \"email\" é obrigatório e deve ser um texto válido."
}

**Resposta de Erro — E-mail Duplicado (400 Bad Request):**

> {
  "success": false,
  "error": "O e-mail informado já está cadastrado na plataforma."
}

**Resposta de Sucesso (200 OK):*
>{
  "success": true,
  "data": {
    "id": 1,
    "nome": "Ana Silva",
    "email": "ana.silva@email.com"
  }
}

**Resposta de Erro (404 Not Found):**

> {
  "success": false,
  "error": "Usuário não encontrado."
}
