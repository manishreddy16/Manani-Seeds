import { useT } from "@/i18n";
import { motion } from "framer-motion";
import { aboutContent, siteConfig } from "@/data/site";
import { media } from "@/data/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { reveal } from "@/lib/motion";

export function About() {
  const { t, lang } = useT();
  const [lead, ...rest] = aboutContent.paragraphs;
  const vision = rest[rest.length - 1];
  const body = rest.slice(0, -1);

  return (
    <section id="about" className="section-y relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Photograph with a brand card: genuine farmer photo, logo, tagline */}
        <motion.div {...reveal()} className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -left-3 -top-3 hidden h-full w-full rounded-[2rem] bg-gradient-to-br from-lime-200/70 to-sky-100/70 sm:block lg:-left-5 lg:-top-5"
          />
          <MediaFrame
            asset={media.farmers[0]}
            tone="leaf"
            rounded="rounded-[2rem]"
            className="relative aspect-[4/3] h-auto w-full shadow-soft"
          />
          <div className="relative -mt-10 ml-4 mr-4 flex items-center gap-4 rounded-2xl border border-ink-900/[0.06] bg-white px-4 py-3.5 shadow-soft sm:absolute sm:-bottom-7 sm:left-auto sm:right-6 sm:mx-0 sm:mt-0 sm:max-w-[20rem] sm:px-5 lg:right-8">
            <MediaFrame
              asset={media.logo}
              tone="sky"
              rounded="rounded-xl"
              className="h-11 w-11 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display text-base font-semibold leading-tight text-ink-900">
                {t(siteConfig.tagline)}
              </p>
              {lang === "en" && <p lang="te" className="lang-te mt-1 text-xs leading-snug text-ink-600">
                {siteConfig.teluguTagline}
              </p>}
            </div>
          </div>
        </motion.div>

        <motion.div {...reveal(0.1)} className="lg:col-span-6 lg:pl-4">
          <span className="eyebrow bg-lime-100 text-lime-800">
            {t(aboutContent.eyebrow)}
          </span>
          <h2 className="section-title mt-5 text-ink-900">
            {t(aboutContent.heading)}
          </h2>
          <span className="brand-rule mt-6" aria-hidden="true" />

          <p className="mt-7 font-display text-xl leading-[1.5] text-ink-800 sm:text-2xl">
            {t(lead)}
          </p>

          <div className="mt-6 space-y-4">
            {body.map((p, i) => (
              <p key={i} className="text-base leading-[1.8] text-ink-700 sm:text-lg">
                {t(p)}
              </p>
            ))}
          </div>

          {vision && (
            <figure className="mt-8 rounded-2xl border border-lime-200 bg-gradient-to-br from-lime-50 to-cream-50 p-6 sm:p-7">
              <figcaption className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-700">
                {t("Our vision")}
              </figcaption>
              <blockquote className="mt-2 text-base leading-[1.75] text-ink-800 sm:text-lg">
                {t(vision)}
              </blockquote>
            </figure>
          )}
        </motion.div>
      </div>
    </section>
  );
}
