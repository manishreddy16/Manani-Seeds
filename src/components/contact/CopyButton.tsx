import { useT } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

interface CopyButtonProps {
  text: string;
  label: string;
  className?: string;
}

/** Copies `text`; says so in words (visible and announced), or says it failed. */
export function CopyButton({ text, label, className }: CopyButtonProps) {
  const { t } = useT();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={t("Copy {x}").replace("{x}", t(label))}
        className={cn(
          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/25 active:scale-95",
          className,
        )}
      >
        {state === "copied" ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" role="status">
        {state === "copied" ? t("{x} copied").replace("{x}", t(label)) : state === "failed" ? t("Could not copy {x}").replace("{x}", t(label)) : ""}
      </span>
    </>
  );
}
