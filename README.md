# laisbatista.dev

Portfólio pessoal de Laís Batista: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · bilíngue EN/PT.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000 → redireciona para /en ou /pt
npm run build && npm start   # versão de produção
```

## Estrutura

```
src/
├─ app/
│  ├─ [lang]/layout.tsx   # <html>, fontes, metadados/SEO por idioma
│  ├─ [lang]/page.tsx     # monta as seções
│  └─ globals.css         # TOKENS DO TEMA (cores, raio, sombra, fontes)
├─ components/
│  ├─ ui/                 # blocos reutilizáveis: Section, Card, ButtonLink, Chip, PixelTag, XpBar…
│  ├─ sections/           # Hero, About, Skills, Quests, Guilds, SideQuest, Contact
│  └─ layout/             # Navbar, LanguageSwitch, Footer
├─ content/
│  ├─ types.ts            # contrato tipado do conteúdo
│  ├─ shared.ts           # links, níveis das skills, stacks (comum aos idiomas)
│  ├─ en.ts / pt.ts       # textos por idioma
└─ proxy.ts               # redireciona "/" para o idioma do navegador
```

## Como mudar…

- **Textos:** `src/content/en.ts` e `src/content/pt.ts` (o TypeScript acusa se faltar algum campo em um dos idiomas).
- **Níveis das skills:** `src/content/shared.ts` → `skillLevels`.
- **Cores / visual:** só os tokens em `src/app/globals.css` (`--bg`, `--primary`, `--accent`…). Os componentes não têm cor fixa.
- **Fontes:** `src/app/[lang]/layout.tsx` (`--font-body` e `--font-display`).
- **Ordem / remoção de seções:** `src/app/[lang]/page.tsx`.
- **CV:** coloque `cv-en.pdf` e `cv-pt.pdf` em `public/`.
