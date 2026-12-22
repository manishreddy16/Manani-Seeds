import { useT } from "@/i18n";
import { useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CircleAlert, Mail, Info } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import {
  MESSAGE_MAX,
  NAME_MAX,
  buildEmailBody,
  buildEmailSubject,
  buildWhatsAppText,
  emptyEnquiry,
  enquiryTypes,
  mailtoEnquiryUrl,
  productOptions,
  showsProduct,
  validateEnquiry,
  whatsappEnquiryUrl,
  type EnquiryField,
  type EnquiryType,
  type EnquiryValues,
} from "@/lib/enquiry";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { CopyButton } from "./CopyButton";

type Channel = "whatsapp" | "email";
interface Sent {
  channel: Channel;
  url: string;
  text: string;
}

const inputBase =
  "block w-full rounded-xl border bg-white px-4 text-base text-ink-900 placeholder:text-ink-500/70 shadow-[inset_0_1px_2px_rgba(22,36,31,0.04)] transition duration-200 focus:outline-none focus:ring-4";
const inputOk =
  "border-ink-900/15 hover:border-ink-900/30 focus:border-sky-500 focus:ring-sky-200/70";
const inputBad =
  "border-red-500/70 bg-red-50/40 focus:border-red-600 focus:ring-red-200/70";

