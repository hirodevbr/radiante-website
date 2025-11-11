# Radiante — Valorant & Scrims

Site da comunidade **Radiante** focada em scrims de Valorant, blog e eventos.

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Contentlayer (MDX) para blog
- Framer Motion para animações

## Desenvolvimento

1. Instale as dependências:

```bash
npm install
```

2. Rode o servidor de desenvolvimento:

```bash
npm run dev
```

3. Acesse `http://localhost:3000`.

## Conteúdo do Blog

Arquivos MDX ficam em `content/posts`. Exemplo:

```md
---
title: "Meu post"
date: "2025-11-01"
excerpt: "Resumo do post."
tags: ["tag1", "tag2"]
---

Conteúdo em **MDX** aqui.
```

## Scrims

A página `/scrims` usa a API em `/api/scrims` que persiste em `data/scrims.json`.

> Em produção (serverless), prefira um banco como Supabase ou Planetscale.

## Links

- Discord: https://discord.gg/radiante

## Autenticação (Admin via Discord)

Autenticação própria com painel admin e JWT.

```env
JWT_SECRET=uma-chave-bem-aleatoria-e-segura
# Opcional (seed do dono, criado se não houver usuários)
OWNER_USERNAME=owner
OWNER_PASSWORD=troque-esta-senha
```

Fluxo:
- Acesse `/admin/login` para entrar (o seed do dono é criado automaticamente se `data/users.json` estiver vazio; usa OWNER_USERNAME/OWNER_PASSWORD se definidos).
- No painel `/admin`, o dono/admin pode criar contas admin e remover admins (admin não remove o dono; dono remove admins).
- Somente admins/owner podem criar scrims (rota `POST /api/scrims`).


