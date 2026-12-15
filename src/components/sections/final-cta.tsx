import { Clock } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/config";

const copy = {
  en: {
    badge: "Early access · in development",
    title: "Put an agent inside your real tools — without putting your pipeline at risk",
    body:
      "When the visual companion ships, it will connect your AI agent to Blender, Maya, Houdini, 3ds Max, Rhino, ZBrush, Photoshop, FreeCAD or QGIS — no GitHub, no terminal, no JSON config. Reserve early access and tell us what to build first.",
    cta: "Reserve early access",
    secondary: "Browse integrations",
    href: "/mcp-for-zbrush#reserve",
    secondaryHref: "/integrations",
    footnote: "macOS · Windows — no charge today; early-bird $59 one-time when it ships",
  },
  zh: {
    badge: "早鸟预订 · 开发中",
    title: "把 Agent 放进真实软件，同时守住你的流水线",
    body:
      "图形化伴随应用发布后，会把你的 AI agent 连到 Blender、Maya、Houdini、3ds Max、Rhino、ZBrush、Photoshop、FreeCAD 与 QGIS——不用 GitHub、不用终端、不用改配置文件。预订早鸟名额，并告诉我们优先做哪些软件和功能。",
    cta: "预订早鸟名额",
    secondary: "浏览全部集成",
    href: "/zh/mcp-for-zbrush#reserve",
    secondaryHref: "/zh/integrations",
    footnote: "macOS · Windows——今天不收费；发布后早鸟价 $59 一次性买断",
  },
} as const;

export function FinalCta({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section className="relative overflow-hidden border-t border-line/60 py-20 sm:py-24">
      <div className="aura absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-grid bg-grid-fade absolute inset-0 -z-10 opacity-50" aria-hidden="true" />

      <Container>
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] text-muted">
            <Clock className="h-3.5 w-3.5 text-mint" weight="duotone" />
            {t.badge}
          </span>

          <h2 className="text-balance-tight text-3xl font-semibold text-fg sm:text-4xl lg:text-[44px] lg:leading-[1.06]">
            {t.title}
          </h2>

          <p className="max-w-[58ch] text-[15.5px] leading-relaxed text-muted">
            {t.body}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={t.href} size="lg">
              {t.cta}
            </ButtonLink>
            <ButtonLink href={t.secondaryHref} variant="outline" size="lg">
              {t.secondary}
            </ButtonLink>
          </div>

          <p className="font-mono text-[11.5px] text-muted/80">
            {t.footnote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
