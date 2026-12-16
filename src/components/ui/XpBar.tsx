import type { CSSProperties } from "react";

type XpBarProps = {
  label: string;
  /** 1 a `max` */
  level: number;
  max?: number;
  levelLabel?: string;
};

/**
 * Barra de XP segmentada. Sem JS: já renderiza preenchida (SEO/no-JS ok) e,
 * em navegadores com scroll-driven animations, "enche" ao entrar na tela.
 */
export function XpBar({ label, level, max = 10, levelLabel = "LVL" }: XpBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-pixel text-[10px] whitespace-nowrap text-primary">
          {levelLabel} {level}
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={level}
        className="xp-bar grid gap-1"
        style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            className={i < level ? "xp-seg xp-seg--on" : "xp-seg"}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
