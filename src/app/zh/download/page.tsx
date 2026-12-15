import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Check, Clock, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Faq } from "@/components/sections/faq";
import { integrations, toolCount } from "@/lib/integrations";

export const metadata: Metadata = {
  title: "早鸟预订 — 软件包尚未发布",
  description:
    "Blender、Maya、Houdini、3ds Max、Rhino、ZBrush、Photoshop、FreeCAD、QGIS 的 DCCMCP 图形化伴随应用仍在开发中，目前没有可下载的软件包；预订早鸟名额告诉我们优先做什么。",
  alternates: { canonical: "/zh/download", languages: { en: "/download", "zh-CN": "/zh/download" } },
  keywords: ["DCCMCP 发布时间", "MCP for Blender 下载", "MCP for Maya 中文"],
};

const packageName = (slug: string) => `dccmcp-${slug.replace("mcp-for-", "")}`;

const reserveHref = "/zh/mcp-for-zbrush#reserve";

const included = [
  `全部 ${integrations.length} 款公开集成 —— 不阉割功能`,
  "每个宿主软件的完整类型化工具面",
  "默认只读的安全策略引擎",
  "撤销最近一次运行（控制台内直接完成）",
  "本地审计日志",
  `${toolCount}+ 个类型化工具，随宿主软件更新`,
];

const faq = [
  {
    q: "软件包什么时候发布？",
    a: `仍在开发中，目前没有发布日期。请在集成页面预订早鸟名额，告诉我们优先开发哪些软件和功能——有可测试版本时我们会邮件通知名单上的所有人。`,
  },
  {
    q: "现在能下载或安装吗？",
    a: "不能。本站目前没有任何下载链接，npm 与 PyPI 上也没有软件包，也没有任何现在就能用的安装命令。集成页面描述的是正在开发的图形化伴随应用，目前尚无可安装内容。",
  },
  {
    q: "社区版会免费吗？",
    a: "会。面向开发者的社区版发布时免费，默认只读，并且可以撤销最近一次运行。图形化伴随应用是独立的可视化产品，发布后早鸟价 $59 一次性买断（原价 $79）；今天预订免费。",
  },
  {
    q: "会支持哪些 Agent？",
    a: "任何兼容 MCP 的客户端：Claude Code、Cursor、Codex、GitHub Copilot、Claude Desktop、Gemini CLI、Windsurf、Cline、Roo Code、Trae、豆包、通义千问、Kimi、智谱 GLM、CodeBuddy、腾讯元宝、通义灵码、Qoder、Continue、Zed、JetBrains AI、Goose、Warp、扣子、CodeGeeX、文心快码、文心一言、讯飞星火、MiniMax Agent、OpenClaw 与 WorkBuddy——或者你用 MCP SDK 自建的 Agent。",
  },
  {
    q: "我的工作室能拿到早期访问吗？",
    a: "我们正在招募能在真实生产文件上测试、并对策略模型提出反馈的设计伙伴。写信到 support@dccmcp.com，描述你的流水线和想接入的软件。",
  },
];

