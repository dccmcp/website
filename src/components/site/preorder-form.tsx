"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle, WarningCircle, PaperPlaneTilt, CircleNotch } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { loadTurnstile } from "@/lib/turnstile-client";
import {
  PREORDER_EMAIL,
  preorderAgents,
  preorderFeatures,
  preorderLimits,
  preorderOperatingSystems,
  preorderPrices,
  type PreorderLocale,
} from "@/lib/preorder";
import { cn } from "@/lib/utils";

const copy = {
  en: {
    email: "Email",
    emailPlaceholder: "you@example.com",
    host: "Application",
    featuresLegend: "Which visual features do you want?",
    agentLabel: "Which AI agent do you use?",
    agentPlaceholder: "Select an agent",
    osLabel: "Operating system",
    osPlaceholder: "Select an OS",
    priceLegend: "What would you pay for the visual companion?",
    priceRequired: "Required",
    useCaseLabel: "Optional: what do you want to use it for?",
    useCasePlaceholder: "One line is enough — e.g. batch export, clean up subtools, rename files.",
    submit: "Reserve my early-bird spot",
    sending: "Reserving…",
    honest:
      "No charge today. Early-bird price $59 one-time (regular $79) when it ships — we email you before any charge. The visual companion is in development; reserving tells us which software and features to build first.",
    success:
      "You're on the early-access list. We'll email you before anything is charged — no payment was taken today.",
    captchaRequired: "Verification is still running — give it a second and submit again.",
    captchaFailed:
      "We could not verify that you are human. Reload the page and try again, or email support@dccmcp.com.",
    captchaUnavailable:
      "The verification widget could not load. Email support@dccmcp.com and we will pick it up from there.",
    genericError:
      "We could not send your reservation just now. Email support@dccmcp.com and we will pick it up from there.",
    networkError:
      "We could not reach the server. Email support@dccmcp.com and we will continue over email.",
    fixFields: "Please fix the highlighted fields and try again.",
    mailto: "Email us instead",
    fieldErrors: {
      email: "Please enter a valid email address.",
      host: "Please select a supported application.",
      price: "Please choose your price willingness.",
      useCase: "Please keep this under 500 characters.",
    } as Record<string, string>,
    clientErrors: {
      email: "Please enter a valid email address.",
      price: "Please choose your price willingness.",
      host: "Please select a supported application.",
    },
  },
  zh: {
    email: "邮箱",
    emailPlaceholder: "you@example.com",
    host: "软件",
    featuresLegend: "你希望有哪些可视化功能？",
    agentLabel: "你用哪个 AI agent？",
    agentPlaceholder: "请选择",
    osLabel: "操作系统",
    osPlaceholder: "请选择",
    priceLegend: "你愿意为图形化伴随应用付多少钱？",
    priceRequired: "必填",
    useCaseLabel: "可选：你想用它做什么？",
    useCasePlaceholder: "一句话就够——比如批量导出、整理子工具、批量改名。",
    submit: "预订早鸟名额",
    sending: "提交中…",
    honest:
      "今天不收费。发布后早鸟价 $59 一次性买断（原价 $79）——任何收费前我们都会先发邮件通知你。图形化伴随应用仍在开发中，预订会告诉我们优先开发哪些软件和功能。",
    success: "已加入早鸟名单。任何收费前我们都会先邮件通知你——今天没有收取任何费用。",
    captchaRequired: "人机验证还在进行中——稍等一秒再提交一次。",
    captchaFailed:
      "人机验证没通过。请刷新页面重试，或直接写信到 support@dccmcp.com。",
    captchaUnavailable: "验证组件没能加载。请写信到 support@dccmcp.com，我们会接着处理。",
    genericError: "这次没能发送你的预订。请写信到 support@dccmcp.com，我们会接着处理。",
    networkError: "无法连上服务器。请写信到 support@dccmcp.com，我们继续用邮件沟通。",
    fixFields: "请修正标出的字段后再试一次。",
    mailto: "改发邮件",
    fieldErrors: {
      email: "请填写有效的邮箱地址。",
      host: "请选择受支持的软件。",
      price: "请选择你的价格意愿。",
      useCase: "请控制在 500 字以内。",
    } as Record<string, string>,
    clientErrors: {
      email: "请填写有效的邮箱地址。",
      price: "请选择你的价格意愿。",
      host: "请选择受支持的软件。",
    },
  },
} as const;

type Status = "idle" | "submitting" | "success" | "error";

