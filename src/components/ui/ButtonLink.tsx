import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-ink border-primary hover:brightness-110",
  secondary: "bg-surface text-text border-border hover:border-accent-2 hover:text-accent-2",
  ghost: "bg-transparent text-muted border-transparent hover:text-text shadow-none",
};

type ButtonLinkProps = ComponentProps<"a"> & { variant?: Variant };

/** Link com aparência de botão. Links externos abrem em nova aba automaticamente. */
export function ButtonLink({ variant = "primary", className, href = "#", ...props }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-theme border-2 px-5 py-3 font-pixel text-[10px] uppercase tracking-wider shadow-pixel",
        "transition-all duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
