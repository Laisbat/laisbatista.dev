import type { Content, Quest } from "@/content/types";
import { Card, ChipList, PixelTag, Section } from "@/components/ui";

type Labels = Content["quests"]["labels"];

function QuestCard({ quest, index, labels }: { quest: Quest; index: number; labels: Labels }) {
  const rows = [
    { label: labels.mission, value: quest.mission },
    { label: labels.actions, value: quest.actions },
  ];
  return (
    <Card interactive className="flex h-full flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <PixelTag tone="accent-2">Quest {String(index + 1).padStart(2, "0")}</PixelTag>
        <span className="font-pixel text-[10px] text-primary">✓ CLEAR</span>
      </div>
      <div>
        <h3 className="text-xl font-bold">{quest.title}</h3>
        <p className="text-sm text-muted">{quest.client}</p>
      </div>
      <dl className="flex flex-col gap-4 text-sm leading-relaxed">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="mb-1 font-semibold text-text">{row.label}</dt>
            <dd className="text-text/80">{row.value}</dd>
          </div>
        ))}
        <div className="rounded-theme border border-primary/40 bg-primary/10 p-3">
          <dt className="mb-1 font-semibold text-primary">🏆 {labels.loot}</dt>
          <dd className="text-text/90">{quest.loot}</dd>
        </div>
      </dl>
      <div className="mt-auto">
        <p className="sr-only">{labels.stack}</p>
        <ChipList items={quest.stack} />
      </div>
    </Card>
  );
}

export function Quests({ quests }: { quests: Content["quests"] }) {
  const { items, labels, ...heading } = quests;
  return (
    <Section id="quests" heading={heading}>
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((quest, i) => (
          <QuestCard key={quest.id} quest={quest} index={i} labels={labels} />
        ))}
      </div>
    </Section>
  );
}
