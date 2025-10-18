# Rodrigo Site Vitrine (Vite + React + Tailwind)

## Pré-requisitos
- Node.js LTS instalado
- Conta no GitHub
- (Opcional) Conta no Vercel ou Netlify para deploy

## Rodar localmente
```bash
npm install
npm run dev
# abra http://localhost:5173
```

## Build de produção
```bash
npm run build
npm run preview
```

## Deploy (Vercel) — recomendado
1. Crie um repositório no GitHub e faça o push deste projeto.
2. Acesse vercel.com, clique em **Add New Project** e **Import Git Repository**.
3. Selecione o repositório. Framework: **Vite**. Build: `vite build`. Output: `dist/` (auto).
4. Conclua o deploy. O site sairá com domínio *.vercel.app.
5. (Opcional) Em **Settings → Domains**, adicione seu domínio (ex: rodrigoloureiro.pro) e siga as instruções de DNS.
   - A vercel mostra exatamente quais entradas DNS criar (sem precisar decorar IPs).
   - SSL é automático.

## Deploy (Netlify)
- Acesse app.netlify.com → **Add new site** → **Import an existing project** → conecte ao GitHub.
- Build command: `vite build` | Publish directory: `dist`.
- Adicione seu domínio em **Domain settings** e siga as instruções de DNS.

## Formulário (trocar mailto por Formspree)
1. Crie um formulário em https://formspree.io/ e copie seu endpoint (ex: `https://formspree.io/f/xxxxxxx`).
2. No arquivo `src/App.jsx`, substitua a função `handleSubmit` por:
```js
const handleSubmit = async (e) => {
  e.preventDefault();
  const form = new FormData(e.target);
  const payload = Object.fromEntries(form.entries());
  const r = await fetch("https://formspree.io/f/SEU_ID", {
    method: "POST",
    headers: { "Accept": "application/json" },
    body: form
  });
  alert(r.ok ? "Mensagem enviada com sucesso!" : "Falha no envio. Tente novamente."); 
};
```

## Personalização
- Troque `RL` e o email/telefone em `App.jsx`.
- Substitua thumbs e textos dos cards de Portfólio pelos seus cases reais.
- Para trocar a cor de destaque, procure por `amber-` e altere para outra (ex: `sky-`, `emerald-`).

---
Qualquer dúvida, me chame que eu ajusto o projeto para você.
