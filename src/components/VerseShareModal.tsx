"use client";

import React, { useState } from "react";
import { Check, Copy, Download, Share2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_NAMES, FaithId } from "@/data/teachings";
import type { ScriptureVerseItem } from "@/app/api/scriptures/route";

type CardThemeId = "cream" | "navy" | "sand";

const CARD_THEMES: Record<
  CardThemeId,
  {
    label: { my: string; en: string };
    bg: string;
    cardBg: string;
    border: string;
    accent: string;
    titleColor: string;
    textColor: string;
    mutedColor: string;
    previewClass: string;
  }
> = {
  cream: {
    label: { my: "Cream & Sage", en: "Cream & Sage" },
    bg: "#FAF8F4",
    cardBg: "#FFFFFF",
    border: "#E4DDD0",
    accent: "#4F6F52",
    titleColor: "#243447",
    textColor: "#243447",
    mutedColor: "#8B6F47",
    previewClass: "bg-[#FAF8F4] text-[#243447] border-[#E4DDD0]",
  },
  navy: {
    label: { my: "Warm Navy", en: "Warm Navy" },
    bg: "#1E2B3A",
    cardBg: "#243447",
    border: "#384B61",
    accent: "#8FB996",
    titleColor: "#FAF8F4",
    textColor: "#F2EDE3",
    mutedColor: "#D6C5A9",
    previewClass: "bg-[#243447] text-[#FAF8F4] border-[#384B61]",
  },
  sand: {
    label: { my: "Soft Sand", en: "Soft Sand" },
    bg: "#EFE7D8",
    cardBg: "#FAF8F4",
    border: "#D8CBB4",
    accent: "#8B6F47",
    titleColor: "#243447",
    textColor: "#2A302D",
    mutedColor: "#4F6F52",
    previewClass: "bg-[#EFE7D8] text-[#243447] border-[#D8CBB4]",
  },
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\n+/);
  const allLines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(" ");
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        allLines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) allLines.push(current);
  }
  return allLines;
}

