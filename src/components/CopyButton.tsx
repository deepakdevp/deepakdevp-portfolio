"use client";

import { useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

// Copies the text of the code block it sits above.
export function CopyButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const code = event.currentTarget.closest(".code-frame")?.querySelector("pre");
    if (!code) return;

    try {
      // An empty line is rendered as a span holding one space; copy it as an empty line.
      await navigator.clipboard.writeText(code.innerText.replace(/^[ \t]+$/gm, ""));
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be denied; the code can still be selected by hand.
    }
  };

  return (
    <button
      type="button"
      className="code-copy"
      onClick={copy}
      data-copied={copied ? "" : undefined}
      aria-label="Copy code"
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
