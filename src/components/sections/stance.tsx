import {
  Brain,
  CheckCircle,
  ClockCounterClockwise,
  Gauge,
  Hand,
  MagnifyingGlass,
  Palette,
  Repeat,
  Robot,
} from "@phosphor-icons/react/dist/ssr";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import type { Locale } from "@/i18n/config";

type StanceCopy = {
  eyebrow: string;
  title: string;
  description: string;
  agentTitle: string;
  agentNote: string;
  humanTitle: string;
  humanNote: string;
  footnote: string;
  items: {
    title: string;
    body: string;
    side: "agent" | "human";
    icon: typeof Robot;
  }[];
};

const copy: Record<Locale, StanceCopy> = {
  en: {
    eyebrow: "Our stance",
    title: "The agent assists. The artist still decides.",
    description:
      "DCCMCP is not a \u201cmake me a model\u201d button. It is a local, auditable control layer that takes the tedious passes off your desk \u2014 monitoring, checking, cleaning up, rolling back \u2014 while every creative decision stays yours. Automation that helps you finish your work is not the same thing as automation that replaces it.",
    agentTitle: "What we hand to the agent",
    agentNote: "Repetitive, verifiable, reversible \u2014 and boring on purpose.",
    humanTitle: "What never leaves your hands",
    humanNote: "Judgement, taste and authorship \u2014 not a feature we can ship.",
    footnote:
      "This is not a slogan we invented. It is what working artists told us: their objection was never to tooling, it was to being replaced by it. So we build the assistant, not the author.",
    items: [
      {
        side: "agent",
        icon: Repeat,
        title: "The repetitive passes",
        body: "Batch renaming, cleanup, material assignment, naming conventions and export prep across hundreds of objects \u2014 the work nobody wants to do by hand.",
      },
      {
        side: "agent",
        icon: MagnifyingGlass,
        title: "Inspection and checks",
        body: "Read-only model health reports and policy checks that tell you what is actually wrong with a scene before it leaves the building.",
      },
      {
        side: "agent",
        icon: ClockCounterClockwise,
        title: "Monitoring and rollback",
        body: "Every call logged, every write checkpointed. A run that goes sideways is one click away from being undone.",
      },
      {
        side: "agent",
        icon: Gauge,
        title: "Reproducible automation",
        body: "Headless batch jobs and deterministic pipelines you can re-run identically next week, next month, on the next project.",
      },
      {
        side: "human",
        icon: Palette,
        title: "Taste and form",
        body: "Proportions, silhouette, composition, colour \u2014 the judgement that makes the result yours and not a plausible average.",
      },
      {
        side: "human",
        icon: Brain,
        title: "Intent and story",
        body: "What gets built, why it exists and what the client actually asked for. An agent can execute a brief; it cannot want one.",
      },
      {
        side: "human",
        icon: Hand,
        title: "The last five percent",
        body: "Final craft and the details only an artist notices. The part that separates finished work from generated work.",
      },
      {
        side: "human",
        icon: CheckCircle,
        title: "Sign-off",
        body: "Nothing touches a production file or a client deliverable without your explicit approval. The final call is always human.",
      },
    ],
  },
  zh: {
    eyebrow: "我们的立场",
    title: "Agent 负责辅助，创作始终由人决定",
    description:
      "DCCMCP 不是「一键出模型」的按钮，而是一层本地、可审计的控制层：把繁琐的活儿从你桌上拿走——监控、检查、清理、回退——而所有的创作判断仍然属于你。帮你更快完成作品的自动化，和取代你的自动化，是两件事。",
    agentTitle: "交给 Agent 的部分",
    agentNote: "重复、可验证、可回退——并且刻意保持「无聊」。",
    humanTitle: "永远留在你手里的部分",
    humanNote: "判断、审美与作者身份——这些不是一个可以发布的功能。",
    footnote:
      "这不是我们编的口号，而是一线创作者的反馈：他们反对的从来不是工具，而是被工具取代。所以我们只做助手，不做作者。",
    items: [
      {
        side: "agent",
        icon: Repeat,
        title: "重复的批量劳动",
        body: "批量重命名、清理、材质指派、命名规范、导出前整理——几百个对象也不用一个个点。",
      },
      {
        side: "agent",
        icon: MagnifyingGlass,
        title: "检查与体检",
        body: "只读的模型体检与规范校验，在文件离开你机器之前，先告诉你到底哪里不对。",
      },
      {
        side: "agent",
        icon: ClockCounterClockwise,
        title: "监控与回退",
        body: "每次调用留痕，每次写入先建检查点。一次跑歪，一键退回。",
      },
      {
        side: "agent",
        icon: Gauge,
        title: "可复现的自动化",
        body: "无头批处理与确定性流水线，下周、下个月、下一个项目都能原样重跑。",
      },
      {
        side: "human",
        icon: Palette,
        title: "审美与造型",
        body: "比例、剪影、构图、色彩——让结果成为「你的作品」，而不是一个合理平均值的那些判断。",
      },
      {
        side: "human",
        icon: Brain,
        title: "意图与叙事",
        body: "做什么、为什么做、客户真正想要的是什么。Agent 可以执行需求，但它不会自己「想要」。",
      },
      {
        side: "human",
        icon: Hand,
        title: "最后一公里",
        body: "收尾的手感与只有艺术家能看见的细节——这也是「完成品」与「生成物」的分界线。",
      },
      {
        side: "human",
        icon: CheckCircle,
        title: "签字与交付",
        body: "任何触碰生产文件或客户交付物的改动，都要你点头。最终决定权永远在人手里。",
      },
    ],
  },
};

