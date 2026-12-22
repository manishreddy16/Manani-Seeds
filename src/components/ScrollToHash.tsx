import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "@/lib/motion";

/**
 * Smoothly scrolls to an in-page section when the URL hash changes
 * (e.g. navigating from a product page back to /#products).
 */
export function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Malformed escape in the address: use the text as typed.
      }
      // Wait a tick for the route/section to mount.
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
      }, 80);
      return () => clearTimeout(timer);
    } else if (location.pathname === "/") {
      window.scrollTo({ top: 0 });
    }
  }, [location]);

  return null;
}