export default function ChineseDownloadPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36">
        <div className="bg-grid bg-grid-fade absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="aura absolute inset-x-0 top-0 -z-10 h-[460px]" aria-hidden="true" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="flex flex-col gap-6">
              <Reveal>
                <Eyebrow>早鸟预订</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-balance-tight text-[30px] leading-[1.15] font-semibold text-fg sm:text-[40px] lg:text-[48px] lg:leading-[1.1]">
                  DCCMCP 软件包尚未发布
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-[58ch] text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
                  全部 {integrations.length} 个集成仍在开发中。目前没有可下载的内容——npm 与 PyPI 上没有包，本站也没有安装器。预订早鸟名额，告诉我们优先开发哪些软件和功能；图形化伴随应用发布时，这个页面会变成安装指南。
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap items-center gap-3">
                  <ButtonLink href={reserveHref} size="lg">
                    预订早鸟名额
                    <ArrowRight className="h-4 w-4" weight="bold" />
                  </ButtonLink>
                  <ButtonLink href="/zh/integrations" variant="outline" size="lg">
                    浏览全部集成
                  </ButtonLink>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted">
                  <li className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-mint" weight="duotone" />
                    开发中
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-mint" weight="duotone" />
                    社区版将免费
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-mint" weight="duotone" />
                    今天不收费
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal from="right" delay={0.12}>
              <div className="glass overflow-hidden rounded-2xl">
                <div className="border-b border-line/70 px-5 py-3">
                  <span className="font-mono text-[11px] tracking-wide text-muted uppercase">
                    早鸟预订
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-5">
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    预订早鸟名额，告诉我们优先开发哪些软件和功能。今天不会收取任何费用。
                  </p>
                  <a
                    href={reserveHref}
                    className="inline-flex items-center gap-2 font-mono text-[12.5px] text-mint transition-colors hover:text-mint-bright"
                  >
                    预订早鸟名额
                    <ArrowRight className="h-3.5 w-3.5" weight="bold" />
                  </a>
                  <div className="rounded-lg border border-line/80 bg-ink/70 p-4">
                    <p className="font-mono text-[11px] tracking-[0.12em] text-muted/80 uppercase">
                      安装器
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      目前没有可用的安装器、软件包或命令。图形化伴随应用发布后，这个页面会变成安装指南。
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section id="status" className="border-y border-line/60 bg-ink-deep/40">
        <SectionHeading
          eyebrow="状态"
          title="即将支持哪些软件，各自进展如何"
          description="每个集成计划由一个本地 MCP Server 加图形化伴随应用组成。目前还没有发布任何内容。"
        />
        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2">
          {integrations.map((integration) => (
            <StaggerItem key={integration.slug} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-panel p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col">
                    <h3 className="text-[16px] font-medium text-fg">{integration.name}</h3>
                    <span className="font-mono text-[11px] text-muted">{integration.category}</span>
                  </div>
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" weight="bold" />
                    即将发布
                  </Badge>
                </div>
                <dl className="flex flex-col gap-2 text-[13px]">
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted/80 uppercase">
                      预留包名（尚未发布）
                    </dt>
                    <dd className="font-mono text-[11.5px] text-mint/90">
                      {packageName(integration.slug)}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted/80 uppercase">
                      版本要求
                    </dt>
                    <dd className="text-[12.5px] text-muted">{integration.specs[0].value}</dd>
                  </div>
                </dl>
                <Link
                  href={`/zh/${integration.slug}`}
                  className="group mt-auto inline-flex items-center gap-1.5 text-[13px] text-mint transition-colors hover:text-mint-bright"
                >
                  计划 {integration.tools.length} 个工具 · 查看 {integration.name} 文档
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    weight="bold"
                  />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-panel p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <Check className="h-5 w-5 text-mint" weight="bold" aria-hidden="true" />
                <h2 className="text-[17px] font-medium text-fg">社区版将包含</h2>
              </div>
              <ul className="flex flex-col gap-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" weight="bold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.06}>
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-panel/60 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-mint" weight="duotone" aria-hidden="true" />
                <h2 className="text-[17px] font-medium text-fg">为什么还没发布</h2>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">
                会碰生产文件的 Agent 自动化，必须做到「无聊且可回滚」。我们正在把这些前提做完——覆盖每个宿主软件的检查点与回滚行为、策略模型、审计输出——然后才会把安装包放到任何人面前。
              </p>
              <p className="text-[13.5px] leading-relaxed text-muted">
                我们正在寻找设计伙伴，等有可测试版本时用真实生产文件验证。想加入的话，预订早鸟名额并告诉我们你用什么软件。
              </p>
              <ButtonLink href={reserveHref} variant="outline" className="mt-auto self-start">
                <Bell className="h-4 w-4" weight="bold" />
                预订早鸟名额
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <Faq items={faq} id="download-faq" locale="zh" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </>
  );
}
