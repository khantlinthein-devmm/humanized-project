"use client";

import React, { useState } from "react";
import { Check, ClipboardList, Copy, MessageCircleQuestion } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FACILITATOR_AGENDA, ICEBREAKER_QUESTIONS } from "@/data/facilitator";

export function FacilitatorKit() {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyKit = async () => {
    const agendaText = FACILITATOR_AGENDA.map(
      (s) => `- [${s.duration}] ${s.title[locale]}: ${s.detail[locale]}`
    ).join("\n");
    const questionsText = ICEBREAKER_QUESTIONS.map(
      (q, i) => `${i + 1}. ${q[locale]}`
    ).join("\n");

    const fullText = `Agape — Interfaith Dialogue Facilitator Kit (60 min)\n\n${agendaText}\n\nIcebreaker Questions:\n${questionsText}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <section className="mt-12 rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sand)] text-[var(--earth)]">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--navy)]">
              {locale === "my"
                ? "တွေ့ဆုံဆွေးနွေးပွဲ လမ်းညွှန် (Dialogue Facilitator Kit)"
                : "Dialogue Facilitator Kit (60-Min Session)"}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {locale === "my"
                ? "Community Makers များအနေဖြင့် ဘာသာပေါင်းစုံ တွေ့ဆုံဆွေးနွေးပွဲတစ်ခု စီစဉ်ရာတွင် အသင့်ယူသုံးနိုင်သော အစီအစဉ်။"
                : "A ready-to-use 60-minute outline for hosting a respectful interfaith listening circle."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyKit}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--sage-dark)]" />
              <span>{locale === "my" ? "လမ်းညွှန်ကူးယူပြီးပါပြီ" : "Kit Copied"}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--sage)]" />
              <span>{locale === "my" ? "လမ်းညွှန်အပြည့်အစုံ ကူးယူရန်" : "Copy Facilitator Kit"}</span>
            </>
          )}
        </button>
      </div>

      {/* 4-Step Agenda */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {FACILITATOR_AGENDA.map((step) => (
          <div
            key={step.title.en}
            className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5"
          >
            <span className="inline-block rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
              {step.duration}
            </span>
            <h3 className="mt-2 text-sm font-bold text-[var(--navy)]">
              {step.title[locale]}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {step.detail[locale]}
            </p>
          </div>
        ))}
      </div>

      {/* Icebreaker Questions */}
      <div className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)]/70 p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
          <MessageCircleQuestion className="h-4 w-4" />
          <span>
            {locale === "my"
              ? "စကားဝိုင်းစတင်ရန် မေးခွန်းနမူနာများ (Icebreakers)"
              : "Suggested Icebreaker Questions"}
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {ICEBREAKER_QUESTIONS.map((q) => (
            <li
              key={q.en}
              className="rounded-xl border border-[var(--border-warm)] bg-white px-4 py-3 text-xs leading-relaxed text-[var(--navy)] sm:text-sm"
            >
              “{q[locale]}”
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
