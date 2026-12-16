import type { SectionHeading } from "@/content/types";
import { PixelTag } from "./PixelTag";

export function SectionHeader({ tag, title, subtitle }: SectionHeading) {
  return (
    <header className="mb-10 flex flex-col gap-3">
      <PixelTag tone="accent">{tag}</PixelTag>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="text-muted">{subtitle}</p>}
    </header>
  );
}
