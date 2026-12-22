import { useEffect, useSyncExternalStore } from "react";
import { te } from "./te";

export type Lang = "en" | "te";
const KEY = "manani-lang";
const listeners = new Set<() => void>();

const read = (): Lang => {
  try {
    return localStorage.getItem(KEY) === "te" ? "te" : "en";
  } catch {
    return "en";
  }
};
let current = read();

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useT() {
  const lang = useSyncExternalStore(subscribe, () => current);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const t = (en: string) => (lang === "te" ? (te[en] ?? en) : en);
  return { lang, t };
}

const altEndings: [string, string][] = [
  [" pack photo to be confirmed", " ప్యాకెట్ ఫోటో ఇంకా నిర్ధారించాలి"],
  [" field photo to be confirmed", " పొలం ఫోటో ఇంకా నిర్ధారించాలి"],
  [" grain close-up", " గింజల దగ్గరి దృశ్యం"],
  [" seed pack", " విత్తన ప్యాకెట్"],
  ["Maize field", "మొక్కజొన్న పొలం"],
  [" field", " పొలం"],
];
/** Image descriptions are "<product> <kind>"; translate the kind. */
export const translateAlt = (alt: string, lang: Lang) =>
  lang === "te" ? te[alt] ?? altEndings.reduce((a, [en, tel]) => a.replace(en, tel), alt) : alt;
