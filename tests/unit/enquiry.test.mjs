import test from "node:test";
import assert from "node:assert/strict";
import {
  MESSAGE_MAX,
  NAME_MAX,
  buildEmailBody,
  buildEmailSubject,
  buildWhatsAppText,
  emptyEnquiry,
  mailtoEnquiryUrl,
  normaliseMobile,
  productOptions,
  showsProduct,
  validateEnquiry,
  whatsappEnquiryUrl,
} from "../../src/lib/enquiry.ts";
import { te } from "../../src/i18n/te.ts";

const valid = { ...emptyEnquiry, name: "Ravi Kumar", mobile: "98765 43210" };
const tel = (s) => te[s] ?? s;

test("mobile numbers: accepted spellings", () => {
  for (const raw of ["9876543210", "98765 43210", "098765-43210", "+91 98765 43210", "919876543210", "  +91-98765-43210 "]) {
    assert.deepEqual(normaliseMobile(raw), { ok: true, display: "+91 98765 43210" }, raw);
  }
  assert.deepEqual(normaliseMobile("+44 20 7946 0958"), { ok: true, display: "+442079460958" });
});

test("mobile numbers: rejected", () => {
  for (const raw of ["", "   ", "12345", "5876543210", "98765432", "98765432100", "+91 12345 67890", "abcdefghij", "+1", "+91 98765 4321"]) {
    assert.equal(normaliseMobile(raw).ok, false, JSON.stringify(raw));
  }
});

test("validation: name and mobile are required, everything else optional", () => {
  assert.deepEqual(validateEnquiry(valid), {});
  assert.ok(validateEnquiry({ ...valid, name: "" }).name);
  assert.ok(validateEnquiry({ ...valid, name: " A " }).name);
  assert.ok(validateEnquiry({ ...valid, name: "x".repeat(NAME_MAX + 1) }).name);
  assert.ok(validateEnquiry({ ...valid, mobile: "" }).mobile);
  assert.ok(validateEnquiry({ ...valid, mobile: "12345" }).mobile);
});

test("validation: email is optional but must look right when given", () => {
  assert.deepEqual(validateEnquiry({ ...valid, email: "" }), {});
  assert.deepEqual(validateEnquiry({ ...valid, email: "farmer@example.in" }), {});
  for (const bad of ["farmer", "farmer@", "@x.com", "a b@x.com", "a@b", "a@b.c"]) {
    assert.ok(validateEnquiry({ ...valid, email: bad }).email, bad);
  }
});

test("validation: message is required only for 'Something else' and is length-limited", () => {
  assert.ok(validateEnquiry({ ...valid, type: "other", message: "   " }).message);
  assert.deepEqual(validateEnquiry({ ...valid, type: "other", message: "Need help" }), {});
  assert.deepEqual(validateEnquiry({ ...valid, type: "general", message: "" }), {});
  assert.ok(validateEnquiry({ ...valid, message: "x".repeat(MESSAGE_MAX + 1) }).message);
  assert.deepEqual(validateEnquiry({ ...valid, message: "x".repeat(MESSAGE_MAX) }), {});
});

test("the product field applies only to product and dealership enquiries", () => {
  assert.equal(showsProduct("product"), true);
  assert.equal(showsProduct("dealership"), true);
  assert.equal(showsProduct("general"), false);
  assert.equal(showsProduct("other"), false);
  assert.deepEqual(productOptions.map((p) => p.name), [
    "ZOOMBA", "MANANI-666", "MANANI RUDHRAKSHA", "Chota Zoomba", "BHOOMI", "AGODA – Hybrid Maize Seeds",
  ]);
});

test("WhatsApp link goes to the company number and carries the enquiry text intact", () => {
  const v = { ...valid, type: "product", product: "ZOOMBA", email: "r@example.in", message: "Rate & stock?\nAlso 100% sure #1" };
  const url = whatsappEnquiryUrl(v);
  assert.ok(url.startsWith("https://wa.me/919010566100?text="), url);
  const text = new URL(url).searchParams.get("text");
  assert.equal(text, buildWhatsAppText(v));
  assert.match(text, /\*Product:\* ZOOMBA/);
  assert.match(text, /\*Name:\* Ravi Kumar/);
  assert.match(text, /\*Mobile:\* \+91 98765 43210/);
  assert.match(text, /Rate & stock\?\nAlso 100% sure #1/);
});

test("WhatsApp text omits product and email when they do not apply", () => {
  const text = buildWhatsAppText({ ...valid, type: "general", product: "ZOOMBA" });
  assert.ok(!/Product/.test(text));
  assert.ok(!/Email/.test(text));
});

test("email link goes to the company address with subject and CRLF body", () => {
  const v = { ...valid, type: "dealership", product: "AGODA – Hybrid Maize Seeds", message: "Line one\nLine two" };
  const url = mailtoEnquiryUrl(v);
  assert.ok(url.startsWith("mailto:mananiseeds@gmail.com?subject="), url);
  const params = new URLSearchParams(url.split("?")[1]);
  assert.equal(params.get("subject"), buildEmailSubject(v));
  assert.equal(params.get("subject"), "Dealership / distribution enquiry - AGODA – Hybrid Maize Seeds - Ravi Kumar");
  assert.equal(params.get("body"), buildEmailBody(v).replace(/\n/g, "\r\n"));
});

test("control characters never reach the outgoing text", () => {
  const text = buildWhatsAppText({ ...valid, name: "Ra\u0000vi\u0007", message: "hi\u001b[31m there" });
  assert.ok(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text));
});

test("Telugu mode: labels are translated, names and numbers are not touched", () => {
  const v = { ...valid, type: "product", product: "AGODA – Hybrid Maize Seeds" };
  const text = buildWhatsAppText(v, tel);
  assert.match(text, /[\u0C00-\u0C7F]/);
  assert.match(text, /Ravi Kumar/);
  assert.match(text, /\+91 98765 43210/);
  assert.match(text, /AGODA/);
  assert.ok(whatsappEnquiryUrl(v, tel).startsWith("https://wa.me/919010566100?text="));
  assert.ok(mailtoEnquiryUrl(v, tel).startsWith("mailto:mananiseeds@gmail.com?subject="));
});