export function PreorderForm({
  locale = "en",
  defaultHost,
  hosts,
}: {
  locale?: PreorderLocale;
  defaultHost: string;
  hosts: string[];
}) {
  const t = copy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [captchaBroken, setCaptchaBroken] = useState(false);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const siteKey: string | undefined = undefined; // Turnstile widget failed to load for real visitors; preorder relies on honeypot + server validation instead.

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !widgetRef.current) return;
        widgetIdRef.current = turnstile.render(widgetRef.current, {
          sitekey: siteKey,
          theme: "dark",
          appearance: "interaction-only",
          size: "flexible",
          callback: () => setCaptchaBroken(false),
          "error-callback": () => setCaptchaBroken(true),
          "expired-callback": () => setCaptchaBroken(true),
        });
      })
      .catch(() => {
        if (!cancelled) setCaptchaBroken(true);
      });

    return () => {
      cancelled = true;
      const widgetId = widgetIdRef.current;
      widgetIdRef.current = null;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "success") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const host = String(data.get("host") ?? "");
    const price = String(data.get("price") ?? "");
    const useCase = String(data.get("useCase") ?? "").trim();

    const nextErrors: Record<string, string> = {};
    if (!PREORDER_EMAIL.test(email)) nextErrors.email = t.clientErrors.email;
    if (!price) nextErrors.price = t.clientErrors.price;
    if (!host) nextErrors.host = t.clientErrors.host;
    if (useCase.length > preorderLimits.useCaseMax) {
      nextErrors.useCase = t.fieldErrors.useCase;
    }

    if (Object.keys(nextErrors).length) {
      setFieldErrors(nextErrors);
      setStatus("error");
      setMessage(t.fixFields);
      return;
    }

    setStatus("submitting");
    setMessage("");
    setFieldErrors({});

    const turnstileToken = siteKey
      ? window.turnstile?.getResponse(widgetIdRef.current ?? undefined)
      : undefined;

    if (siteKey && !turnstileToken) {
      setStatus("error");
      setMessage(captchaBroken ? t.captchaUnavailable : t.captchaRequired);
      return;
    }

    try {
      const response = await fetch("/api/preorder", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          host,
          features: data.getAll("features"),
          agent: data.get("agent"),
          os: data.get("os"),
          price,
          useCase,
          source: window.location.href,
          honey: data.get("honey"),
          turnstileToken,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
        message?: string;
        detail?: string;
        fields?: Record<string, string>;
      };

      // Whatever happened, the token has been spent.
      if (siteKey) window.turnstile?.reset(widgetIdRef.current ?? undefined);

      if (!response.ok || payload.ok !== true || payload.delivered !== true) {
        setStatus("error");
        if (payload.error === "captcha-failed") {
          setMessage(captchaBroken ? t.captchaUnavailable : t.captchaFailed);
          return;
        }
        const fields = payload.fields ?? {};
        setFieldErrors(
          Object.fromEntries(
            Object.entries(fields).map(([key, value]) => [key, t.fieldErrors[key] ?? value]),
          ),
        );
        setMessage(payload.message ?? t.genericError);
        return;
      }

      setStatus("success");
      setMessage(t.success);
    } catch {
      setStatus("error");
      setMessage(t.networkError);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-[12.5px] font-medium text-fg">
            {t.email}
            <span className="text-mint"> *</span>
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            aria-invalid={Boolean(fieldErrors.email)}
            className={cn(
              "h-11 rounded-lg border bg-panel px-3.5 text-[14px] text-fg transition-colors outline-none placeholder:text-muted/80 focus:border-mint/60",
              fieldErrors.email ? "border-rose-400/60" : "border-line",
            )}
          />
          {fieldErrors.email ? (
            <span className="text-[12px] text-rose-300">{fieldErrors.email}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[12.5px] font-medium text-fg">{t.host}</span>
          <select
            name="host"
            defaultValue={defaultHost}
            className="h-11 rounded-lg border border-line bg-panel px-3 text-[14px] text-fg transition-colors outline-none focus:border-mint/60"
          >
            {hosts.map((host) => (
              <option key={host} value={host} className="bg-panel text-fg">
                {host}
              </option>
            ))}
          </select>
          {fieldErrors.host ? (
            <span className="text-[12px] text-rose-300">{fieldErrors.host}</span>
          ) : null}
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-[12.5px] font-medium text-fg">{t.featuresLegend}</legend>
        <div className="flex flex-col gap-2">
          {preorderFeatures.map((feature) => (
            <label
              key={feature.id}
              className="group flex cursor-pointer items-start gap-2.5 rounded-lg border border-line bg-panel px-3 py-2.5 text-[13px] leading-snug text-muted transition-colors has-checked:border-mint/50 has-checked:bg-mint/10 has-checked:text-mint-bright"
            >
              <input
                type="checkbox"
                name="features"
                value={feature.id}
                className="checkbox-mint mt-0.5 h-4 w-4 shrink-0 appearance-none rounded-[4px] border border-line bg-ink transition-colors checked:border-mint checked:bg-mint"
              />
              <span>{feature[locale]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-[12.5px] font-medium text-fg">{t.agentLabel}</span>
          <select
            name="agent"
            defaultValue=""
            className="h-11 rounded-lg border border-line bg-panel px-3 text-[14px] text-fg transition-colors outline-none focus:border-mint/60"
          >
            <option value="" className="bg-panel text-muted">
              {t.agentPlaceholder}
            </option>
            {preorderAgents.map((agent) => (
              <option key={agent.value} value={agent.value} className="bg-panel text-fg">
                {agent[locale]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[12.5px] font-medium text-fg">{t.osLabel}</span>
          <select
            name="os"
            defaultValue=""
            className="h-11 rounded-lg border border-line bg-panel px-3 text-[14px] text-fg transition-colors outline-none focus:border-mint/60"
          >
            <option value="" className="bg-panel text-muted">
              {t.osPlaceholder}
            </option>
            {preorderOperatingSystems.map((system) => (
              <option key={system.value} value={system.value} className="bg-panel text-fg">
                {system.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-fg">
          {t.priceLegend}
          <span className="text-[11px] font-normal text-mint">{t.priceRequired}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {preorderPrices.map((option) => (
            <label
              key={option.value}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 text-[13px] text-muted transition-colors has-checked:border-mint/50 has-checked:bg-mint/10 has-checked:text-mint-bright"
            >
              <input
                type="radio"
                name="price"
                value={option.value}
                className="h-4 w-4 shrink-0 accent-mint"
              />
              {option[locale]}
            </label>
          ))}
        </div>
        {fieldErrors.price ? (
          <span className="text-[12px] text-rose-300">{fieldErrors.price}</span>
        ) : null}
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="text-[12.5px] font-medium text-fg">{t.useCaseLabel}</span>
        <textarea
          name="useCase"
          rows={3}
          maxLength={preorderLimits.useCaseMax}
          placeholder={t.useCasePlaceholder}
          className={cn(
            "resize-y rounded-lg border bg-panel px-3.5 py-3 text-[14px] leading-relaxed text-fg transition-colors outline-none placeholder:text-muted/80 focus:border-mint/60",
            fieldErrors.useCase ? "border-rose-400/60" : "border-line",
          )}
        />
        {fieldErrors.useCase ? (
          <span className="text-[12px] text-rose-300">{fieldErrors.useCase}</span>
        ) : null}
      </label>

      {siteKey ? (
        <div className="flex flex-col gap-2">
          <div ref={widgetRef} data-turnstile-widget="" />
          {captchaBroken ? (
            <span className="text-[12px] text-amber-200">{t.captchaUnavailable}</span>
          ) : null}
        </div>
      ) : null}

      {/* Honeypot — hidden from users, irresistible to bots. */}
      <input
        type="text"
        name="honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />

      <div className="flex flex-col gap-3">
        <Button type="submit" size="lg" disabled={status === "submitting" || status === "success"}>
          {status === "submitting" ? (
            <>
              <CircleNotch className="h-4 w-4 animate-spin" weight="bold" />
              {t.sending}
            </>
          ) : (
            <>
              <PaperPlaneTilt className="h-4 w-4" weight="bold" />
              {t.submit}
            </>
          )}
        </Button>
        <p className="text-[12px] leading-relaxed text-muted">{t.honest}</p>
      </div>

      <div aria-live="polite">
        {status === "success" ? (
          <p className="flex items-start gap-2.5 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-[13px] text-success">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" weight="fill" />
            {message}
          </p>
        ) : null}
        {status === "error" ? (
          <div className="flex flex-col gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-[13px] text-amber-100">
            <p className="flex items-start gap-2.5">
              <WarningCircle className="mt-0.5 h-4 w-4 shrink-0" weight="fill" />
              <span>{message}</span>
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("DCCMCP Visual Companion early access")}`}
              className="text-[12.5px] text-mint underline underline-offset-4 hover:text-mint-bright"
            >
              {t.mailto}: {site.email}
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}
