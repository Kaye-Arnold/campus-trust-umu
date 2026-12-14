"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (insecure context) — the hash stays selectable
      // in the adjacent <code> element as a fallback.
    }
  }

  return (
    <button
      type="button"
      className="copy-button"
      onClick={copyValue}
      aria-label="Copy SHA-256 hash"
    >
      <Icon name={copied ? "check-check" : "copy"} size={15} />
      {copied ? "Copied" : "Copy hash"}
    </button>
  );
}
