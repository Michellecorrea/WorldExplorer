# WorldExplorer

## Descrição do projeto

Portal de consulta de países desenvolvido com [Next.js 14](https://nextjs.org) (App Router) e TypeScript. A aplicação consome a API pública [REST Countries](https://restcountries.com) para pesquisar países pelo nome, listar nações por região, apresentar resultados na página inicial e exibir fichas detalhadas (incluindo rotas como `/pais/[nome]`).

Funcionalidades principais: pesquisa por nome, exploração por região, cartões de país, barra de pesquisa reutilizável e página estática “Sobre”.

## Configuração da variável de ambiente

1. Na raiz do projeto, copie o ficheiro de exemplo:
   ```bash
   cp .env.example .env.local
   ```
   *(No Windows PowerShell pode usar `Copy-Item .env.example .env.local`.)*

2. Edite `.env.local` e defina a URL **base** da API (sem barra no final), por exemplo:
   ```env
   NEXT_PUBLIC_API_URL=https://restcountries.com/v3.1
   ```

3. A aplicação **exige** `NEXT_PUBLIC_API_URL`; sem ela o arranque falha com mensagem a indicar que falta o ficheiro. O `.env.local` não deve ser commitado (está no `.gitignore`); o `.env.example` serve apenas de modelo.

## Como rodar localmente

Na raiz do repositório:

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

*(Certifique-se de que já criou o `.env.local` conforme a secção anterior.)*

## Outros scripts

| Comando         | Descrição                    |
| --------------- | ---------------------------- |
| `npm run build` | Compilação de produção       |
| `npm run start` | Servidor de produção         |
| `npm run lint`  | ESLint                       |

## Tecnologias

- Next.js 14 (App Router), React 18, TypeScript  
- Tailwind CSS  
- Tipografia [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts), com `latin` e `latin-ext`

## Notas

Interface em português. Nomes comuns dos países vêm da API em inglês; regiões e subregiões podem aparecer traduzidas quando existe correspondência no código.

## Licença

Projeto de exemplo; consulte as licenças das dependências nos respetivos repositórios.
