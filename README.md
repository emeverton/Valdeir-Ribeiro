# Quanto Custa Sua Paz?

Landing page oficial do livro **Quanto Custa Sua Paz?**, de Valdeir Ribeiro.

## Stack

- Next.js 16
- React 19
- TypeScript
- CSS responsivo
- Vercel

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build de produção

```bash
npm run build
npm start
```

## Produção

[valdeir-ribeiro.vercel.app](https://valdeir-ribeiro.vercel.app)

## Tracking

IDs reais entram só por variáveis de ambiente. Sem ID, a página não quebra e nenhum pixel é carregado.

Veja `.env.example`. Segredos de CRM (`CRM_WEBHOOK_URL`, `CRM_WEBHOOK_TOKEN`) são server-only.

O evento comercial atual é `purchase_click` (CTA Amazon). `generate_lead` / Meta `Lead` só disparam depois de `/api/leads` receber confirmação do CRM. Sem webhook configurado a API responde `503 crm_not_configured`.
