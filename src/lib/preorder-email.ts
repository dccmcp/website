import { escapeHtml } from "@/lib/enquiry-email";
import { preorderFeatures, type PreorderFields } from "@/lib/preorder";

export type PreorderEmailRecord = PreorderFields & {
  receivedAt: string;
};

const FONT =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";

const INK = "#0A0A0B";
const MINT = "#2DD4BF";
const MINT_SOFT = "#5EEAD4";
const BODY = "#111827";
const MUTED = "#6B7280";
const FAINT = "#9CA3AF";
const LINE = "#E6E8EB";

export function buildPreorderEmail(record: PreorderEmailRecord) {
  const { email, host, features, agent, os, price, useCase, source, receivedAt } = record;
  const subject = `[Preorder] ${host} — ${email}`;
  const featureLabels = features.map(
    (id) => preorderFeatures.find((feature) => feature.id === id)?.en ?? id,
  );
  const when = formatReceived(receivedAt);

  const text = [
    "DCCMCP — Visual Companion early-access reservation",
    `${"—".repeat(52)}`,
    "",
    `Email:             ${email}`,
    `Host software:     ${host}`,
    "Desired features:",
    ...(featureLabels.length ? featureLabels.map((label) => `  - ${label}`) : ["  (none selected)"]),
    `AI agent:          ${agent || "Not specified"}`,
    `Operating system:  ${os || "Not specified"}`,
    `Price willingness: ${price}`,
    `Use case:          ${useCase || "(not provided)"}`,
    `Source page:       ${source}`,
    `Received (UTC):    ${receivedAt} (${when})`,
    "",
    `${"—".repeat(52)}`,
    `Reply to this email to reach ${email}.`,
  ].join("\n");

  const featureChips = featureLabels.length
    ? featureLabels.map(chip).join(" ")
    : `<span style="color:${FAINT};">None selected</span>`;

  const detailRows = [
    row("Email", `<a href="mailto:${escapeHtml(email)}" style="color:#0F766E;text-decoration:none;">${escapeHtml(email)}</a>`),
    row("Application", `<strong style="color:${INK};">${escapeHtml(host)}</strong>`),
    row("Desired features", featureChips),
    row("AI agent", escapeHtml(agent || "Not specified")),
    row("Operating system", escapeHtml(os || "Not specified")),
    row("Price willingness", `<strong style="color:${INK};">${escapeHtml(price)}</strong>`),
    row("Use case", useCase ? nl2br(useCase) : `<span style="color:${FAINT};">Not provided</span>`),
    row(
      "Source page",
      `<a href="${escapeHtml(source)}" style="color:#0F766E;text-decoration:none;">${escapeHtml(source)}</a>`,
    ),
    row("Received", `${escapeHtml(when)}`, true),
  ].join("");

  const html = `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#F4F5F7;">
<div style="display:none;font-size:1px;color:#F4F5F7;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(host)} · ${escapeHtml(price)} · ${escapeHtml(when)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F5F7;">
  <tr>
    <td align="center" style="padding:28px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border:1px solid ${LINE};border-radius:14px;overflow:hidden;">
        <tr>
          <td style="background:${INK};padding:20px 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="font:600 17px/1.2 ${FONT};color:#FFFFFF;letter-spacing:0.2px;">DCCMCP</td>
                <td align="right" style="font:500 10px/1.2 ${MONO};color:${MINT_SOFT};letter-spacing:1.8px;text-transform:uppercase;">Early-access reservation</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="height:3px;background:${MINT};font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr>
          <td style="padding:28px 28px 4px;">
            <div style="font:600 22px/1.3 ${FONT};color:${INK};letter-spacing:-0.2px;">${escapeHtml(host)} early-access reservation</div>
            <div style="font:400 13.5px/1.5 ${FONT};color:${MUTED};padding-top:6px;">New preorder validation response from dccmcp.com</div>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 28px 4px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${detailRows}</table>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 0;">
            <a href="mailto:${escapeHtml(email)}" style="display:inline-block;background:${INK};color:#FFFFFF;font:600 14px/1 ${FONT};text-decoration:none;padding:13px 22px;border-radius:9px;">Reply to ${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 28px 28px;">
            <div style="border-top:1px solid ${LINE};padding-top:16px;font:400 12px/1.7 ${FONT};color:${FAINT};">
              Sent from <a href="${escapeHtml(source)}" style="color:#0F766E;text-decoration:none;">${escapeHtml(source)}</a>. No payment was collected; this is an early-access reservation.
            </div>
          </td>
        </tr>
      </table>
      <div style="font:400 11px/1.6 ${FONT};color:${FAINT};max-width:600px;padding-top:14px;">
        DCCMCP · Visual companion for DCC, CAD, GIS and imaging software
      </div>
    </td>
  </tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}

function row(label: string, value: string, faint = false) {
  return `<tr>
  <td width="150" valign="top" style="padding:9px 16px 9px 0;border-bottom:1px solid #F1F2F4;font:600 10px/1.6 ${MONO};color:${FAINT};letter-spacing:1.4px;text-transform:uppercase;">${label}</td>
  <td valign="top" style="padding:9px 0;border-bottom:1px solid #F1F2F4;font:400 ${faint ? "13px" : "14.5px"}/1.6 ${FONT};color:${faint ? MUTED : BODY};">${value}</td>
</tr>`;
}

function chip(value: string) {
  return `<span style="display:inline-block;background:#EEF7F6;border:1px solid #D6EDEA;color:#0F766E;font:500 12.5px/1.4 ${FONT};padding:6px 10px;border-radius:8px;margin:0 6px 6px 0;">${escapeHtml(value)}</span>`;
}

function nl2br(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

function formatReceived(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const stamp = date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    hour12: false,
  });
  return `${stamp} UTC`;
}
