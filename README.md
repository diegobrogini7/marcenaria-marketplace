# Marcenaria Marketplace

Marketplace/e-commerce completo para produtos de marcenaria, puxadores, ferragens, acessórios e orçamento sob medida.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL / Supabase
- Zustand para carrinho
- Mercado Pago Checkout Pro
- Importação de produtos por CSV do Google Sheets

## Rodando localmente

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run seed
npm run dev
```

## Importar produtos da planilha

1. Abra a planilha no Google Sheets.
2. Arquivo > Compartilhar > Publicar na Web.
3. Escolha a aba correta e formato CSV.
4. Copie a URL CSV para `GOOGLE_SHEETS_CSV_URL`.
5. Rode:

```bash
npm run import:products
```

## Mercado Pago

Configure:

```env
MERCADO_PAGO_ACCESS_TOKEN=""
MERCADO_PAGO_PUBLIC_KEY=""
NEXT_PUBLIC_SITE_URL="https://seudominio.com.br"
```

Webhook recomendado:

```txt
https://seudominio.com.br/api/webhooks/mercadopago
```

## Deploy na Vercel

1. Suba o projeto para GitHub.
2. Importe na Vercel.
3. Configure as variáveis de ambiente.
4. Use Supabase/PostgreSQL como banco.
5. Rode migrations.
6. Rode importação dos produtos.