export function Stance({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const agentItems = t.items.filter((item) => item.side === "agent");
  const humanItems = t.items.filter((item) => item.side === "human");

  return (
    <Section id="stance" className="border-b border-line/60">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-5 rounded-2xl border border-line bg-panel/60 p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-lg border border-mint/30 bg-mint/10 text-mint"
            >
              <Robot className="h-[18px] w-[18px]" weight="duotone" />
            </span>
            <div className="flex flex-col">
              <h3 className="text-[15px] font-medium text-fg">{t.agentTitle}</h3>
              <p className="font-mono text-[11px] text-muted/80">{t.agentNote}</p>
            </div>
          </div>
          <StaggerGroup className="grid gap-px overflow-hidden rounded-xl border border-line bg-line/60 sm:grid-cols-2">
            {agentItems.map((item) => (
              <StaggerItem
                key={item.title}
                className="flex flex-col gap-3 bg-panel p-5 transition-colors duration-300 hover:bg-panel-raised"
              >
                <item.icon className="h-5 w-5 text-mint" weight="duotone" aria-hidden="true" />
                <h4 className="text-[14.5px] font-medium text-fg">{item.title}</h4>
                <p className="text-[13.5px] leading-relaxed text-muted">{item.body}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col gap-5 rounded-2xl border border-line bg-panel/60 p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel-raised text-fg"
            >
              <Hand className="h-[18px] w-[18px]" weight="duotone" />
            </span>
            <div className="flex flex-col">
              <h3 className="text-[15px] font-medium text-fg">{t.humanTitle}</h3>
              <p className="font-mono text-[11px] text-muted/80">{t.humanNote}</p>
            </div>
          </div>
          <StaggerGroup className="grid gap-px overflow-hidden rounded-xl border border-line bg-line/60 sm:grid-cols-2">
            {humanItems.map((item) => (
              <StaggerItem
                key={item.title}
                className="flex flex-col gap-3 bg-panel p-5 transition-colors duration-300 hover:bg-panel-raised"
              >
                <item.icon className="h-5 w-5 text-fg/80" weight="duotone" aria-hidden="true" />
                <h4 className="text-[14.5px] font-medium text-fg">{item.title}</h4>
                <p className="text-[13.5px] leading-relaxed text-muted">{item.body}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>

      <Reveal delay={0.12} className="mt-8">
        <p className="max-w-[74ch] border-l-2 border-mint/50 pl-4 text-[14.5px] leading-relaxed text-muted">
          {t.footnote}
        </p>
      </Reveal>
    </Section>
  );
}
