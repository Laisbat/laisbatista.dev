import type { Content } from "@/content/types";
import { Card, PixelTag, Section } from "@/components/ui";

export function Guilds({ guilds }: { guilds: Content["guilds"] }) {
  const { items, educationTitle, education, viaLabel, ...heading } = guilds;
  return (
    <Section id="guilds" heading={heading} className="bg-surface/40">
      {/* Faixa de "guilds": nomes em texto (troque por logos monocromáticos em /public/logos se quiser) */}
      <ul className="mb-12 flex flex-wrap gap-3">
        {items.slice(0, 4).map((g) => (
          <li
            key={g.name}
            className="rounded-theme border-2 border-border bg-surface px-5 py-3 font-pixel text-[10px] uppercase tracking-wider text-muted"
          >
            {g.name}
          </li>
        ))}
      </ul>

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <ol className="relative flex flex-col gap-6 border-l-2 border-border pl-6">
          {items.map((g) => (
            <li key={g.name + g.period} className="relative">
              <span aria-hidden className="absolute top-1.5 -left-[31px] size-3 border-2 border-primary bg-bg" />
              <p className="font-mono text-xs text-muted">{g.period}</p>
              <p className="text-lg font-semibold">{g.name}</p>
              <p className="text-sm text-text/80">
                {g.role}
                {g.via && (
                  <span className="text-muted">
                    {" "}
                    · {viaLabel} {g.via}
                  </span>
                )}
              </p>
            </li>
          ))}
        </ol>
        <Card className="h-fit">
          <PixelTag tone="accent-2">{educationTitle}</PixelTag>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-text/90">
            {education.map((e) => (
              <li key={e}>🎓 {e}</li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
