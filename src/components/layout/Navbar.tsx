import type { Content, Locale } from "@/content";
import { Container } from "@/components/ui";
import { LanguageSwitch } from "./LanguageSwitch";

type NavbarProps = { nav: Content["nav"]; locale: Locale; switchLabel: string };

export function Navbar({ nav, locale, switchLabel }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-border bg-bg/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-pixel text-xs text-primary">
          LB<span className="text-accent">.dev</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-primary">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch current={locale} label={switchLabel} />
      </Container>
    </header>
  );
}
