import { notFound } from "next/navigation";
import { getContent, hasLocale } from "@/content";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About, Contact, Guilds, Hero, Quests, SideQuest, Skills } from "@/components/sections";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <>
      <Navbar nav={c.nav} locale={lang} switchLabel={c.footer.switchLanguage} />
      <main>
        <Hero hero={c.hero} />
        <About about={c.about} />
        <Skills skills={c.skills} />
        <Quests quests={c.quests} />
        <Guilds guilds={c.guilds} />
        <SideQuest sideQuest={c.sideQuest} />
        <Contact contact={c.contact} />
      </main>
      <Footer name={c.hero.name} text={c.footer.text} />
    </>
  );
}
