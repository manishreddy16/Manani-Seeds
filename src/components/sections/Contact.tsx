import { useT } from "@/i18n";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CopyButton } from "@/components/contact/CopyButton";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FurrowLines, PaddySprig } from "@/components/gallery/Ornaments";
import { reveal } from "@/lib/motion";
import { cn } from "@/lib/cn";

const tile =
  "group flex min-h-[4.25rem] min-w-0 flex-1 items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-3 py-3 sm:gap-4 sm:px-4 text-left backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/20";

function Chip({ children, strong }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11",
        strong ? "bg-[#25D366] text-ink-900" : "bg-white/15 text-white",
      )}
    >
      {children}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <span className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/85">{children}</span>;
}

export function Contact() {
  const { t } = useT();
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-lime-200/40 blur-3xl" />
      <FurrowLines className="!top-auto bottom-0 rotate-180" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start lg:grid-cols-12">
          {/* ------------------------------------------------ contact details */}
          <motion.div
            {...reveal()}
            className="noise-overlay relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-800 via-sky-800 to-leaf-700 p-5 text-white min-[400px]:p-7 sm:rounded-[2.5rem] sm:p-10 lg:col-span-5 lg:self-stretch lg:pb-14 lg:pr-20 lg:pt-12"
          >
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-lime-300/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <PaddySprig className="pointer-events-none absolute -bottom-3 right-24 hidden h-52 w-auto opacity-25 [filter:brightness(0)_invert(1)] lg:block" />

            <div className="relative">
              <span className="eyebrow bg-ink-900/30 text-white">{t("Contact")}</span>
              <h2 id="contact-title" className="section-title mt-5 text-white">
                {t("Looking for the right seed for your crop?")}
              </h2>
              <p className="mt-3 font-display text-2xl italic text-lime-200">{t("Let's grow together.")}</p>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-white/85 sm:text-base">
                {t("Farmers, dealers and distributors are all welcome. Message us on WhatsApp, call, or fill in the enquiry form and we will open your enquiry ready to send.")}
              </p>

              <ul className="mt-8 space-y-3">
                <li>
                  <a
                    href={whatsappLink(t(siteConfig.whatsapp.defaultMessage))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[4.5rem] items-center gap-4 rounded-2xl bg-white px-4 py-3 text-ink-900 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-0.5"
                  >
                    <Chip strong>
                      <WhatsAppIcon size={22} />
                    </Chip>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-500">{t("Fastest way")}</span>
                      <span className="block font-semibold">{t("Chat on WhatsApp")}</span>
                      <span className="block text-sm text-ink-600">{siteConfig.phone.display}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ink-500 transition group-hover:text-sky-600" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <a href={`tel:${siteConfig.phone.number}`} className={tile}>
                    <Chip>
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </Chip>
                    <span className="min-w-0">
                      <Label>{t("Call")}</Label>
                      <span className="block whitespace-nowrap text-[0.8125rem] font-semibold min-[400px]:text-base lg:text-[0.9rem] xl:text-base">{siteConfig.phone.display}</span>
                    </span>
                  </a>
                  <CopyButton text={siteConfig.phone.display} label="phone number" />
                </li>
                <li className="flex items-center gap-2">
                  <a href={`mailto:${siteConfig.email}`} className={tile}>
                    <Chip>
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </Chip>
                    <span className="min-w-0">
                      <Label>{t("Email")}</Label>
                      <span className="block text-[0.8125rem] font-semibold [overflow-wrap:anywhere] min-[400px]:text-[0.9rem] sm:text-base">{siteConfig.email}</span>
                    </span>
                  </a>
                  <CopyButton text={siteConfig.email} label="email address" />
                </li>
              </ul>
            </div>
          </motion.div>

          {/* ------------------------------------------------------- the form */}
          <motion.div {...reveal(0.1)} className="relative z-10 mt-6 lg:col-span-7 lg:-ml-14 lg:mt-14">
            <div
              aria-hidden="true"
              className="absolute inset-x-5 -bottom-3 top-6 -rotate-[0.8deg] rounded-[2rem] bg-lime-200/70 sm:rounded-[2.5rem]"
            />
            <div className="relative rounded-[2rem] border border-ink-900/8 bg-cream-50 p-6 shadow-[0_40px_80px_-40px_rgba(22,36,31,0.45)] sm:rounded-[2.5rem] sm:p-10">
              <span className="brand-rule mb-6" aria-hidden="true" />
              <EnquiryForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
