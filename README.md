# Dia Certo Contabilidade

Site de um escritório de contabilidade: folhinha de vencimentos, calculadoras e lista de documentos que vira mensagem no WhatsApp.

**No ar:** https://dia-certo-liart.vercel.app

> Escritório fictício, criado como demonstração. Nomes, endereço e registro são exemplos. As contas são estimativas e não substituem a análise de um contador.

## O que tem

- Folhinha com o dia de hoje e o que vence para MEI, empresa no Simples ou quem tem funcionário, já com feriados nacionais e dias úteis
- Três calculadoras com a conta aberta: "Ainda posso ser MEI em 2027?", "Quanto custa um funcionário?" e "Quanto pago no Simples?"
- Lista de documentos por serviço, que vira uma mensagem pronta
- O que muda em 2027, com link para a lei
- Nada é gravado: as contas são feitas no aparelho do visitante

## Tecnologias

Next.js 16 (App Router), React, TypeScript e Tailwind CSS v4. Hospedado na Vercel.

## Como rodar

```bash
npm ci
npm run dev
```

Antes de publicar: `npm test`, `npx tsc --noEmit`, `npm run lint` e `npm run build`.

Os testes comparam as contas do Simples com casos calculados a partir da LC 123/2006 e das resoluções do Comitê Gestor. As tabelas ficam em `lib/fiscal.ts` e `lib/mei.ts`.

---

Feito por [Thiago Jardim](https://www.thiagojardim.dev).
