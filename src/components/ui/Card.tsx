import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & {
  /** Destaca a borda no hover (para cards clicáveis/interativos). */
  interactive?: boolean;
};

export function Card({ className, interactive, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-theme border-2 border-border bg-surface p-5 shadow-pixel sm:p-6",
        interactive && "transition-transform duration-150 hover:-translate-y-1 hover:border-primary",
        className,
      )}
      {...props}
    />
  );
}
