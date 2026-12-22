import { useT } from "@/i18n";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users,
  TrendingUp,
  FlaskConical,
  CloudSun,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import { whyUsPoints, impactStats } from "@/data/site";
import { media } from "@/data/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { reveal } from "@/lib/motion";

const icons: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  users: Users,
  "trending-up": TrendingUp,
  "flask-conical": FlaskConical,
  "cloud-sun": CloudSun,
  handshake: Handshake,
};

// The team-experience claim lives in the "Agricultural Expertise" point; the
// company's confirmed track record is the "Years of Experience" statistic.
// They are shown side by side and kept clearly separate.
const expertise = whyUsPoints.find((p) => p.icon === "flask-conical");
const otherPoints = whyUsPoints.filter((p) => p.icon !== "flask-conical");
const companyYears = impactStats.find((s) => s.label === "Years of Experience");

export function WhyUs() {
  const { t } = useT();
  return (
    <section id="why-us" className="section-y relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div {...reveal()} className="max-w-3xl">
          <span className="eyebrow bg-lime-100 text-lime-800">
            {t("Why Manani Seeds")}
          </span>
          <h2 className="section-title mt-5 text-ink-900">
            {t("Trusted where it matters most — in the field.")}
          </h2>
          <span className="brand-rule mt-6" aria-hidden="true" />
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            {...reveal(0.05)}
            className="relative mx-auto w-full max-w-md lg:order-2 lg:col-span-5 lg:max-w-none lg:self-start"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-[2rem] bg-gradient-to-br from-sky-100/80 to-lime-200/60 sm:block lg:-bottom-5 lg:-right-5"
            />
            <MediaFrame
              asset={media.farmers[1]}
              tone="sky"
              rounded="rounded-[2rem]"
              className="relative aspect-[27/34] h-auto w-full shadow-soft"
            />
          </motion.div>

          <div className="grid content-start gap-4 sm:grid-cols-2 sm:gap-5 lg:order-1 lg:col-span-7">
            {otherPoints.map((point, i) => {
              const Icon = icons[point.icon] ?? ShieldCheck;
              const isLast = i === otherPoints.length - 1 && otherPoints.length % 2 === 1;
              return (
                <motion.div
                  key={point.title}
                  {...reveal(i * 0.06)}
                  className={
                    "rounded-3xl border border-ink-900/[0.06] bg-white/80 p-6 shadow-soft " +
                    (isLast ? "sm:col-span-2" : "")
                  }
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-lime-100 text-sky-700">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{t(point.title)}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-600">
                    {t(point.description)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {expertise && (
          <motion.div
            {...reveal()}
            className="mt-6 overflow-hidden rounded-[2rem] bg-ink-900 text-white shadow-soft sm:mt-8"
          >
            <div className="grid lg:grid-cols-12">
              <div className="p-8 sm:p-10 lg:col-span-8 lg:p-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-300/15 text-lime-300">
                    <FlaskConical size={20} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime-300">
                    {t("Our team")}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {t(expertise.title)}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-[1.75] text-white/80 sm:text-lg">
                  {t(expertise.description)}
                </p>
              </div>

              {companyYears && (
                <div className="border-t border-white/10 bg-white/[0.04] p-8 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-12">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                    {t("Our company")}
                  </span>
                  <p className="mt-5 font-display text-5xl font-semibold tabular-nums text-white">
                    {companyYears.value}
                    <span className="text-lime-300">{companyYears.suffix}</span>
                  </p>
                  <p className="mt-2 text-base font-medium text-white/80">
                    {t(companyYears.label)}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