/** Opens a link the way a normal click would (so pop-up blockers stay quiet). */
function openLink(url: string, newTab: boolean) {
  const a = document.createElement("a");
  a.href = url;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { t } = useT();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-ink-800">
        <span>
          {t(label)}
          {!optional ? (
            <span className="ml-0.5 text-red-600" aria-hidden="true">
              *
            </span>
          ) : null}
        </span>
        {optional ? <span className="text-xs font-medium text-ink-500">{t("Optional")}</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-500">
          {t(hint)}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] font-medium text-red-700">
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {t(error)}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm() {
  const { t } = useT();
  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    mobile: `${uid}-mobile`,
    email: `${uid}-email`,
    message: `${uid}-message`,
    product: `${uid}-product`,
  };
  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry);
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const allErrors = useMemo(() => validateEnquiry(values), [values]);
  const visible = (f: EnquiryField) => (submitted || touched[f] ? allErrors[f] : undefined);
  const errorCount = Object.keys(allErrors).length;

  const change =
    (field: keyof EnquiryValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setSent(null);
    };
  const blur = (f: EnquiryField) => () => setTouched((s) => ({ ...s, [f]: true }));
  const setType = (type: EnquiryType) => {
    setValues((v) => ({ ...v, type, product: showsProduct(type) ? v.product : "" }));
    setSent(null);
  };

  const aria = (f: EnquiryField, hint?: boolean) => ({
    "aria-invalid": visible(f) ? true : undefined,
    "aria-describedby": visible(f) ? `${ids[f]}-error` : hint ? `${ids[f]}-hint` : undefined,
  });

  const send = (channel: Channel) => (e?: FormEvent) => {
    e?.preventDefault();
    setSubmitted(true);
    const first = (["name", "mobile", "email", "message"] as EnquiryField[]).find((f) => allErrors[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(ids[first])}`)?.focus();
      setSent(null);
      return;
    }
    const url = channel === "whatsapp" ? whatsappEnquiryUrl(values, t) : mailtoEnquiryUrl(values, t);
    const text =
      channel === "whatsapp"
        ? buildWhatsAppText(values, t)
        : `${t("To")}: ${siteConfig.email}\n${t("Subject")}: ${buildEmailSubject(values, t)}\n\n${buildEmailBody(values, t)}`;
    setSent({ channel, url, text });
    openLink(url, channel === "whatsapp");
  };

  const typeIsProduct = showsProduct(values.type);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={send("whatsapp")}
      aria-labelledby={`${uid}-title`}
      className="space-y-6"
    >
      <div>
        <h3 id={`${uid}-title`} className="font-display text-2xl font-medium tracking-tight text-ink-900 sm:text-[1.75rem]">
          {t("Send us an enquiry")}
        </h3>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-600">
          {t("Only your name and mobile number are needed. Fields marked")}{" "}
          <span className="font-semibold text-red-600">*</span> {t("are required.")}
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink-800">{t("What is your enquiry about?")}</legend>
        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
          {enquiryTypes.map((o) => (
            <label key={o.value} className="relative block cursor-pointer">
              <input
                type="radio"
                name={`${uid}-type`}
                value={o.value}
                checked={values.type === o.value}
                onChange={() => setType(o.value)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center gap-3 rounded-xl border border-ink-900/15 bg-white px-4 py-2.5 text-[0.95rem] font-medium text-ink-700 transition duration-200 hover:border-ink-900/30 peer-checked:border-sky-500 peer-checked:bg-sky-50 peer-checked:text-sky-900 peer-checked:shadow-[0_0_0_3px_rgb(0_176_244/0.14)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-500 peer-checked:[&_.dot]:border-sky-500 peer-checked:[&_.dot]:bg-sky-500 peer-checked:[&_.dot]:shadow-[inset_0_0_0_3px_white]">
                <span className="dot h-[1.15rem] w-[1.15rem] shrink-0 rounded-full border-2 border-ink-900/25 transition" aria-hidden="true" />
                {t(o.label)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <AnimatePresence initial={false}>
        {typeIsProduct ? (
          <motion.div
            key="product"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="-mx-1.5 overflow-hidden px-1.5"
          >
            <Field id={ids.product} label="Product of interest" optional hint="Choose one, or leave it if you are not sure yet." className="pb-1.5 pt-0.5">
              <div className="relative">
                <select
                  id={ids.product}
                  value={values.product}
                  onChange={change("product")}
                  aria-describedby={`${ids.product}-hint`}
                  className={cn(inputBase, inputOk, "h-12 appearance-none pr-11")}
                >
                  <option value="">{t("Not sure yet")}</option>
                  {productOptions.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name.replace("Maize Seeds", t("Maize Seeds"))}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" aria-hidden="true" />
              </div>
            </Field>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={ids.name} label="Your name" error={visible("name")}>
          <input
            id={ids.name}
            type="text"
            autoComplete="name"
            maxLength={NAME_MAX + 20}
            value={values.name}
            onChange={change("name")}
            onBlur={blur("name")}
            placeholder={t("e.g. Ravi Kumar")}
            className={cn(inputBase, "h-12", visible("name") ? inputBad : inputOk)}
            {...aria("name")}
          />
        </Field>
        <Field id={ids.mobile} label="Mobile number" error={visible("mobile")} hint="We will contact you on this number.">
          <input
            id={ids.mobile}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            value={values.mobile}
            onChange={change("mobile")}
            onBlur={blur("mobile")}
            placeholder="98765 43210"
            className={cn(inputBase, "h-12", visible("mobile") ? inputBad : inputOk)}
            {...aria("mobile", true)}
          />
        </Field>
      </div>

      <Field id={ids.email} label="Email address" optional error={visible("email")}>
        <input
          id={ids.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={values.email}
          onChange={change("email")}
          onBlur={blur("email")}
          placeholder="you@example.com"
          className={cn(inputBase, "h-12", visible("email") ? inputBad : inputOk)}
          {...aria("email")}
        />
      </Field>

      <Field
        id={ids.message}
        label="Your message"
        optional={values.type !== "other"}
        error={visible("message")}
        hint={values.type === "dealership" ? "Tell us about your area or business, if you like." : undefined}
      >
        <textarea
          id={ids.message}
          rows={4}
          value={values.message}
          onChange={change("message")}
          onBlur={blur("message")}
          placeholder={t("What would you like to know?")}
          className={cn(inputBase, "min-h-[7.5rem] resize-y py-3 leading-relaxed", visible("message") ? inputBad : inputOk)}
          {...aria("message", values.type === "dealership")}
        />
        <p className={cn("mt-1 text-right text-xs tabular-nums", values.message.length > MESSAGE_MAX ? "font-semibold text-red-700" : "text-ink-500")} aria-hidden="true">
          {values.message.length} / {MESSAGE_MAX}
        </p>
      </Field>

      <div className="flex gap-3 rounded-2xl border border-lime-300/60 bg-lime-50/80 p-4 text-[0.875rem] leading-relaxed text-ink-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" aria-hidden="true" />
        <p>
          {t("This form does not send anything by itself. Choosing WhatsApp or email opens that app with your enquiry already written, and you finish by pressing send there.")}
        </p>
      </div>

      <div className="space-y-3">
        {submitted && errorCount > 0 ? (
          <p role="alert" className="flex items-center gap-2 text-sm font-semibold text-red-700">
            <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {errorCount === 1 ? t("Please check the highlighted field above.") : t("Please check the {n} highlighted fields above.").replace("{n}", String(errorCount))}
          </p>
        ) : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="submit" className="btn btn-whatsapp !px-5">
            <WhatsAppIcon size={19} />
            {t("Open in WhatsApp")}
          </button>
          <button type="button" onClick={() => send("email")()} className="btn btn-outline !px-5">
            <Mail className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            {t("Open email draft")}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
              data-testid="enquiry-status"
              className="rounded-2xl border border-sky-200 bg-sky-50/80 p-4 sm:p-5"
            >
              <p className="font-semibold text-sky-900">
                {sent.channel === "whatsapp"
                  ? t("WhatsApp should now be opening with your enquiry.")
                  : t("Your email app should now be opening with a draft.")}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">
                {sent.channel === "whatsapp"
                  ? t("Press send in WhatsApp to complete it.")
                  : t("Press send in your email app to complete it.")}{" "}
                {t("Nothing has been sent from this website yet.")}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={sent.url}
                  {...(sent.channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-10 items-center font-semibold text-sky-800 underline decoration-sky-300 underline-offset-4 hover:text-sky-950"
                >
                  {sent.channel === "whatsapp" ? t("Did not open? Open WhatsApp again") : t("Did not open? Try the email draft again")}
                </a>
              </div>
              <details className="mt-2 text-sm text-ink-700">
                <summary className="min-h-10 cursor-pointer select-none py-2 font-semibold text-ink-800">
                  {sent.channel === "email"
                    ? t("No email app? Copy the text instead")
                    : t("See the text that was prepared")}
                </summary>
                <pre className="mt-1 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-white p-3 font-sans text-[0.8125rem] leading-relaxed text-ink-800">
                  {sent.text}
                </pre>
                <div className="mt-2 inline-flex items-center gap-2">
                  <CopyButton text={sent.text} label="enquiry text" className="!border-ink-900/15 !bg-white !text-ink-800 hover:!bg-cream-100" />
                  <span className="text-xs text-ink-500">{t("Copy enquiry text")}</span>
                </div>
              </details>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