export function VerseShareModal({
  verse,
  chapterTitle,
  faith,
  onClose,
}: {
  verse: ScriptureVerseItem;
  chapterTitle: string;
  faith: FaithId;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const [themeId, setThemeId] = useState<CardThemeId>("cream");
  const [includeOriginal, setIncludeOriginal] = useState(Boolean(verse.original));
  const [copied, setCopied] = useState(false);

  const theme = CARD_THEMES[themeId];
  const faithLabel = FAITH_NAMES[faith][locale];
  const referenceLabel = `${chapterTitle} • ${locale === "my" ? "အပိုဒ်" : "Verse"} ${verse.number}`;

  const handleCopyText = async () => {
    const parts = [
      includeOriginal && verse.original ? verse.original : "",
      `“${verse.text}”`,
      `— ${referenceLabel} (${faithLabel})`,
      "Agape | Shared Humanity Across Every Faith",
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(parts.join("\n\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Outer background
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, 1080, 1080);

    // Inner card
    ctx.fillStyle = theme.cardBg;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(68, 68, 944, 944, 36);
    ctx.fill();
    ctx.stroke();

    // Top accent bar
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.roundRect(68, 68, 944, 18, [36, 36, 0, 0]);
    ctx.fill();

    // Brand & Faith
    ctx.fillStyle = theme.titleColor;
    ctx.font = "bold 36px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText("Agape", 132, 165);

    ctx.fillStyle = theme.accent;
    ctx.font = "600 26px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText(faithLabel, 132, 215);

    let y = 290;

    // Optional original text (Pali / Arabic / Sanskrit)
    if (includeOriginal && verse.original) {
      ctx.fillStyle = theme.mutedColor;
      ctx.font = "500 28px 'Noto Sans Myanmar', 'Plus Jakarta Sans', sans-serif";
      const origLines = wrapText(ctx, verse.original, 816).slice(0, 4);
      for (const line of origLines) {
        ctx.fillText(line, 132, y);
        y += 44;
      }
      y += 24;
    }

    // Main verse text
    ctx.fillStyle = theme.textColor;
    const mainFontSize = verse.text.length > 260 ? 30 : 38;
    const mainLineHeight = verse.text.length > 260 ? 50 : 60;
    ctx.font = `500 ${mainFontSize}px 'Lora', 'Noto Sans Myanmar', Georgia, serif`;
    const mainLines = wrapText(ctx, `“${verse.text}”`, 816).slice(0, 9);
    for (const line of mainLines) {
      ctx.fillText(line, 132, y);
      y += mainLineHeight;
    }

    // Reference
    ctx.fillStyle = theme.mutedColor;
    ctx.font = "600 24px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    const refLines = wrapText(ctx, `— ${referenceLabel}`, 816).slice(0, 2);
    let refY = Math.max(y + 32, 845);
    for (const rLine of refLines) {
      ctx.fillText(rLine, 132, refY);
      refY += 34;
    }

    // Footer tagline
    ctx.fillStyle = theme.accent;
    ctx.font = "500 21px 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif";
    ctx.fillText(
      locale === "my"
        ? "agape-foundation-ten.vercel.app • မတူညီမှုများကြားမှ တူညီသော လူသားဆန်မှု"
        : "agape-foundation-ten.vercel.app • Shared Humanity Across Every Faith",
      132,
      958
    );

    const link = document.createElement("a");
    link.download = `agape-${faith}-verse-${verse.number}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Agape — ${referenceLabel}`,
          text: `“${verse.text}” — ${referenceLabel}`,
          url: window.location.href,
        });
      } catch {
        // User cancelled native share
      }
    } else {
      handleCopyText();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-4">
          <h3 className="text-base font-bold text-[var(--navy)]">
            {locale === "my"
              ? "ကျမ်းပိုဒ် Share Card ဖန်တီးရန်"
              : "Share Scripture Verse Card"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Theme Picker */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setThemeId(id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  themeId === id
                    ? "bg-[var(--sage)] text-white"
                    : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)]"
                }`}
              >
                {CARD_THEMES[id].label[locale]}
              </button>
            ))}
          </div>

          {verse.original && (
            <label className="inline-flex items-center gap-2 text-xs text-[var(--navy)] cursor-pointer">
              <input
                type="checkbox"
                checked={includeOriginal}
                onChange={(e) => setIncludeOriginal(e.target.checked)}
                className="accent-[var(--sage)]"
              />
              <span>{locale === "my" ? "မူရင်းပါဠိ/ဘာသာ ပါဝင်မည်" : "Include original"}</span>
            </label>
          )}
        </div>

        {/* Live Card Preview */}
        <div
          className={`mt-5 rounded-2xl border-2 p-6 shadow-inner transition-colors ${theme.previewClass}`}
        >
          <div className="flex items-center justify-between text-xs font-bold opacity-85">
            <span>Agape</span>
            <span>{faithLabel}</span>
          </div>

          {includeOriginal && verse.original && (
            <p className="mt-4 text-xs leading-relaxed opacity-80 line-clamp-3">
              {verse.original}
            </p>
          )}

          <blockquote className="font-serif-quote mt-3 text-base leading-relaxed sm:text-lg line-clamp-6">
            “{verse.text}”
          </blockquote>

          <p className="mt-5 text-xs font-semibold opacity-75">
            — {referenceLabel}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--sage)] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[var(--sage-dark)] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              {locale === "my" ? "PNG ကတ်အဖြစ် သိမ်းမည်" : "Download PNG Card"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--sage-soft)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[var(--sage-dark)]" />
                <span>{locale === "my" ? "ကူးယူပြီး" : "Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[var(--sage)]" />
                <span>{locale === "my" ? "စာသားကူးမည်" : "Copy Text"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-xs font-semibold text-[var(--navy)] hover:bg-[var(--sage-soft)] cursor-pointer"
            aria-label="Share"
          >
            <Share2 className="h-4 w-4 text-[var(--earth)]" />
          </button>
        </div>
      </div>
    </div>
  );
}
