export type Locale = "en" | "pt";

export type Link = { label: string; href: string };

export type Skill = {
  name: string;
  /** 1–10 */
  level: number;
};

export type SkillBranch = {
  name: string;
  icon: string;
  skills: Skill[];
};

export type Attribute = { icon: string; title: string; description: string };

export type Quest = {
  id: string;
  title: string;
  client: string;
  mission: string;
  actions: string;
  loot: string;
  stack: string[];
};

export type Guild = {
  period: string;
  name: string;
  via?: string;
  role: string;
};

export type SectionHeading = {
  /** Rótulo "gamer" exibido acima do título, ex.: [SKILL TREE] */
  tag: string;
  title: string;
  subtitle?: string;
};

export type Content = {
  meta: { title: string; description: string };
  nav: { id: string; label: string }[];
  hero: {
    eyebrow: string[];
    name: string;
    className: string;
    tagline: string;
    sub: string;
    ctas: { primary: Link; secondary: Link; tertiary: Link };
    stats: { label: string; value: string }[];
  };
  about: SectionHeading & {
    paragraphs: string[];
    attributes: Attribute[];
  };
  skills: SectionHeading & {
    levelLabel: string;
    branches: SkillBranch[];
    buffsTitle: string;
    buffs: string[];
  };
  quests: SectionHeading & {
    labels: { mission: string; actions: string; loot: string; stack: string };
    items: Quest[];
  };
  guilds: SectionHeading & {
    items: Guild[];
    educationTitle: string;
    education: string[];
    viaLabel: string;
  };
  sideQuest: SectionHeading & {
    name: string;
    description: string;
    link: Link;
  };
  contact: SectionHeading & {
    text: string;
    links: Link[];
  };
  footer: { text: string; switchLanguage: string };
};
