import type { Locale } from "../i18n/config";
import type {
  ChecklistInput,
  CompanyLeadInput,
  ContactInput,
  DiagnosticOrigin,
  HubOrigin,
  SupplierLeadInput,
  Utm,
} from "./validate";

export type EmailContent = { subject: string; text: string; html: string };

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Para asuntos: colapsa saltos de línea, tabs y otros caracteres de control en un solo espacio. */
function oneLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/ {2,}/g, " ").trim();
}

export function checklistPdfPath(locale: Locale): string {
  return `/downloads/checklist-ia-${locale}.pdf`;
}

/** Etiquetas en español para los avisos internos (Pablo los lee siempre en español). */
const PAIN_LABEL_ES: Record<string, string> = {
  "stuck-project": "Un proyecto trabado",
  "system-holding-back": "Un sistema que nos frena",
  "process-not-scaling": "Un proceso que no escala",
  "cant-execute": "Algo que no logramos ejecutar",
  "not-sure": "Todavía no lo sabe",
};

const NEED_LABEL_ES: Record<string, string> = {
  ai: "Landing de IA para posventa",
  "ai-rescue": "Landing de rescate de IA",
};

const SECTOR_LABEL_ES: Record<string, string> = {
  "capital-goods": "Bienes de capital",
  metalworking: "Metalmecánica",
  logistics: "Operador logístico",
  engineering: "Ingeniería",
  construction: "Constructora",
  "specialized-services": "Servicios especializados",
  other: "Otro",
};

const CHANNEL_LABEL_ES: Record<string, string> = {
  whatsapp: "WhatsApp",
  email: "Email",
  call: "Llamada",
};

const SYSTEM_LABEL_ES: Record<string, string> = {
  erp: "ERP",
  fleet: "Flota y maquinaria",
  plant: "Planta",
  hr: "RR.HH.",
  logistics: "Logística",
  docs: "Documentación",
  unsure: "No sabe, quiere ayuda para definirlo",
};

type Row = [label: string, value: string];

function rowsToText(rows: Row[]): string {
  return rows.map(([label, value]) => `${label}: ${value}`).join("\n");
}

function rowsToHtml(rows: Row[]): string {
  const cells = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#5B6472;vertical-align:top"><strong>${escapeHtml(label)}</strong></td>` +
        `<td style="padding:6px 0;color:#16233A;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px">${cells}</table>`;
}

export function contactNotification(
  input: ContactInput,
  ctx: { locale: Locale; date: Date },
): EmailContent {
  const pain = PAIN_LABEL_ES[input.pain] ?? input.pain;
  const rows: Row[] = [
    ["Nombre", input.name],
    ["Email", input.email],
    ["Empresa", input.company || "(sin empresa)"],
    ["Dónde duele", pain],
    ["Desafío", input.message],
  ];
  if (input.need) rows.push(["Origen", NEED_LABEL_ES[input.need] ?? input.need]);
  rows.push(["Idioma", ctx.locale], ["Fecha", ctx.date.toISOString()]);
  return {
    subject: `Nuevo desafío: ${oneLine(input.name)} (${pain})`,
    text: rowsToText(rows),
    html: rowsToHtml(rows),
  };
}

export type HubLead =
  | { origin: DiagnosticOrigin; input: SupplierLeadInput }
  | { origin: "rigi-empresas"; input: CompanyLeadInput };

const ORIGIN_LABEL_ES: Record<HubOrigin, string> = {
  "rigi-proveedores": "RIGI proveedores (diagnóstico 4.0)",
  "rigi-empresas": "RIGI empresas (hub / prueba de valor)",
  "transformacion-digital": "Transformación digital industrial (diagnóstico de planta)",
};

/** Cómo arranca el asunto del aviso según la landing de origen. */
const SUBJECT_PREFIX: Record<HubOrigin, string> = {
  "rigi-proveedores": "Nuevo lead RIGI proveedores",
  "rigi-empresas": "Nuevo lead RIGI empresas",
  "transformacion-digital": "Nuevo lead transformación digital",
};

