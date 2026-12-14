"use client";

import React, { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_NAMES, TeachingEntry, TOPICS } from "@/data/teachings";

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = testLine;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function QuoteShareActions({ entry }: { entry: TeachingEntry }) {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);

  const faithLabel = FAITH_NAMES[entry.faith][locale];
  const topicLabel = TOPICS[entry.topic].label[locale];
  const quoteText = entry.quote[locale];
  const sourceText = entry.source[locale];

  const handleCopy = async () => {
    const formatted = `“${quoteText}”\n— ${sourceText} (${faithLabel})\n\nAgape | ${topicLabel}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleDownloadCard = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Cream background
    ctx.fillStyle = "#FAF8F4";
    ctx.fillRect(0, 0, 1080, 1080);

    // Subtle inner card border
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#E4DDD0";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(72, 72, 936, 936, 36);
    ctx.fill();
    ctx.stroke();

    // Top Sage Accent Bar
    ctx.fillStyle = "#4F6F52";
    ctx.beginPath();
    ctx.roundRect(72, 72, 936, 18, [36, 36, 0, 0]);
    ctx.fill();

    // Brand Title
    ctx.fillStyle = "#243447";
    ctx.font = "bold 36px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText("Agape", 136, 170);

    // Faith & Topic Pill
    ctx.fillStyle = "#4F6F52";
    ctx.font = "600 26px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText(`${faithLabel}  •  ${topicLabel}`, 136, 222);

    // Quote Text
    ctx.fillStyle = "#243447";
    ctx.font = "500 40px 'Lora', 'Noto Sans Myanmar', Georgia, serif";
    const lines = wrapCanvasText(ctx, `“${quoteText}”`, 808);
    let y = 340;
    const lineHeight = 64;
    for (const line of lines.slice(0, 8)) {
      ctx.fillText(line, 136, y);
      y += lineHeight;
    }

    // Source
    ctx.fillStyle = "#8B6F47";
    ctx.font = "600 28px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText(`— ${sourceText}`, 136, Math.max(y + 44, 830));

    // Footer tagline
    ctx.fillStyle = "#5A635E";
    ctx.font = "400 22px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText(
      locale === "my"
        ? "မတူညီမှုများကြားမှ တူညီသော လူသားဆန်မှု"
        : "Shared Humanity Across Every Faith",
      136,
      945
    );

    const link = document.createElement("a");
    link.download = `agape-${entry.id}-${locale}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1.5 text-[11px] font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-[var(--sage-dark)]" />
            <span>{locale === "my" ? "ကူးယူပြီးပါပြီ" : "Copied"}</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3 text-[var(--sage)]" />
            <span>{locale === "my" ? "စာသားကူးယူရန်" : "Copy Quote"}</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleDownloadCard}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1.5 text-[11px] font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
      >
        <Download className="h-3 w-3 text-[var(--earth)]" />
        <span>{locale === "my" ? "ပုံအဖြစ်သိမ်းရန်" : "Share Card (PNG)"}</span>
      </button>
    </div>
  );
}
