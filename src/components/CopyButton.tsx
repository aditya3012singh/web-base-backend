"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  onDark?: boolean;
  className?: string;
}

export function CopyButton({
  text,
  label,
  onDark = false,
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy"}
      style={
        onDark
          ? { color: copied ? "#E6DFD3" : "var(--code-muted)" }
          : { color: copied ? "var(--accent)" : "var(--muted)" }
      }
      className={`inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] transition hover:opacity-100 active:scale-95 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label || "Copy"}</span>
        </>
      )}
    </button>
  );
}
