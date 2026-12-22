import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { TubelightNavbar } from "@/components/ui/tubelight-navbar";
import { FooterSection } from "@/components/ui/footer-section";
import { ScrollToHash } from "@/components/ScrollToHash";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { useT } from "@/i18n";

// Product pages are only needed once a product is opened, so they load on demand.
const ProductDetailPage = lazy(() =>
  import("@/pages/ProductDetailPage").then((m) => ({ default: m.ProductDetailPage })),
);

function App() {
  const { t } = useT();
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only rounded-full bg-ink-900 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:left-4 focus:top-4 focus:z-[60]"
        >
          {t("Skip to main content")}
        </a>
        <ScrollToHash />
        <TubelightNavbar />
        <Suspense fallback={<main aria-busy="true" className="min-h-[70vh]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Navigate to="/#products" replace />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}

export default App;
