import { useT } from "@/i18n";
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { siteConfig, navLinks } from "@/data/site";
import { productFullName, products } from "@/data/products";
import { media } from "@/data/media";
import { MediaFrame } from "./MediaFrame";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

export function FooterSection() {
  const { t, lang } = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-ink-900/5 bg-linear-to-b from-cream-100 to-cream-50">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-lime-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-5 sm:px-8 md:pt-12 md:pb-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:gap-10 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/#home" className="flex items-center gap-3">
              <MediaFrame
                asset={media.logo}
                tone="sky"
                rounded="rounded-none"
                fit="contain"
                className="h-12 w-12 shrink-0 md:h-14 md:w-14"
              />
              <span className="brand-wordmark font-brand text-[1.1rem] font-extrabold tracking-[0.025em] [-webkit-text-stroke:0.45px_currentColor] md:text-[1.35rem]">
                <span className="text-sky-500">Manani</span>{" "}
                <span className="text-lime-600">Seeds</span>
              </span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-ink-600 md:mt-4">
              {t(siteConfig.tagline)}
            </p>
            {lang === "en" && <p className="lang-te mt-1 max-w-xs text-sm text-ink-600 md:mt-2">
              {siteConfig.teluguTagline}
            </p>}
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              {t("Explore")}
            </h2>
            <ul className="mt-2 space-y-1.5 md:mt-4 md:space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-ink-700 hover:text-sky-600 transition-colors"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              {t("Products")}
            </h2>
            <ul className="mt-2 space-y-1.5 md:mt-4 md:space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="text-sm text-ink-700 hover:text-sky-600 transition-colors"
                  >
                    {productFullName(p).replace("Maize Seeds", t("Maize Seeds"))}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              {t("Connect")}
            </h2>
            <div className="mt-2 md:mt-4">
              <a
                href={whatsappLink(t(siteConfig.whatsapp.defaultMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp !px-5 !py-2.5 !text-sm"
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
              <ul className="mt-3 space-y-1 text-sm text-ink-600 md:mt-4">
                <li>
                  <a
                    href={`tel:${siteConfig.phone.number}`}
                    className="inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-sky-600"
                  >
                    <Phone size={15} className="shrink-0 text-lime-700" aria-hidden="true" />
                    {siteConfig.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-9 items-center gap-2.5 break-all transition-colors hover:text-sky-600"
                  >
                    <Mail size={15} className="shrink-0 text-lime-700" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-ink-900/5 pt-4 sm:flex-row sm:gap-4 md:mt-10 md:pt-5">
          <p className="text-xs text-ink-500">
            © {year} Manani Seeds. {t("All rights reserved.")}
          </p>
          <p className="text-xs text-ink-500">
            {t("Seeds with a New Skill")}
          </p>
        </div>
      </div>

      <FooterWordmark />
    </footer>
  );
}

/** Decorative brand signature below the footer content. */
function FooterWordmark() {
  return (
    <div
      aria-hidden="true"
      className="footer-wordmark pointer-events-none relative hidden select-none px-4 pb-3 sm:px-6 md:pb-5 lg:block lg:px-8"
    >
      <svg
        viewBox="0 0 1000 176"
        preserveAspectRatio="xMidYMid meet"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        focusable="false"
      >
        <defs>
          <linearGradient id="manani-wordmark-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3ec3fb" />
            <stop offset="52%" stopColor="#4c9a5b" />
            <stop offset="100%" stopColor="#a9d534" />
          </linearGradient>
          <linearGradient id="manani-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.45" />
          </linearGradient>
          <mask id="manani-wordmark-mask">
            <rect width="1000" height="176" fill="url(#manani-wordmark-fade)" />
          </mask>
        </defs>
        <text
          x="0"
          y="164"
          textLength="1000"
          lengthAdjust="spacing"
          fill="url(#manani-wordmark-fill)"
          fillOpacity="0.2"
          mask="url(#manani-wordmark-mask)"
          fontFamily="'Fraunces', 'Georgia', serif"
          fontSize="228"
          fontWeight="400"
          letterSpacing="0"
        >
          MANANI
        </text>
      </svg>
    </div>
  );
}
