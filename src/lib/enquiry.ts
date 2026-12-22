// ---------------------------------------------------------------------------
// ENQUIRY HELPERS (Milestone 08)
//
// Pure functions only: validation, normalisation and the text of the WhatsApp
// message / email draft. Nothing here talks to a server. The contact details
// come exclusively from `siteConfig` (src/data/site.ts) and the product names
// from `products` (src/data/products.ts).
// ---------------------------------------------------------------------------
import { siteConfig } from "@/data/site";
import { productFullName, products } from "@/data/products";

export type EnquiryType = "general" | "product" | "dealership" | "other";

export interface EnquiryValues {
  type: EnquiryType;
  /** Product name (not slug); only used for product / dealership enquiries. */
  product: string;
  name: string;
  mobile: string;
  email: string;
  message: string;
}

export type EnquiryField = "name" | "mobile" | "email" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const enquiryTypes: { value: EnquiryType; label: string; subject: string }[] = [
  { value: "general", label: "General enquiry", subject: "General enquiry" },
  { value: "product", label: "Product enquiry", subject: "Product enquiry" },
  {
    value: "dealership",
    label: "Dealership / distribution",
    subject: "Dealership / distribution enquiry",
  },
  { value: "other", label: "Something else", subject: "Enquiry" },
];

export const productOptions = products.map((p) => ({ name: productFullName(p) }));

export const MESSAGE_MAX = 1000;
export const NAME_MAX = 80;

export const emptyEnquiry: EnquiryValues = {
  type: "general",
  product: "",
  name: "",
  mobile: "",
  email: "",
  message: "",
};

/** Whether the "product of interest" field applies to this enquiry type. */
export const showsProduct = (type: EnquiryType) =>
  type === "product" || type === "dealership";

// Strip control characters (keeps \n and \t handling to the callers).
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const clean = (s: string) => s.replace(CONTROL, "").trim();

export type MobileResult =
  | { ok: true; display: string }
  | { ok: false };

/**
 * Accepts Indian mobiles in common spellings (98765 43210, 098765-43210,
 * +91 98765 43210, 919876543210) and international numbers written with a
 * leading "+" (8-15 digits). Returns a tidy display form.
 */
export function normaliseMobile(raw: string): MobileResult {
  const s = raw.trim();
  const digits = s.replace(/\D/g, "");
  if (!digits) return { ok: false };
  const plus = s.startsWith("+");

  let national: string | null = null;
  if (plus) {
    if (digits.startsWith("91")) {
      if (digits.length !== 12) return { ok: false };
      national = digits.slice(2);
    } else if (digits.length >= 8 && digits.length <= 15) {
      return { ok: true, display: `+${digits}` };
    } else {
      return { ok: false };
    }
  } else if (digits.length === 10) {
    national = digits;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    national = digits.slice(1);
  } else if (digits.length === 12 && digits.startsWith("91")) {
    national = digits.slice(2);
  }

  if (national && /^[6-9]\d{9}$/.test(national)) {
    return { ok: true, display: `+91 ${national.slice(0, 5)} ${national.slice(5)}` };
  }
  return { ok: false };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Only name and mobile are required; "Something else" also needs a message. */
export function validateEnquiry(v: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = clean(v.name);
  if (!name) errors.name = "Please tell us your name.";
  else if (name.length < 2) errors.name = "Please enter at least 2 letters.";
  else if (name.length > NAME_MAX) errors.name = `Please keep your name under ${NAME_MAX} characters.`;

  if (!v.mobile.trim()) {
    errors.mobile = "Please enter your mobile number so we can reach you.";
  } else if (!normaliseMobile(v.mobile).ok) {
    errors.mobile = "Enter a 10-digit mobile number, for example 98765 43210.";
  }

  const email = v.email.trim();
  if (email && !EMAIL.test(email)) {
    errors.email = "That email address does not look right. You can also leave it empty.";
  }

  const message = clean(v.message);
  if (v.type === "other" && !message) {
    errors.message = "Please add a short note about what you need.";
  } else if (v.message.length > MESSAGE_MAX) {
    errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  }
  return errors;
}

type Translate = (s: string) => string;
const same: Translate = (s) => s;

const typeLabel = (t: EnquiryType) =>
  enquiryTypes.find((x) => x.value === t)?.label ?? "Enquiry";

interface Line {
  label: string;
  value: string;
}

function details(v: EnquiryValues, t: Translate = same): Line[] {
  const mobile = normaliseMobile(v.mobile);
  const lines: Line[] = [{ label: "Enquiry type", value: t(typeLabel(v.type)) }];
  if (showsProduct(v.type) && v.product) lines.push({ label: "Product", value: v.product.replace("Maize Seeds", t("Maize Seeds")) });
  lines.push({ label: "Name", value: clean(v.name) });
  lines.push({ label: "Mobile", value: mobile.ok ? mobile.display : clean(v.mobile) });
  if (v.email.trim()) lines.push({ label: "Email", value: v.email.trim() });
  return lines;
}

const LF = (s: string) => clean(s.replace(/\r\n?/g, "\n"));

/** Text placed in the WhatsApp chat box (WhatsApp *bold* markup). */
export function buildWhatsAppText(v: EnquiryValues, t: Translate = same): string {
  const out = [t("Hello Manani Seeds,"), "", t("I would like to make an enquiry."), ""];
  details(v, t).forEach((l) => out.push(`*${t(l.label)}:* ${l.value}`));
  const msg = LF(v.message);
  if (msg) out.push("", `*${t("Message")}:*`, msg);
  out.push("", t("(Sent from the Manani Seeds website)"));
  return out.join("\n");
}

export function buildEmailSubject(v: EnquiryValues, t: Translate = same): string {
  const base = enquiryTypes.find((x) => x.value === v.type)?.subject ?? "Enquiry";
  const product = showsProduct(v.type) && v.product ? ` - ${v.product}` : "";
  return `${t(base)}${product.replace("Maize Seeds", t("Maize Seeds"))} - ${clean(v.name)}`;
}

/** Plain-text email body (CRLF line breaks are added when the link is built). */
export function buildEmailBody(v: EnquiryValues, t: Translate = same): string {
  const out = [t("Hello Manani Seeds,"), "", t("I would like to make an enquiry."), ""];
  details(v, t).forEach((l) => out.push(`${t(l.label)}: ${l.value}`));
  const msg = LF(v.message);
  if (msg) out.push("", `${t("Message")}:`, msg);
  out.push("", t("Sent from the Manani Seeds website enquiry form."));
  return out.join("\n");
}

export function whatsappEnquiryUrl(v: EnquiryValues, t: Translate = same): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(buildWhatsAppText(v, t))}`;
}

export function mailtoEnquiryUrl(v: EnquiryValues, t: Translate = same): string {
  const subject = encodeURIComponent(buildEmailSubject(v, t));
  const body = encodeURIComponent(buildEmailBody(v, t).replace(/\n/g, "\r\n"));
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}
