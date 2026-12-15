import { integrations } from "@/lib/integrations";

/** Derived so a plan comparison can never drift from the actual integration list. */
const integrationCount = integrations.length;

export type Plan = {
  id: string;
  name: string;
  price: string;
  cadence?: string;
  blurb: string;
  bestFor: string;
  featured?: boolean;
  cta: { label: string; href: string };
  includes: string[];
};

export const plans: Plan[] = [
  {
    id: "community",
    name: "Community",
    price: "$0",
    cadence: "at launch",
    blurb: "Free MCP servers for developers who are comfortable with a terminal. Not published yet.",
    bestFor: "Developers and open-source users",
    cta: { label: "See integrations", href: "/integrations" },
    includes: [
      `All ${integrationCount} public integrations — no feature gating`,
      "Read-only-by-default safety policy",
      "Undo for the last run",
      "Local stdio transport",
      "Not published yet — free at launch",
    ],
  },
  {
    id: "companion",
    name: "Visual Companion",
    price: "$59",
    cadence: "one-time early bird · regular $79",
    blurb: "The visual app that connects your AI agent to ZBrush, Blender, Maya and more — no GitHub, no terminal, no JSON config.",
    bestFor: "Artists and non-programmers",
    featured: true,
    cta: { label: "Reserve early-bird spot", href: "/mcp-for-zbrush#reserve" },
    includes: [
      "One-click install & connect — no terminal",
      "Pick your AI agent visually — Claude / Cursor / Codex…",
      "Approve each agent action before it runs",
      "History, checkpoints & undo",
      "One-click recipes — batch export, rename, decimate, render",
      "Plain-language status — no logs or JSON",
      "One-time purchase — not a subscription",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    blurb: "For pipelines that cannot be interrupted: SSO, self-hosting, compliance reviews and custom integrations.",
    bestFor: "Studios, AEC firms and manufacturers with IT requirements",
    cta: { label: "Contact sales", href: "/enterprise#contact" },
    includes: [
      "Everything in Visual Companion",
      "SSO/SAML, SCIM and role-based access control",
      "Self-hosted or air-gapped deployment",
      "Unlimited audit retention with SIEM export",
      "Custom integration development",
      "Signed builds and SBOM delivery",
      "Named solutions engineer and 99.9% support SLA",
    ],
  },
];

export type CompareRow = {
  group: string;
  rows: { feature: string; community: string | boolean; studio: string | boolean; enterprise: string | boolean }[];
};

export const compare: CompareRow[] = [
  {
    group: "Integrations",
    rows: [
      { feature: "Public integrations", community: String(integrationCount), studio: String(integrationCount), enterprise: `${integrationCount} + custom` },
      { feature: "Custom tool registration", community: false, studio: true, enterprise: true },
      { feature: "Private/bespoke software bridges", community: false, studio: false, enterprise: true },
      { feature: "Legacy host versions", community: false, studio: false, enterprise: true },
    ],
  },
  {
    group: "Control & safety",
    rows: [
      { feature: "Safety policy profiles", community: "1 local", studio: "Shared team", enterprise: "Shared + enforced" },
      { feature: "Approval gates for write tools", community: "Basic", studio: true, enterprise: "Custom rules" },
      { feature: "Undo the last run", community: true, studio: true, enterprise: true },
      { feature: "Version history and rollback", community: false, studio: true, enterprise: true },
      { feature: "Read-only default", community: true, studio: true, enterprise: true },
    ],
  },
  {
    group: "Governance",
    rows: [
      { feature: "Audit log retention", community: "7 days local", studio: "90 days", enterprise: "Unlimited" },
      { feature: "SIEM / webhook export", community: false, studio: "Webhook", enterprise: "SIEM + webhook" },
      { feature: "SSO / SAML / SCIM", community: false, studio: false, enterprise: true },
      { feature: "Self-hosted or air-gapped", community: false, studio: false, enterprise: true },
      { feature: "Signed builds and SBOM", community: false, studio: false, enterprise: true },
    ],
  },
  {
    group: "Operations",
    rows: [
      { feature: "Transport", community: "stdio", studio: "stdio + HTTP", enterprise: "stdio + HTTP + mTLS" },
      { feature: "Multi-instance control", community: false, studio: "Up to 5", enterprise: "Unlimited" },
      { feature: "Headless / batch workers", community: "Manual", studio: true, enterprise: "Orchestrated" },
      { feature: "Support", community: "Community", studio: "2 business days", enterprise: "Named SE + SLA" },
    ],
  },
];

export const pricingFaq = [
  {
    q: "What does reserving cost today?",
    a: "Nothing. Reserving is free and does not charge you. When the Visual Companion ships, the early-bird price is $59 one-time (regular $79), and we email you before any charge.",
  },
  {
    q: "Is the Visual Companion a subscription?",
    a: "No. The Visual Companion is a one-time purchase: $59 early bird or $79 regular. There is no recurring subscription.",
  },
  {
    q: "Does my data leave my machine?",
    a: "Not on Community or the Visual Companion. Those run entirely on your hardware. Enterprise self-hosting keeps all traffic inside your network, including audit logs.",
  },
  {
    q: "Can I buy an integration for software you do not list yet?",
    a: "Yes. Enterprise customers can commission private bridges. We have shipped integrations for in-house asset systems, render managers and proprietary CAD tools.",
  },
  {
    q: "What happens when the Visual Companion ships?",
    a: "Everyone who reserved early access hears first by email. We will confirm the price and ask before charging anything. There is no shipping date yet — the app is still in development.",
  },
  {
    q: "Do you offer academic or startup pricing?",
    a: "Yes. Verified academic labs and early-stage studios can ask about discounts before the Visual Companion ships.",
  },
];
