"use client";

import { useEffect, useRef, useState } from "react";

export function CopyButton({
  value,
  label = "SHA-256",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable (insecure context) — the hash stays
      // selectable in the adjacent <code> element as a fallback.
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${label} checksum`}
      className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg-surface px-3.5 text-xs font-bold text-ink-secondary transition duration-150 hover:border-primary hover:text-primary active:scale-[0.97]"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}
