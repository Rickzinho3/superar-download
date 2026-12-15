# Superar — página de download

Página única pra disponibilizar o download do app Superar pras profissionais.
Next.js + Tailwind CSS 4, ícones Iconsax (`iconsax-reactjs`).

O botão **Baixar o app** busca no servidor a release mais recente do
repositório público `Rickzinho3/clinic-rooms` (cache de 1 hora) e aponta
direto pro APK dela — não precisa atualizar o site a cada versão nova.
Se a API do GitHub não responder, o botão leva à página da release mais
recente.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:3000

## Build de produção

```bash
npm run build
npm start
```

## Publicar

Publicado na Vercel conectado a este repositório: cada push na `main`
gera um novo deploy de produção. Nenhuma variável de ambiente é necessária.
