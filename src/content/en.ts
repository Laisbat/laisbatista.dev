import type { Content } from "./types";
import { profile, questStacks, skillLevels } from "./shared";

export const en: Content = {
  meta: {
    title: "Laís Batista · Forward Deployed Engineer · React, Next.js, TypeScript",
    description:
      "Full-stack engineer who embeds with teams to ship secure, modern web platforms end-to-end. Experience with HP, CAIXA and BB Seguros.",
  },
  nav: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "quests", label: "Case studies" },
    { id: "guilds", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    eyebrow: ["PLAYER 1", "LVL 6+", "CLASS: FORWARD DEPLOYED ENGINEER"],
    name: profile.name,
    className: "Forward Deployed Engineer",
    tagline:
      "I embed with teams, understand the real problem, and ship production software end-to-end, from legacy migrations to identity-verification flows used at scale.",
    sub: "Frontend-heavy full-stack engineer · React · Next.js · TypeScript · Node · Brazil · Open to remote worldwide",
    ctas: {
      primary: { label: "▶ Start", href: "#quests" },
      secondary: { label: "Download CV", href: "/cv-en.pdf" },
      tertiary: { label: "Contact", href: "#contact" },
    },
    stats: [
      { label: "Years shipping", value: "6+" },
      { label: "Legacy platforms modernized", value: "4" },
      { label: "Fewer bugs in QA (HP)", value: "-40%" },
    ],
  },
  about: {
    tag: "[CHARACTER]",
    title: "About me",
    paragraphs: [
      "I'm a full-stack engineer with 6+ years shipping software inside large, regulated organizations: banking, insurance, consortia and global tech (HP). My sweet spot is the space between business and code: I sit with stakeholders, turn fuzzy requirements into architecture, and deliver. That's why I started as a business-requirements analyst before becoming a developer.",
      "I've led legacy-to-modern migrations, built design systems from scratch, and shipped end-to-end identity security (facial biometrics, face match, document verification). I care about tests, CI/CD and code quality, because what I deliver has to keep working after I leave.",
      "Currently pursuing an MBA in AI Engineering, and running a 3D-printing business on the side.",
    ],
    attributes: [
      { icon: "🧭", title: "Client-facing", description: "Requirements → architecture → delivery" },
      { icon: "🛡️", title: "Security-minded", description: "Biometrics, face match, document verification" },
      { icon: "♻️", title: "Modernizer", description: "Legacy JS → React / Next.js / TypeScript" },
      { icon: "🧪", title: "Quality-driven", description: "Unit, integration, E2E, SonarQube, CI/CD" },
      { icon: "🌎", title: "Remote-ready", description: "Daily English collaboration with global teams" },
    ],
  },
  skills: {
    tag: "[SKILL TREE]",
    title: "Skills",
    subtitle: "Self-assessed levels, from 1 to 10.",
    levelLabel: "LVL",
    branches: [
      { name: "Frontend", icon: "⚔️", skills: skillLevels.frontend },
      { name: "Architecture & Backend", icon: "🏰", skills: skillLevels.architecture },
      { name: "Quality & DevOps", icon: "🧪", skills: skillLevels.quality },
      { name: "Security", icon: "🛡️", skills: skillLevels.security },
      { name: "Business", icon: "🧭", skills: skillLevels.business },
      { name: "AI", icon: "🔮", skills: skillLevels.ai },
    ],
    buffsTitle: "Passive buffs",
    buffs: ["English · professional", "Portuguese · native", "Scrum Foundation (SFPC)"],
  },
  quests: {
    tag: "[QUESTS COMPLETED]",
    title: "Case studies",
    subtitle: "Real missions, no confidential details.",
    labels: { mission: "Mission", actions: "What I did", loot: "Loot", stack: "Stack" },
    items: [
      {
        id: "caixa",
        title: "Identity security for digital self-service",
        client: "CAIXA Consórcio",
        mission:
          "Let customers buy and manage consortia online, safely, in a heavily regulated financial environment.",
        actions:
          "Built the identity-verification layer of the self-service platform, integrating facial biometrics, face match and document verification. Migrated legacy JS apps to React/Next.js/TypeScript and created the platform's design system.",
        loot: "Secure digital onboarding, consistent UI across apps, and a codebase gated by SonarQube and automated tests.",
        stack: questStacks.caixa,
      },
      {
        id: "hp",
        title: "Modernizing HP's web platforms",
        client: "HP · via Atlântico",
        mission:
          "Evolve web products used daily by thousands of HP customers, working with international teams in English.",
        actions:
          "Led the refactor of the HP RSM platform to React/Next.js/TypeScript with micro frontends and MVVM. Shipped HP Smart features (JWT auth, i18n, AWS CloudFront) and introduced automated testing in the pipeline.",
        loot: "-40% bugs reaching QA after test automation (Jest + RTL in Azure DevOps).",
        stack: questStacks.hp,
      },
      {
        id: "bb",
        title: "One portal for many systems",
        client: "BB Seguros · via Coopersystem",
        mission:
          "Centralize access to many internal insurance systems in a single orchestration portal (project “Maestro”).",
        actions:
          "Led the micro frontend build from scratch in React + TypeScript: architecture, reusable components and test strategy (unit, integration, E2E), working daily with backend, QA and product.",
        loot: "A single, standardized entry point for internal systems, delivered via CI/CD with Jenkins, SonarQube and Docker/Kubernetes.",
        stack: questStacks.bb,
      },
    ],
  },
  guilds: {
    tag: "[GUILDS]",
    title: "Experience",
    viaLabel: "via",
    items: [
      { period: "2025 – now", name: "CAIXA Consórcio", via: "Pixel Perfect", role: "Full Stack Developer" },
      { period: "2022 – 2025", name: "HP", via: "Atlântico", role: "Full Stack Developer" },
      { period: "2021 – 2024", name: "BB Seguros", via: "Coopersystem", role: "Frontend Developer" },
      { period: "2020 – 2021", name: "ArcelorMittal", via: "Cadmus", role: "Full Stack Developer" },
      { period: "2019 – 2020", name: "DATASUS · Ministry of Health", via: "Tarea", role: "Business Requirements Analyst" },
      { period: "2016 – 2017", name: "INSS", role: "Intern" },
    ],
    educationTitle: "Education",
    education: [
      "MBA in AI Engineering · UNIPDS (2026 – 2027, in progress)",
      "B.Tech in Systems Analysis · UniCEUB",
    ],
  },
  sideQuest: {
    tag: "[SIDE QUEST]",
    title: "Beyond code",
    name: "Miimo · 3D printing studio",
    description:
      "Founder of Miimo, a 3D-printing studio. Running a small business keeps me close to customers, costs and shipping deadlines. That's the same mindset I bring to engineering.",
    link: { label: "Visit miimobr.com", href: profile.miimo },
  },
  contact: {
    tag: "[NEW GAME +]",
    title: "Let's talk",
    text: "Looking for a Forward Deployed / Senior Frontend role where I can work close to customers and ship things that matter.",
    links: [
      { label: "Email", href: `mailto:${profile.email}` },
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
      { label: "CV (PDF)", href: "/cv-en.pdf" },
    ],
  },
  footer: { text: "Built with Next.js · TypeScript · Tailwind", switchLanguage: "Português" },
};