export function hubLeadNotification(
  lead: HubLead,
  ctx: { locale: Locale; date: Date; utm: Utm },
): EmailContent {
  const { input } = lead;
  const rows: Row[] = [
    ["Origen", ORIGIN_LABEL_ES[lead.origin]],
    ["Nombre", input.name],
    ["Empresa", input.company],
    ["Cargo", input.role],
    ["Email", input.email],
  ];
  if (lead.origin !== "rigi-empresas") {
    rows.push(
      ["Teléfono", lead.input.phone],
      ["Rubro", SECTOR_LABEL_ES[lead.input.sector] ?? lead.input.sector],
      ["Prefiere contacto por", CHANNEL_LABEL_ES[lead.input.channel] ?? lead.input.channel],
    );
  } else {
    rows.push(
      ["Sistemas", lead.input.systems.map((v) => SYSTEM_LABEL_ES[v] ?? v).join(", ")],
      ["Quiere resolver", lead.input.goal],
    );
  }
  rows.push(
    ["Aceptó privacidad", input.privacy ? "Sí" : "No"],
    ["utm_source", ctx.utm.utm_source ?? "-"],
    ["utm_medium", ctx.utm.utm_medium ?? "-"],
    ["utm_campaign", ctx.utm.utm_campaign ?? "-"],
    ["Idioma", ctx.locale],
    ["Fecha", ctx.date.toISOString()],
  );
  return {
    subject: `${SUBJECT_PREFIX[lead.origin]}: ${oneLine(input.company)} (${oneLine(input.name)})`,
    text: rowsToText(rows),
    html: rowsToHtml(rows),
  };
}

export function checklistNotification(
  input: ChecklistInput,
  ctx: { locale: Locale; date: Date },
): EmailContent {
  const rows: Row[] = [
    ["Email", input.email],
    ["Empresa", input.company],
    ["Idioma", ctx.locale],
    ["Fecha", ctx.date.toISOString()],
  ];
  return {
    subject: `Nuevo lead checklist: ${oneLine(input.company)}`,
    text: rowsToText(rows),
    html: rowsToHtml(rows),
  };
}

const DELIVERY_COPY: Record<
  Locale,
  { subject: string; greeting: string; body: string; cta: string; closing: string; signature: string }
> = {
  es: {
    subject: "Tu checklist: ¿tu operación está lista para IA?",
    greeting: "Hola,",
    body: "Acá tenés el checklist con doce preguntas para revisar antes de invertir en IA:",
    cta: "Descargar el checklist (PDF)",
    closing: "Si querés charlarlo, respondé este mail y coordinamos veinte minutos sin costo.",
    signature: "Pablo Ascencao · Nexura Labs",
  },
  en: {
    subject: "Your checklist: Is your operation ready for AI?",
    greeting: "Hi,",
    body: "Here's the checklist with twelve questions to go through before investing in AI:",
    cta: "Download the checklist (PDF)",
    closing: "If you'd like to talk it through, reply to this email and we'll set up twenty free minutes.",
    signature: "Pablo Ascencao · Nexura Labs",
  },
};

export function checklistDelivery(ctx: { locale: Locale; pdfUrl: string }): EmailContent {
  const copy = DELIVERY_COPY[ctx.locale];
  const text = [copy.greeting, "", copy.body, ctx.pdfUrl, "", copy.closing, "", copy.signature].join("\n");
  const p = (content: string) =>
    `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#16233A">${content}</p>`;
  const html =
    p(escapeHtml(copy.greeting)) +
    p(escapeHtml(copy.body)) +
    p(
      `<a href="${escapeHtml(ctx.pdfUrl)}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#16233A;color:#FFFFFF;text-decoration:none;font-weight:bold">${escapeHtml(copy.cta)}</a>`,
    ) +
    p(escapeHtml(copy.closing)) +
    p(escapeHtml(copy.signature));
  return { subject: copy.subject, text, html };
}
