import type { ReactNode } from "react";
import type { SectionHeading } from "@/content/types";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { SectionHeader } from "./SectionHeader";

type SectionProps = {
  id: string;
  heading?: SectionHeading;
  children: ReactNode;
  className?: string;
};

/** Bloco padrão de seção: âncora + cabeçalho + container. */
export function Section({ id, heading, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={heading ? `${id}-title` : undefined} className={cn("py-20 sm:py-28", className)}>
      <Container>
        {heading && (
          <div id={`${id}-title`}>
            <SectionHeader {...heading} />
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
