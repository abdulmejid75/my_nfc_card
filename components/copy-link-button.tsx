"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy your profile link:", window.location.href);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 text-sm text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.04]"
    >
      {copied ? <Check size={16} /> : <Share2 size={16} />}
      {copied ? "Link copied" : "Share my profile"}
    </button>
  );
}
