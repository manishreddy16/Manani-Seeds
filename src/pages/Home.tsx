import { useT } from "@/i18n";
import { usePageMeta } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { FeatureMarquee } from "@/components/ui/feature-marquee";
import { About } from "@/components/sections/About";
import { Products } from "@/components/sections/Products";
import { WhyUs } from "@/components/sections/WhyUs";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

// English originals double as translation keys (see src/i18n/te.ts).
const HOME_DESCRIPTION =
  "Manani Seeds develops and delivers high-performing agricultural seeds for Indian farmers — bred for resilience, yield and trust. Explore ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI and AGODA maize seeds.";
const HOME_SOCIAL_DESCRIPTION =
  "Premium agricultural seeds bred for Indian farmers. Quality, performance and trust in every seed.";

export function Home() {
  const { t } = useT();
  usePageMeta({
    title: t("Manani Seeds — Seeds with a New Skill"),
    description: t(HOME_DESCRIPTION),
    socialDescription: t(HOME_SOCIAL_DESCRIPTION),
    path: "/",
  });
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <Hero />
      <FeatureMarquee />
      <Stats />
      <About />
      <Products />
      <WhyUs />
      <Gallery />
      <Contact />
    </main>
  );
}
