import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checklistDelivery,
  checklistNotification,
  checklistPdfPath,
  contactNotification,
  escapeHtml,
  hubLeadNotification,
} from "./emails.ts";

const date = new Date("2026-10-06T15:00:00.000Z");

test("escapeHtml escapa los 5 caracteres especiales", () => {
  assert.equal(escapeHtml(`<a href="x">Tom & 'Jerry'</a>`), "&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;");
});

test("checklistPdfPath devuelve el PDF del idioma", () => {
  assert.equal(checklistPdfPath("es"), "/downloads/checklist-ia-es.pdf");
  assert.equal(checklistPdfPath("en"), "/downloads/checklist-ia-en.pdf");
});

const contact = {
  name: "Ana",
  email: "ana@empresa.com",
  company: "Acme",
  pain: "stuck-project",
  message: "El proyecto está trabado hace meses.",
  need: "",
};

test("contactNotification arma asunto y cuerpo en español", () => {
  const email = contactNotification(contact, { locale: "en", date });
  assert.equal(email.subject, "Nuevo desafío: Ana (Un proyecto trabado)");
  for (const part of ["Ana", "ana@empresa.com", "Acme", "Un proyecto trabado", "El proyecto está trabado", "en", "2026-10-06T15:00:00.000Z"]) {
    assert.ok(email.text.includes(part), part);
  }
  assert.ok(!email.text.includes("Origen"));
});

test("contactNotification indica empresa vacía, la landing de origen y escapa HTML", () => {
  const fromLanding = contactNotification({ ...contact, company: "", need: "ai-rescue" }, { locale: "es", date });
  assert.ok(fromLanding.text.includes("(sin empresa)"));
  assert.ok(fromLanding.text.includes("Origen: Landing de rescate de IA"));
  const xss = contactNotification({ ...contact, name: "<script>", message: "<b>hi</b>" }, { locale: "es", date });
  assert.ok(!xss.html.includes("<script>"));
  assert.ok(xss.html.includes("&lt;script&gt;"));
  assert.ok(xss.html.includes("&lt;b&gt;hi&lt;/b&gt;"));
});

test("checklistNotification arma el aviso de lead", () => {
  const email = checklistNotification({ email: "ana@empresa.com", company: "Acme" }, { locale: "es", date });
  assert.equal(email.subject, "Nuevo lead checklist: Acme");
  assert.ok(email.text.includes("ana@empresa.com"));
  assert.ok(email.text.includes("Acme"));
});

test("checklistDelivery usa el idioma y el link al PDF", () => {
  const pdfUrl = "https://www.nexuralabs.agency/downloads/checklist-ia-en.pdf";
  const en = checklistDelivery({ locale: "en", pdfUrl });
  assert.equal(en.subject, "Your checklist: Is your operation ready for AI?");
  assert.ok(en.text.includes(pdfUrl));
  assert.ok(en.html.includes(`href="${pdfUrl}"`));
  const es = checklistDelivery({ locale: "es", pdfUrl: "https://x.test/a.pdf?a=1&b=2" });
  assert.equal(es.subject, "Tu checklist: ¿tu operación está lista para IA?");
  assert.ok(es.html.includes('href="https://x.test/a.pdf?a=1&amp;b=2"'));
});

test("los asuntos no llevan saltos de línea ni caracteres de control", () => {
  const injected = contactNotification({ ...contact, name: "Ana\r\nBcc: x@y.com\tPérez" }, { locale: "es", date });
  assert.equal(injected.subject, "Nuevo desafío: Ana Bcc: x@y.com Pérez (Un proyecto trabado)");
  const lead = checklistNotification({ email: "ana@empresa.com", company: "Acme\nCorp" }, { locale: "es", date });
  assert.equal(lead.subject, "Nuevo lead checklist: Acme Corp");
});

const rigiInput = {
  name: "Ana",
  company: "Metalúrgica Sur",
  role: "Gerenta",
  email: "ana@sur.com",
  privacy: true,
};

test("hubLeadNotification (proveedores) incluye origen, rubro, canal y UTM", () => {
  const email = hubLeadNotification(
    { origin: "rigi-proveedores", input: { ...rigiInput, phone: "3415551234", sector: "metalworking", channel: "whatsapp" } },
    { locale: "es", date, utm: { utm_source: "linkedin", utm_campaign: "rigi" } },
  );
  assert.equal(email.subject, "Nuevo lead RIGI proveedores: Metalúrgica Sur (Ana)");
  for (const part of ["RIGI proveedores", "Metalmecánica", "WhatsApp", "3415551234", "utm_source: linkedin", "utm_medium: -", "utm_campaign: rigi"]) {
    assert.ok(email.text.includes(part), part);
  }
});

test("hubLeadNotification (empresas) lista sistemas y el texto, y escapa HTML", () => {
  const email = hubLeadNotification(
    { origin: "rigi-empresas", input: { ...rigiInput, systems: ["erp", "fleet"], goal: "<b>ver</b> todo" } },
    { locale: "en", date, utm: {} },
  );
  assert.equal(email.subject, "Nuevo lead RIGI empresas: Metalúrgica Sur (Ana)");
  assert.ok(email.text.includes("Sistemas: ERP, Flota y maquinaria"));
  assert.ok(email.html.includes("&lt;b&gt;ver&lt;/b&gt; todo"));
});

test("hubLeadNotification (transformación digital) usa los campos de diagnóstico y su propio asunto", () => {
  const email = hubLeadNotification(
    {
      origin: "transformacion-digital",
      input: { ...rigiInput, phone: "3415551234", sector: "metalworking", channel: "call" },
    },
    { locale: "es", date, utm: { utm_source: "meta", utm_campaign: "transformacion-digital" } },
  );
  assert.equal(email.subject, "Nuevo lead transformación digital: Metalúrgica Sur (Ana)");
  for (const part of ["Transformación digital industrial", "Metalmecánica", "Llamada", "utm_source: meta"]) {
    assert.ok(email.text.includes(part), part);
  }
});
