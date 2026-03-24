# Api de consulta de CPF

Uma API que consome outra API para consultar dados por meio do CPF.

## Stacks

- Node.js
- TypeScript
- Prisma
- PostgreSql
- Docker

## Requisitos

Será necessário fazer login e gerar um token no seguinte [site](https://app.cpfhub.io)

- Node.js >= 20
- npm >= 10

## Documentação

A documentação da API esta disponível no Swagger:

[Visualizar API no swagger](http://localhost:3000/documentation)


## Instalação

### 1. Clone o repositório

```bash
    git clone https://github.com/Glhalton/cpf-search-api.git

    cd cpf-search-api
```

### 2. Instale as dependências
```bash
    npm install
```

### 3. Inicialize o servidor de desenvolvimento

```bash
    npm run dev
```

| App | URL |
|---|---|
| API | http://localhost:3000 |
| API Docs (Swagger) | http://localhost:3000/documentation |