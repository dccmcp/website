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
  title: "Early access — Packages not published yet",
  description:
    "DCCMCP integrations are still in development. There is no package to download today — reserve early access and tell us which software and features to build first.",
  alternates: { canonical: "/download", languages: { en: "/download", "zh-CN": "/zh/download" } },
  keywords: [
    "DCCMCP release date",
    "MCP server for Blender download",
    "MCP for Maya release",
  ],
};

const packageName = (slug: string) => `dccmcp-${slug.replace("mcp-for-", "")}`;

const reserveHref = "/mcp-for-zbrush#reserve";

const included = [
  `Every public integration — all ${integrations.length} products`,
  "Full typed tool surface for each host application",
  "Safety policy engine with a read-only default",
  "Undo for the last run, straight from the console",
  "Local audit log",
  `${toolCount}+ typed tools, updated as host applications ship`,
];

const faq = [
  {
    q: "When will the packages be published?",
    a: `They are still in development and there is no release date yet. Reserve early access on the integration pages to tell us which software and features to build first — we email everyone on the list when there is something ready to test.`,
  },
  {
    q: "Can I download or install anything today?",
    a: "No. There is no download link on this site yet, no package on npm or PyPI, and no install command that works today. The integration pages describe the visual companion we are building; nothing is installable yet.",
  },
  {
    q: "Will the Community edition be free?",
    a: "Yes. The Community edition for developers will be free at launch, with a read-only default policy and undo for the last run. The Visual Companion is a separate visual app with a one-time early-bird price of $59 (regular $79) when it ships; reserving is free today.",
  },
  {
    q: "Which agents will it work with?",
    a: "Any MCP-compatible client: Claude Code, Cursor, Codex, GitHub Copilot, Claude Desktop, Gemini CLI, Windsurf, Cline, Roo Code, Trae, Doubao, Qwen Code, Kimi, Zhipu GLM, CodeBuddy, Yuanbao, Lingma, Qoder, Continue, Zed, JetBrains AI, Goose, Warp, Coze, CodeGeeX, Comate, ERNIE, Spark, MiniMax Agent, OpenClaw and WorkBuddy — or an agent you build with the MCP SDK.",
  },
  {
    q: "Can I get early access for my studio?",
    a: "We are looking for design partners to test against real production files when a build is ready and give feedback on the policy model. Reserve early access or email support@dccmcp.com describing your pipeline and the software you would connect.",
  },
];

export default function DownloadPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36">
        <div className="bg-grid bg-grid-fade absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="aura absolute inset-x-0 top-0 -z-10 h-[460px]" aria-hidden="true" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="flex flex-col gap-6">
              <Reveal>
                <Eyebrow>Early access</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-balance-tight text-[32px] leading-[1.08] font-semibold text-fg sm:text-[42px] lg:text-[50px] lg:leading-[1.04]">
                  DCCMCP packages are not published yet
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-[58ch] text-[16px] leading-relaxed text-muted sm:text-[17px]">
                  All {integrations.length} integrations are still in development. There is nothing
                  to download today — no package on npm or PyPI, and no installer on this site. Reserve
                  early access to tell us which software and features to build first; this page will
                  become the install guide when the visual companion ships.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap items-center gap-3">
                  <ButtonLink href={reserveHref} size="lg">
                    Reserve early access
                    <ArrowRight className="h-4 w-4" weight="bold" />
                  </ButtonLink>
                  <ButtonLink href="/integrations" variant="outline" size="lg">
                    Browse integrations
                  </ButtonLink>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted">
                  <li className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-mint" weight="duotone" />
                    In development
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-mint" weight="duotone" />
                    Community edition will be free
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-mint" weight="duotone" />
                    No charge today
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal from="right" delay={0.12}>
              <div className="glass overflow-hidden rounded-2xl">
                <div className="border-b border-line/70 px-5 py-3">
                  <span className="font-mono text-[11px] tracking-wide text-muted uppercase">
                    Early-access reservation
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-5">
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    Reserve early access to tell us which software and features to build first. No
                    payment is collected today.
                  </p>
                  <a
                    href={reserveHref}
                    className="inline-flex items-center gap-2 font-mono text-[12.5px] text-mint transition-colors hover:text-mint-bright"
                  >
                    Reserve early access
                    <ArrowRight className="h-3.5 w-3.5" weight="bold" />
                  </a>
                  <div className="rounded-lg border border-line/80 bg-ink/70 p-4">
                    <p className="font-mono text-[11px] tracking-[0.12em] text-muted/80 uppercase">
                      Installers
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                      No installer, package or command is available today. When the visual companion
                      ships, this page becomes the install guide.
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
          eyebrow="Status"
          title="What is coming, and where each integration stands"
          description="Every integration is planned as a visual companion over a local MCP server. Nothing is published yet."
        />

        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2">
          {integrations.map((integration) => (
            <StaggerItem key={integration.slug} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-panel p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col">
                    <h3 className="text-[16px] font-medium text-fg">{integration.name}</h3>
                    <span className="font-mono text-[11px] text-muted">
                      {integration.category}
                    </span>
                  </div>
                  <Badge tone={integration.releaseStage === "Building now" ? "mint" : "neutral"}>
                    <Clock className="h-3 w-3" weight="bold" />
                    {integration.releaseStage === "Building now" ? "Building now" : "Planned"}
                  </Badge>
                </div>

                <dl className="flex flex-col gap-2 text-[13px]">
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted/80 uppercase">
                      Reserved package name (not published)
                    </dt>
                    <dd className="font-mono text-[11.5px] text-mint/90">
                      {packageName(integration.slug)}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted/80 uppercase">
                      Requires
                    </dt>
                    <dd className="text-[12.5px] text-muted">{integration.specs[0].value}</dd>
                  </div>
                </dl>

                <Link
                  href={`/${integration.slug}`}
                  className="group mt-auto inline-flex items-center gap-1.5 text-[13px] text-mint transition-colors hover:text-mint-bright"
                >
                  {integration.tools.length} tools planned · read the {integration.name} docs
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
                <h2 className="text-[17px] font-medium text-fg">
                  What the Community edition will include
                </h2>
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
                <h2 className="text-[17px] font-medium text-fg">Why it is not out yet</h2>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">
                Agent automation that touches production files has to be boring and reversible. We
                are finishing the parts that make that true — checkpoint and rollback behaviour
                across every host application, the policy model, and audit output — before we put
                installers in front of anyone.
              </p>
              <p className="text-[13.5px] leading-relaxed text-muted">
                We are looking for design partners to test against real production files when a build
                is ready. If you want to be one of them, reserve early access and tell us what you run.
              </p>
              <ButtonLink href={reserveHref} variant="outline" className="mt-auto self-start">
                <Bell className="h-4 w-4" weight="bold" />
                Reserve early access
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <Faq items={faq} id="download-faq" />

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
