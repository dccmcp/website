export type PreorderLocale = "en" | "zh";

export const preorderFeatures = [
  {
    id: "install",
    en: "One-click install & connect — no terminal",
    zh: "一步安装连接，不用终端",
  },
  {
    id: "agent-picker",
    en: "Pick my AI agent visually — Claude / Cursor / Codex…",
    zh: "图形化选择我的 AI agent",
  },
  {
    id: "approve-actions",
    en: "Approve each agent action before it runs",
    zh: "agent 每步操作先经我批准",
  },
  {
    id: "history-undo",
    en: "History, checkpoints & undo",
    zh: "操作历史、检查点与撤销",
  },
  {
    id: "recipes",
    en: "One-click recipes — batch export, rename, decimate, render",
    zh: "一步配方：批量导出/改名/减面/渲染",
  },
  {
    id: "plain-status",
    en: "Plain-language status — no logs or JSON",
    zh: "人话状态，不看日志和 JSON",
  },
  {
    id: "team-policies",
    en: "Team policies & audit log",
    zh: "团队权限与审计日志",
  },
] as const;

export type PreorderFeatureId = (typeof preorderFeatures)[number]["id"];

export const preorderAgents = [
  { value: "Claude", en: "Claude", zh: "Claude" },
  { value: "Cursor", en: "Cursor", zh: "Cursor" },
  { value: "Codex", en: "Codex", zh: "Codex" },
  { value: "ChatGPT", en: "ChatGPT", zh: "ChatGPT" },
  { value: "Not used yet", en: "Haven't used one yet", zh: "还没用过" },
  { value: "Other", en: "Other", zh: "其他" },
] as const;

export const preorderOperatingSystems = [
  { value: "Windows", label: "Windows" },
  { value: "macOS", label: "macOS" },
] as const;

export const preorderPrices = [
  { value: "$39", en: "$39", zh: "$39" },
  { value: "$59", en: "$59", zh: "$59" },
  { value: "$79", en: "$79", zh: "$79" },
  { value: "$99+", en: "$99+", zh: "$99+" },
  { value: "Only free", en: "Only free", zh: "只用免费的" },
] as const;

export const preorderLimits = {
  useCaseMax: 500,
  sourceMax: 500,
} as const;

export type PreorderRequest = {
  email?: unknown;
  host?: unknown;
  features?: unknown;
  agent?: unknown;
  os?: unknown;
  price?: unknown;
  useCase?: unknown;
  source?: unknown;
  honey?: unknown;
  turnstileToken?: unknown;
};

export type PreorderFields = {
  email: string;
  host: string;
  features: PreorderFeatureId[];
  agent: string;
  os: string;
  price: string;
  useCase: string;
  source: string;
};

export const PREORDER_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validatePreorder(
  body: PreorderRequest,
  allowedHosts: string[],
): { errors: Record<string, string>; value: PreorderFields } {
  const errors: Record<string, string> = {};

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const host = typeof body.host === "string" ? body.host.trim() : "";
  const agent = typeof body.agent === "string" ? body.agent.trim() : "";
  const os = typeof body.os === "string" ? body.os.trim() : "";
  const price = typeof body.price === "string" ? body.price.trim() : "";
  const useCase = typeof body.useCase === "string" ? body.useCase.trim() : "";
  const source = typeof body.source === "string" ? body.source.trim() : "";

  if (!email) errors.email = "Please enter your email address.";
  else if (!PREORDER_EMAIL.test(email)) errors.email = "Please enter a valid email address.";

  if (!host || !allowedHosts.includes(host)) {
    errors.host = "Please select a supported application.";
  }

  if (!price || !preorderPrices.some((option) => option.value === price)) {
    errors.price = "Please choose your price willingness.";
  }

  const featureIds: PreorderFeatureId[] = [];
  if (body.features !== undefined) {
    if (!Array.isArray(body.features)) {
      errors.features = "Please choose valid features.";
    } else {
      for (const item of body.features) {
        const match = preorderFeatures.find((feature) => feature.id === item);
        if (!match) {
          errors.features = "Please choose valid features.";
          break;
        }
        if (!featureIds.includes(match.id)) featureIds.push(match.id);
      }
    }
  }

  if (agent && !preorderAgents.some((option) => option.value === agent)) {
    errors.agent = "Please choose a valid AI agent.";
  }

  if (os && !preorderOperatingSystems.some((option) => option.value === os)) {
    errors.os = "Please choose a valid operating system.";
  }

  if (useCase.length > preorderLimits.useCaseMax) {
    errors.useCase = `Please keep this under ${preorderLimits.useCaseMax} characters.`;
  }

  if (source.length > preorderLimits.sourceMax) {
    errors.source = "Invalid source page.";
  }

  return {
    errors,
    value: {
      email,
      host,
      features: featureIds,
      agent,
      os,
      price,
      useCase,
      source,
    },
  };
}
