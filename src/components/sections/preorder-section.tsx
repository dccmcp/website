import { CheckCircle, Clock, Plugs, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/ui/section";
import { PreorderForm } from "@/components/site/preorder-form";
import type { Locale } from "@/i18n/config";

const copy = {
  en: {
    eyebrow: "Early access",
    title: (software: string) => `Reserve the visual companion for ${software}`,
    description:
      "A visual companion app that connects your AI agent to your tools — no GitHub, no terminal, no JSON config. Tell us what to build first; reserving is free and does not charge you today.",
    previewLabel: "Concept preview",
    previewFooter: "Illustrative concept — not a product screenshot.",
    connected: (software: string) => `Connected to ${software}`,
    local: "Local session · ready",
    chooseAgent: "Choose agent",
    agents: ["Claude", "Cursor", "Codex"],
    approvalLabel: "Approval required",
    approvalTitle: "Agent wants to run",
    approvalAction: "Batch export 12 objects",
    approve: "Approve",
    reject: "Reject",
    approvalNote: "Nothing runs until you approve this step.",
    history: "History",
    historyRows: [
      { label: "Checkpoint saved", time: "10:42" },
      { label: "Batch export completed", time: "10:43" },
      { label: "Undo available", time: "1 step" },
    ],
    noTerminal: "No terminal",
  },
  zh: {
    eyebrow: "早鸟预订",
    title: (software: string) => `预订 ${software} 图形化伴随应用`,
    description:
      "图形化伴随应用，把你的 AI agent 连到软件——不用 GitHub、不用终端、不用改配置文件。告诉我们最该先做哪些软件和功能；预订免费，今天不收取任何费用。",
    previewLabel: "概念预览",
    previewFooter: "界面概念示意，不是产品截图。",
    connected: (software: string) => `已连接 ${software}`,
    local: "本地会话 · 就绪",
    chooseAgent: "选择 Agent",
    agents: ["Claude", "Cursor", "Codex"],
    approvalLabel: "等待批准",
    approvalTitle: "Agent 想要执行",
    approvalAction: "批量导出 12 个对象",
    approve: "批准",
    reject: "拒绝",
    approvalNote: "你批准之前，这一步不会运行。",
    history: "历史记录",
    historyRows: [
      { label: "检查点已保存", time: "10:42" },
      { label: "批量导出完成", time: "10:43" },
      { label: "可撤销", time: "1 步" },
    ],
    noTerminal: "不用终端",
  },
} as const;

export function PreorderSection({
  software,
  defaultHost,
  hosts,
  locale = "en",
}: {
  software: string;
  defaultHost: string;
  hosts: string[];
  locale?: Locale;
}) {
  const t = copy[locale];

  return (
    <Section id="reserve" className="border-y border-line/60 bg-ink-deep/40">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title(software)}
        description={t.description}
      />

      <div className="mt-10 grid items-start gap-6 lg:mt-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
        <Reveal from="left">
          <figure className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_24px_70px_-36px_rgba(45,212,191,0.35)]">
            <div className="flex items-center justify-between gap-3 border-b border-line/70 bg-panel-raised/60 px-5 py-3.5">
              <Badge tone="mint">{t.previewLabel}</Badge>
              <span className="font-mono text-[10.5px] tracking-[0.12em] text-muted/80 uppercase">
                {t.noTerminal}
              </span>
            </div>

            <div
              className="relative flex flex-col gap-4 p-5 sm:p-6"
              aria-label={`${t.previewLabel} — ${t.previewFooter}`}
            >
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

              <div className="relative flex items-center justify-between gap-3 rounded-xl border border-mint/25 bg-mint/8 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium text-fg">{t.connected(software)}</span>
                    <span className="font-mono text-[10.5px] text-muted">{t.local}</span>
                  </div>
                </div>
                <Plugs className="h-5 w-5 text-mint" weight="duotone" aria-hidden="true" />
              </div>

              <div className="relative flex flex-col gap-2.5">
                <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted/80 uppercase">
                  {t.chooseAgent}
                </span>
                <div className="flex flex-wrap gap-2">
                  {t.agents.map((agent, index) => (
                    <span
                      key={agent}
                      className={
                        index === 0
                          ? "inline-flex items-center gap-1.5 rounded-lg border border-mint/40 bg-mint/10 px-3 py-1.5 text-[12.5px] font-medium text-mint-bright"
                          : "inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel-raised/70 px-3 py-1.5 text-[12.5px] text-muted"
                      }
                    >
                      {index === 0 ? (
                        <CheckCircle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                      ) : null}
                      {agent}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative rounded-xl border border-amber-400/25 bg-amber-400/6 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] text-amber-200 uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                    {t.approvalLabel}
                  </span>
                  <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-100">
                    1 / 3
                  </span>
                </div>
                <div className="mt-3 flex flex-col gap-1">
                  <span className="text-[12.5px] text-muted">{t.approvalTitle}</span>
                  <span className="text-[14.5px] font-medium text-fg">{t.approvalAction}</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-8 items-center rounded-lg bg-mint px-3 text-[12px] font-medium text-ink">
                    {t.approve}
                  </span>
                  <span className="inline-flex h-8 items-center rounded-lg border border-line bg-panel px-3 text-[12px] text-muted">
                    {t.reject}
                  </span>
                  <span className="ml-auto text-[11px] text-muted/80">{t.approvalNote}</span>
                </div>
              </div>

              <div className="relative flex flex-col gap-2.5 rounded-xl border border-line bg-panel-raised/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted/80 uppercase">
                    {t.history}
                  </span>
                  <Clock className="h-4 w-4 text-muted" weight="duotone" aria-hidden="true" />
                </div>
                <ul className="flex flex-col gap-2">
                  {t.historyRows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line/70 bg-ink/50 px-3 py-2 text-[12px]"
                    >
                      <span className="flex items-center gap-2 text-muted">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint/80" aria-hidden="true" />
                        {row.label}
                      </span>
                      <span className="font-mono text-[10.5px] text-muted/70">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <figcaption className="border-t border-line/70 bg-panel-raised/50 px-5 py-3 text-[11.5px] text-muted/80">
              {t.previewFooter}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal from="right" delay={0.06}>
          <div className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
            <PreorderForm locale={locale} defaultHost={defaultHost} hosts={hosts} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
