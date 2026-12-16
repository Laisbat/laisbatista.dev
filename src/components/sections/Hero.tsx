import type { Content } from "@/content/types";
import { ButtonLink, Card, Container, PixelTag } from "@/components/ui";

export function Hero({ hero }: { hero: Content["hero"] }) {
  const initials = hero.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section id="top" className="scanlines border-b-2 border-border pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {hero.eyebrow.map((item, i) => (
              <PixelTag key={item} tone={i === 0 ? "accent" : "muted"}>
                {item}
              </PixelTag>
            ))}
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            {hero.name}
            <span className="animate-blink text-primary">_</span>
          </h1>

          <p className="max-w-2xl text-lg text-text/90 sm:text-xl">{hero.tagline}</p>
          <p className="max-w-2xl text-sm text-muted">{hero.sub}</p>

          <div className="mt-2 flex flex-wrap gap-4">
            <ButtonLink href={hero.ctas.primary.href}>{hero.ctas.primary.label}</ButtonLink>
            <ButtonLink href={hero.ctas.secondary.href} variant="secondary" download>
              {hero.ctas.secondary.label}
            </ButtonLink>
            <ButtonLink href={hero.ctas.tertiary.href} variant="ghost">
              {hero.ctas.tertiary.label}
            </ButtonLink>
          </div>
        </div>

        {/* Character card */}
        <Card className="flex flex-col gap-6 bg-surface/80 backdrop-blur">
          <div className="flex items-center gap-4">
            <div
              aria-hidden
              className="grid size-20 shrink-0 place-items-center rounded-theme border-2 border-primary bg-surface-2 font-pixel text-xl text-primary"
            >
              {initials}
            </div>
            <div className="flex flex-col gap-1">
              <PixelTag tone="muted">Class</PixelTag>
              <span className="text-lg font-semibold">{hero.className}</span>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 rounded-theme border border-border bg-surface-2 p-3">
                <dt className="order-2 text-[11px] leading-tight text-muted">{stat.label}</dt>
                <dd className="order-1 font-pixel text-sm text-accent-2">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </Container>
    </section>
  );
}
