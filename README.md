# Enxoval Davi Boaz

Aplicação web moderna para Eliel e Adna organizarem o checklist completo do enxoval do Davi Boaz.

## Stack

- Next.js com App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- API Routes do Next.js
- Prisma ORM
- PostgreSQL via NeonDB
- Zod para validação

## Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST.neon.tech/enxoval?sslmode=require"
APP_PASSWORD="sua-senha-familiar"
NEXT_PUBLIC_API_URL="/api"
```

## Instalação

```bash
npm install
npx prisma generate
npx prisma migrate dev
```

## Desenvolvimento

Rode o projeto com:

```bash
npm run dev
```

Abra `http://localhost:3000`. O frontend e a API rodam juntos no Next.js.

## Build

```bash
npm run build
npm run start
```

## Deploy na Vercel

Este projeto não precisa de outra plataforma para backend. Suba o repositório na Vercel e configure as variáveis:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST.neon.tech/enxoval?sslmode=require"
APP_PASSWORD="sua-senha-familiar"
NEXT_PUBLIC_API_URL="/api"
```

Antes do primeiro uso, rode a migration apontando para o Neon:

```bash
npx prisma migrate deploy
```

Você também pode rodar `npx prisma migrate dev --name init` localmente com a `DATABASE_URL` do Neon para criar a primeira migration.

## API REST

### Autenticação

- `POST /api/auth/login`

### Pastas

- `GET /api/folders`
- `GET /api/folders/:id`
- `POST /api/folders`
- `PUT /api/folders/:id`
- `DELETE /api/folders/:id`

### Categorias

- `GET /api/folders/:folderId/categories`
- `POST /api/folders/:folderId/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Itens

- `GET /api/folders/:folderId/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `PATCH /api/items/:id/check`
- `DELETE /api/items/:id`

### Dashboard

- `GET /api/dashboard/summary`

## NeonDB e Prisma

Use a connection string do Neon em `DATABASE_URL`. Depois rode:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Para inspecionar os dados:

```bash
npm run prisma:studio
```

## Observações

A autenticação inicial é simples e usa a senha fixa de `APP_PASSWORD`. O frontend guarda um token local e envia `X-App-Token` nas chamadas da API.
