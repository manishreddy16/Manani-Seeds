import { useEffect } from "react";
import { siteConfig } from "@/data/site";

// ---------------------------------------------------------------------------
// Per-page head management (title, description, social tags, canonical).
//
// The site is a client-rendered single-page app, so these tags are applied
// after JavaScript runs. Crawlers that execute JavaScript see them; simple
// crawlers only see the generic tags in index.html. See README "SEO".
//
// Canonical / og:url are only written when a real site address has been
// configured (VITE_SITE_URL). They are never guessed.
// ---------------------------------------------------------------------------

export interface PageMeta {
  title: string;
  description: string;
  /** Defaults to `description`. */
  socialDescription?: string;
  /** Route path, e.g. "/" or "/products/zoomba". */
  path: string;
  /** Ask search engines not to index this page (used for the 404 page). */
  noindex?: boolean;
}

function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (href === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** Organization data, built only from facts already in `siteConfig`. */
function ensureOrganizationJsonLd() {
  const id = "organization-jsonld";
  if (document.getElementById(id)) return;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    telephone: siteConfig.phone.number,
    email: siteConfig.email,
  };
  if (siteConfig.url) data.url = siteConfig.url;
  const script = document.createElement("script");
  script.id = id;
  script.type = "application/ld+json";
  // `<` is escaped so the JSON can never close the script element early.
  script.textContent = JSON.stringify(data).replace(/</g, "\\u003c");
  document.head.appendChild(script);
}

export function usePageMeta({ title, description, socialDescription, path, noindex }: PageMeta) {
  useEffect(() => {
    const social = socialDescription ?? description;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", social);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", social);
    setMeta("name", "robots", noindex ? "noindex" : null);

    if (siteConfig.url && !noindex) {
      const url = `${siteConfig.url}${path === "/" ? "/" : path}`;
      setCanonical(url);
      setMeta("property", "og:url", url);
    } else {
      setCanonical(null);
      setMeta("property", "og:url", null);
    }
    ensureOrganizationJsonLd();
  }, [title, description, socialDescription, path, noindex]);
}
