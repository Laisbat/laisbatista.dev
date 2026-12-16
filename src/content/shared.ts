// Dados que não mudam entre idiomas.

export const profile = {
  name: "Laís Batista",
  email: "lais.batista.pereira@gmail.com",
  linkedin: "https://www.linkedin.com/in/laisbatistapereira",
  github: "https://github.com/Laisbat",
  miimo: "https://www.miimobr.com/",
  siteUrl: "https://laisbatista.dev",
};

/** Níveis 1–10. Ajuste aqui: vale para os dois idiomas. */
export const skillLevels = {
  frontend: [
    { name: "React", level: 9 },
    { name: "TypeScript", level: 9 },
    { name: "Next.js", level: 8 },
    { name: "Tailwind / Design Systems / Storybook", level: 8 },
    { name: "Redux · Zustand · Recoil", level: 8 },
    { name: "Angular", level: 5 },
  ],
  architecture: [
    { name: "Micro frontends", level: 8 },
    { name: "Legacy migration", level: 8 },
    { name: "Node.js · REST · GraphQL", level: 6 },
  ],
  quality: [
    { name: "Jest · RTL · Cypress", level: 8 },
    { name: "CI/CD · SonarQube", level: 7 },
    { name: "Docker · Kubernetes", level: 5 },
  ],
  security: [{ name: "Identity verification (biometrics, face match)", level: 7 }],
  business: [
    { name: "Requirements · Stakeholders", level: 8 },
    { name: "Scrum · Kanban", level: 8 },
  ],
  ai: [{ name: "AI Engineering", level: 4 }],
};

export const questStacks = {
  caixa: ["React", "Next.js", "TypeScript", "Tailwind", "Zustand", "Storybook", "Jest", "Cypress", "Sentry", "GitHub Actions", "Azure DevOps"],
  hp: ["React", "Next.js", "TypeScript", "Redux", "Tailwind", "Micro frontends", "AWS CloudFront", "Jest", "RTL", "Azure DevOps"],
  bb: ["React", "TypeScript", "Tailwind", "Material UI", "Jest", "RTL", "Cypress", "Jenkins", "Docker", "Kubernetes"],
};
