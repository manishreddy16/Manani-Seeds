import { LanguageSwitcher } from "./LanguageSwitcher";
import { useT } from "@/i18n";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { media } from "@/data/media";
import { MediaFrame } from "./MediaFrame";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

const sectionHashes = navLinks.map((link) => `#${link.href.split("#")[1] ?? "home"}`);

// "#gallery" -> "#gallery"; anything that is not a nav section -> "#home".
function navHashFromLocation(hash: string) {
  return sectionHashes.includes(hash) ? hash : "#home";
}

export function TubelightNavbar() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const [activeHash, setActiveHash] = useState(() => navHashFromLocation(location.hash));
  const [seenKey, setSeenKey] = useState(location.key);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const onHome = location.pathname === "/";

  // Show the chosen section in the very same render as the navigation, instead
  // of one frame later from an effect (which flashed the previous item).
  if (seenKey !== location.key) {
    setSeenKey(location.key);
    if (onHome && sectionHashes.includes(location.hash)) setActiveHash(location.hash);
  }

  // Locked while a click-triggered smooth scroll is in flight,
  // so the scroll-spy doesn't flicker through intermediate sections.
  const lockRef = useRef(false);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getHashFromHref = (href: string) => {
    const hash = href.split("#")[1];
    return hash ? `#${hash}` : "#home";
  };

  const sectionIds = navLinks
    .map((link) => getHashFromHref(link.href).replace("#", ""));

  const updateActiveFromScroll = useCallback(() => {
    if (lockRef.current) return;

    const doc = document.documentElement;

    const nearBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 4;

    if (nearBottom && sectionIds.length > 0) {
      setActiveHash(`#${sectionIds[sectionIds.length - 1]}`);
      return;
    }

    const activationLine = window.innerHeight * 0.35;
    let current = sectionIds[0];

    for (const id of sectionIds) {
      const el = document.getElementById(id);

      if (!el) continue;

      if (el.getBoundingClientRect().top <= activationLine) {
        current = id;
      } else {
        break;
      }
    }

    if (current) {
      setActiveHash(`#${current}`);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(",")]);

  // Releases the lock (and its timers) immediately.
  const releaseLock = useCallback(() => {
    lockRef.current = false;
    window.clearTimeout(settleTimerRef.current ?? undefined);
    window.clearTimeout(safetyTimerRef.current ?? undefined);
  }, []);

  // While the page is smooth-scrolling to a chosen section, the highlight stays
  // on that section instead of flickering through every section on the way.
  // Used for clicks, direct links (/#gallery), back/forward and arrivals from
  // product pages alike, because all of them change the location hash.
  //
  // "Arrived" is judged by where the target section actually is (or the page
  // bottom for the last sections), not by the scroll pausing: a busy device can
  // stall a smooth scroll halfway, and that must not hand the highlight back
  // to a section in the middle.
  const holdLockUntilSettled = useCallback(
    (hash: string) => {
      releaseLock();
      lockRef.current = true;

      const target = document.getElementById(hash.slice(1));
      const restTop = target
        ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        : 0;

      const hasArrived = () => {
        const doc = document.documentElement;
        const atBottom =
          window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
        if (atBottom) return true;
        if (!target) return false;
        return Math.abs(target.getBoundingClientRect().top - restTop) < 6;
      };

      const check = () => {
        if (hasArrived()) {
          // Give the last few pixels of the glide a moment, then hand over.
          settleTimerRef.current = window.setTimeout(() => {
            lockRef.current = false;
            updateActiveFromScroll();
          }, 120);
          return;
        }
        settleTimerRef.current = window.setTimeout(check, 60);
      };

      settleTimerRef.current = window.setTimeout(check, 60);

      // Hard fallback if the section can never reach its resting place.
      safetyTimerRef.current = window.setTimeout(() => {
        lockRef.current = false;
        updateActiveFromScroll();
      }, 2500);
    },
    [releaseLock, updateActiveFromScroll]
  );

  useEffect(() => {
    let frame = 0;

    const run = () => {
      frame = 0;
      setScrolled(window.scrollY > 40);
      if (onHome) updateActiveFromScroll();
    };
    // At most one update per animation frame.
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(run);
    };
    // If the visitor scrolls by hand, stop holding the highlight.
    const onUserScroll = () => {
      if (lockRef.current) {
        releaseLock();
        onScroll();
      }
    };

    run();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("touchstart", onUserScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchstart", onUserScroll);
    };
  }, [onHome, updateActiveFromScroll, releaseLock]);

  // Navigating to a section (click, address bar, back/forward, from a product
  // page): highlight it straight away and hold it while the page scrolls there.
  useEffect(() => {
    if (!onHome || !location.hash) return;
    if (!sectionIds.includes(location.hash.slice(1))) return;

    setActiveHash(location.hash);
    holdLockUntilSettled(location.hash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, location.hash, onHome, holdLockUntilSettled]);

  // Escape closes the mobile menu and hands focus back to its button.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => releaseLock, [releaseLock]);

  const isLinkActive = (href: string) => {
    const hash = getHashFromHref(href);
    if (onHome) return activeHash === hash;
    // On a product page the Products entry stays highlighted.
    return location.pathname.startsWith("/products/") && hash === "#products";
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        // Desktop only: an inset, floating container.
        "lg:top-2 lg:inset-x-6 lg:mx-auto lg:max-w-7xl lg:rounded-3xl lg:border lg:border-ink-900/[0.07] lg:bg-white/90 lg:shadow-soft xl:inset-x-10",
        scrolled
          ? "border-b border-white/30 bg-white/80 shadow-[0_18px_40px_-24px_rgba(22,36,31,0.25)] backdrop-blur-xl"
          : "bg-white/55 backdrop-blur-lg"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-3 lg:py-1 xl:px-4">
        <div className="relative mt-2 flex items-center justify-between gap-3 md:mt-3 md:gap-4 lg:mt-0">
          <Link
            to="/#home"
            className="flex shrink-0 items-center gap-2 px-1 md:gap-3"
          >
            <MediaFrame
              asset={media.logo}
              tone="sky"
              rounded="rounded-none"
              fit="contain"
              priority
              className="h-11 w-11 md:h-14 md:w-14"
            />

            <span className="brand-wordmark font-brand text-[1.1rem] font-extrabold tracking-[0.025em] [-webkit-text-stroke:0.45px_currentColor] md:text-[1.35rem]">
              <span className="text-sky-500">Manani</span>{" "}
              <span className="text-lime-600">Seeds</span>
            </span>
          </Link>

          <div
            className={cn(
              "flex h-14 items-center justify-end gap-2 transition-all duration-500 md:h-16 lg:gap-0 lg:rounded-full lg:px-4",
              // A softly tinted track (not another white layer on the white bar),
              // so the white active pill has something to stand out against.
              "lg:bg-ink-900/[0.045] lg:ring-1 lg:ring-inset lg:ring-ink-900/[0.06]"
            )}
          >
            <nav className="relative hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link.href);

                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3 py-[0.6rem] text-sm font-medium transition-colors duration-200 xl:whitespace-nowrap xl:px-[1.1rem]",
                      isActive
                        ? "text-sky-700"
                        : "text-ink-700 hover:bg-ink-900/[0.04] hover:text-ink-950"
                    )}
                  >
                    {/* One shared pill that glides to whichever link is active. */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(22,36,31,0.08),0_6px_14px_-6px_rgba(22,36,31,0.22)] ring-1 ring-ink-900/[0.05]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 36,
                          mass: 0.9,
                        }}
                      />
                    )}

                    <span className="relative z-10">{t(link.label)}</span>
                  </Link>
                );
              })}
            </nav>

            <LanguageSwitcher className="hidden md:ml-2 md:inline-flex" />

            <div className="hidden md:ml-2 md:block">
              <a
                href={whatsappLink(t(siteConfig.whatsapp.defaultMessage))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366] px-4 py-3 text-sm font-semibold text-ink-900 shadow-[0_12px_28px_-14px_rgba(37,211,102,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-14px_rgba(37,211,102,1)]"
              >
                <WhatsAppIcon size={18} className="text-ink-900" />
                <span className="lg:sr-only xl:not-sr-only">WhatsApp</span>
              </a>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={t(mobileOpen ? "Close menu" : "Open menu")}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 text-ink-900 transition-colors"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <LanguageSwitcher className="fixed right-14 top-3 z-[60] inline-flex border-white/70 bg-white/90 shadow-[0_8px_24px_-10px_rgba(22,36,31,0.4)] backdrop-blur-lg md:hidden" />

      {mobileOpen && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mx-4 mt-2 rounded-3xl border border-white/30 bg-white/80 backdrop-blur-xl shadow-soft overflow-hidden"
        >
          <nav className="flex flex-col p-2">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.href);

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "rounded-2xl px-4 py-3 font-medium transition-colors duration-200",
                    isActive
                      ? "bg-sky-500/10 text-sky-800"
                      : "text-ink-800 hover:bg-ink-900/[0.04]"
                  )}
                >
                  {t(link.label)}
                </Link>
              );
            })}

            <a
              href={whatsappLink(t(siteConfig.whatsapp.defaultMessage))}
              target="_blank"
              rel="noreferrer"
              className="mx-2 mt-1 mb-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/60 md:hidden bg-[#25D366] px-4 py-3 font-semibold text-ink-900 shadow-[0_12px_26px_-14px_rgba(37,211,102,0.9)]"
            >
              <WhatsAppIcon size={18} className="text-ink-900" />
              WhatsApp
            </a>
          </nav>
        </motion.div>
      )}
    </header>
  );
}

