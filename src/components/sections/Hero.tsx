import { useT } from "@/i18n";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ImageCorridor } from "@/components/hero/ImageCorridor";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";
import { easeOut } from "@/lib/motion";

export function Hero() {
  const { t } = useT();
  return (
    <section
      id="home"
      className="hero-corridor relative flex min-h-svh w-full items-center overflow-hidden sm:pb-16 sm:pt-20"
    >
      <ImageCorridor />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content relative z-10 mx-auto w-full max-w-4xl px-6 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: easeOut }}
          className="hero-eyebrow"
                  >
          <span aria-hidden="true">✦</span>
          {t("Premium Agricultural Seeds")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: easeOut }}
          className="mx-auto max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          {t("Seeds with a")}{" "}
          <span className="brand-gradient-text">
            {t("New Skill")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
          className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-ink-700 sm:mt-6 sm:text-lg"
        >
          {t(siteConfig.description)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: easeOut }}
          className="mt-7 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
        >
          <a
            href="#products"
            className="btn btn-dark group w-full sm:w-auto sm:min-w-[15.5rem]"
          >
            {t("Explore Our Seeds")}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <a
            href={whatsappLink(t(siteConfig.whatsapp.defaultMessage))}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp w-full sm:w-auto sm:min-w-[15.5rem]"
          >
            <WhatsAppIcon size={18} />
            {t("Enquire on WhatsApp")}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
          className="mobile-hero-sticker"
          aria-hidden="true"
        >
          <img
            src="/media/farmers/farmer-couple.png"
            alt=""
            onError={(event) => {
              event.currentTarget.parentElement?.setAttribute("hidden", "true");
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
