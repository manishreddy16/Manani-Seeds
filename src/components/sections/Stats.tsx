import { useT } from "@/i18n";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  Sprout,
  Leaf,
  MapPin,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { impactStats } from "@/data/site";
import { useCountUp } from "@/hooks/useCountUp";
import { easeOut } from "@/lib/motion";

const icons: Record<string, LucideIcon> = {
  users: Users,
  sprout: Sprout,
  leaf: Leaf,
  "map-pin": MapPin,
  calendar: Calendar,
};

function StatCard({
  value,
  suffix,
  label,
  icon,
  inView,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  inView: boolean;
  index: number;
}) {
  const { t } = useT();
  const count = useCountUp(value, inView);
  const Icon = icons[icon] ?? Leaf;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: easeOut }}
      className="relative rounded-3xl border border-ink-900/[0.06] bg-white/80 p-6 shadow-soft sm:p-8"
    >
      <div className="relative mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-lime-100 text-sky-700">
          <Icon size={20} strokeWidth={1.8} />
        </div>
      </div>

      <div className="relative font-display text-3xl font-semibold tabular-nums text-ink-900 sm:text-4xl lg:text-5xl">
        {count.toLocaleString("en-IN")}
        <span className="brand-gradient-text">{suffix}</span>
      </div>

      <p className="relative mt-2 text-sm font-medium text-ink-600">{t(label)}</p>
    </motion.div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-10% 0px",
  });

  return (
    <section className="relative pt-10 sm:pt-14">
      <div
        ref={ref}
        className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {impactStats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} inView={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
