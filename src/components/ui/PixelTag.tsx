import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "primary" | "accent" | "accent-2" | "muted";

const tones: Record<Tone, string> = {
  primary: "text-primary",
  accent: "text-accent",
  "accent-2": "text-accent-2",
  muted: "text-muted",
};

/** Rótulo em fonte pixel, ex.: [SKILL TREE], PLAYER 1. */
export function PixelTag({
  children,
  tone = "primary",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("font-pixel text-[10px] leading-relaxed tracking-wider uppercase sm:text-xs", tones[tone], className)}>
      {children}
    </span>
  );
}
