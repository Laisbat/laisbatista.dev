import type { Content } from "./types";
import { profile, questStacks, skillLevels } from "./shared";

export const pt: Content = {
  meta: {
    title: "Laís Batista · Forward Deployed Engineer · React, Next.js, TypeScript",
    description:
      "Engenheira full-stack que entra no time e entrega plataformas web modernas e seguras de ponta a ponta. Experiência com HP, CAIXA e BB Seguros.",
  },
  nav: [
    { id: "about", label: "Sobre" },
    { id: "skills", label: "Skills" },
    { id: "quests", label: "Projetos" },
    { id: "guilds", label: "Experiência" },
    { id: "contact", label: "Contato" },
  ],
  hero: {
    eyebrow: ["PLAYER 1", "LVL 6+", "CLASSE: FORWARD DEPLOYED ENGINEER"],
    name: profile.name,
    className: "Forward Deployed Engineer",
    tagline:
      "Entro no time, entendo o problema real e entrego software em produção de ponta a ponta, de migrações de legado a fluxos de verificação de identidade em larga escala.",
    sub: "Engenheira full-stack com foco em frontend · React · Next.js · TypeScript · Node · Brasil · Aberta a remoto internacional",
    ctas: {
      primary: { label: "▶ Start", href: "#quests" },
      secondary: { label: "Baixar CV", href: "/cv-pt.pdf" },
      tertiary: { label: "Contato", href: "#contact" },
    },
    stats: [
      { label: "Anos entregando", value: "6+" },
      { label: "Plataformas legadas modernizadas", value: "4" },
      { label: "Menos bugs em homologação (HP)", value: "-40%" },
    ],
  },
  about: {
    tag: "[CHARACTER]",
    title: "Sobre mim",
    paragraphs: [
      "Sou engenheira full-stack com mais de 6 anos entregando software dentro de grandes organizações reguladas: banco, seguros, consórcio e tecnologia global (HP). Meu ponto forte é o espaço entre o negócio e o código. Sento com stakeholders, transformo requisitos difusos em arquitetura e entrego. Não por acaso, comecei como analista de requisitos de negócio antes de virar desenvolvedora.",
      "Liderei migrações de legado para stacks modernas, criei design systems do zero e entreguei segurança de identidade de ponta a ponta (biometria facial, face match, documentoscopia). Me importo com testes, CI/CD e qualidade de código, porque o que eu entrego precisa continuar funcionando depois que eu saio.",
      "Atualmente faço MBA em Engenharia de IA e toco um negócio de impressão 3D em paralelo.",
    ],
    attributes: [
      { icon: "🧭", title: "Perto do cliente", description: "Requisitos → arquitetura → entrega" },
      { icon: "🛡️", title: "Segurança", description: "Biometria, face match, documentoscopia" },
      { icon: "♻️", title: "Modernização", description: "JS legado → React / Next.js / TypeScript" },
      { icon: "🧪", title: "Qualidade", description: "Unitário, integração, E2E, SonarQube, CI/CD" },
      { icon: "🌎", title: "Pronta para remoto", description: "Inglês no dia a dia com times globais" },
    ],
  },
  skills: {
    tag: "[SKILL TREE]",
    title: "Skills",
    subtitle: "Níveis autoavaliados, de 1 a 10.",
    levelLabel: "LVL",
    branches: [
      { name: "Frontend", icon: "⚔️", skills: skillLevels.frontend },
      { name: "Arquitetura & Backend", icon: "🏰", skills: skillLevels.architecture },
      { name: "Qualidade & DevOps", icon: "🧪", skills: skillLevels.quality },
      { name: "Segurança", icon: "🛡️", skills: skillLevels.security },
      { name: "Negócio", icon: "🧭", skills: skillLevels.business },
      { name: "IA", icon: "🔮", skills: skillLevels.ai },
    ],
    buffsTitle: "Buffs passivos",
    buffs: ["Inglês · profissional", "Português · nativo", "Scrum Foundation (SFPC)"],
  },
  quests: {
    tag: "[QUESTS COMPLETED]",
    title: "Projetos",
    subtitle: "Missões reais, sem detalhes confidenciais.",
    labels: { mission: "Missão", actions: "O que fiz", loot: "Resultado", stack: "Stack" },
    items: [
      {
        id: "caixa",
        title: "Segurança de identidade no autoatendimento",
        client: "CAIXA Consórcio",
        mission:
          "Permitir que clientes contratem e gerenciem consórcios online, com segurança, num ambiente financeiro regulado.",
        actions:
          "Construí a camada de verificação de identidade do autoatendimento (biometria facial, face match, documentoscopia). Migrei apps legados em JS para React/Next.js/TypeScript e criei o design system da plataforma.",
        loot: "Onboarding digital seguro, UI consistente entre aplicações e código protegido por SonarQube e testes automatizados.",
        stack: questStacks.caixa,
      },
      {
        id: "hp",
        title: "Modernização das plataformas web da HP",
        client: "HP · via Atlântico",
        mission:
          "Evoluir produtos web usados diariamente por milhares de clientes da HP, com times internacionais, em inglês.",
        actions:
          "Liderei a refatoração da plataforma HP RSM para React/Next.js/TypeScript com micro frontends e MVVM. Entreguei features do HP Smart (auth JWT, i18n, AWS CloudFront) e introduzi testes automatizados no pipeline.",
        loot: "-40% de bugs em homologação após a automação de testes (Jest + RTL no Azure DevOps).",
        stack: questStacks.hp,
      },
      {
        id: "bb",
        title: "Um portal para vários sistemas",
        client: "BB Seguros · via Coopersystem",
        mission:
          "Centralizar o acesso a vários sistemas internos de seguros num único portal orquestrador (projeto “Maestro”).",
        actions:
          "Liderei a construção do micro frontend do zero em React + TypeScript: arquitetura, componentes reutilizáveis e estratégia de testes (unitários, integração, E2E), em contato diário com backend, QA e produto.",
        loot: "Ponto de entrada único e padronizado para sistemas internos, com entrega contínua via Jenkins, SonarQube e Docker/Kubernetes.",
        stack: questStacks.bb,
      },
    ],
  },
  guilds: {
    tag: "[GUILDS]",
    title: "Experiência",
    viaLabel: "via",
    items: [
      { period: "2025 – atual", name: "CAIXA Consórcio", via: "Pixel Perfect", role: "Full Stack Developer" },
      { period: "2022 – 2025", name: "HP", via: "Atlântico", role: "Full Stack Developer" },
      { period: "2021 – 2024", name: "BB Seguros", via: "Coopersystem", role: "Desenvolvedora Frontend" },
      { period: "2020 – 2021", name: "ArcelorMittal", via: "Cadmus", role: "Full Stack Developer" },
      { period: "2019 – 2020", name: "DATASUS · Ministério da Saúde", via: "Tarea", role: "Analista de Requisitos de Negócio" },
      { period: "2016 – 2017", name: "INSS", role: "Estagiária" },
    ],
    educationTitle: "Formação",
    education: [
      "MBA em Engenharia de IA · UNIPDS (2026 – 2027, em andamento)",
      "Tecnólogo em Análise de Sistemas · UniCEUB",
    ],
  },
  sideQuest: {
    tag: "[SIDE QUEST]",
    title: "Além do código",
    name: "Miimo · estúdio de impressão 3D",
    description:
      "Fundadora da Miimo, estúdio de impressão 3D. Tocar um negócio próprio me mantém perto do cliente, dos custos e dos prazos, e é a mesma mentalidade que levo para a engenharia.",
    link: { label: "Visitar miimobr.com", href: profile.miimo },
  },
  contact: {
    tag: "[NEW GAME +]",
    title: "Vamos conversar",
    text: "Busco uma vaga de Forward Deployed / Frontend Sênior em que eu possa trabalhar perto do cliente e entregar o que importa.",
    links: [
      { label: "E-mail", href: `mailto:${profile.email}` },
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
      { label: "CV (PDF)", href: "/cv-pt.pdf" },
    ],
  },
  footer: { text: "Feito com Next.js · TypeScript · Tailwind", switchLanguage: "English" },
};
