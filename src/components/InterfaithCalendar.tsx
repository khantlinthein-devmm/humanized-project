"use client";

import React, { useState } from "react";
import { Calendar, Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SACRED_DAYS } from "@/data/calendar";
import { FAITH_NAMES, FaithId } from "@/data/teachings";

const FAITH_FILTERS: (FaithId | "all")[] = [
  "all",
  "buddhism",
  "christianity",
  "islam",
  "hinduism",
];

export function InterfaithCalendar() {
  const { locale } = useLanguage();
  const [filter, setFilter] = useState<FaithId | "all">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleDays =
    filter === "all"
      ? SACRED_DAYS
      : SACRED_DAYS.filter((d) => d.faith === filter);

  const handleCopyGreeting = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <section className="mt-14 rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
            <Calendar className="h-4 w-4 text-[var(--sage)]" />
            <span>
              {locale === "my" ? "Community Makers Toolkit" : "Community Makers Toolkit"}
            </span>
          </div>
          <h2 className="mt-1 text-2xl font-bold text-[var(--navy)]">
            {locale === "my"
              ? "ဘာသာပေါင်းစုံ နေ့ထူးနေ့မြတ် ပြက္ခဒိန် (Interfaith Calendar)"
              : "Shared Calendar of Sacred Days"}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {locale === "my"
              ? "ပွဲစီစဉ်သူများ ရက်မတိုက်စေရန်နှင့် မိတ်ဆွေများထံ ဂုဏ်ပြုနှုတ်ဆက်စာ ပေးပို့နိုင်ရန်။"
              : "Plan inclusive community events and copy warm greetings to celebrate with neighbors."}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FAITH_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                filter === f
                  ? "bg-[var(--navy)] text-white"
                  : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
              }`}
            >
              {f === "all"
                ? locale === "my"
                  ? "အားလုံး"
                  : "All"
                : FAITH_NAMES[f][locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visibleDays.map((day) => (
          <div
            key={day.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/60 p-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
                  {FAITH_NAMES[day.faith][locale]}
                </span>
                <span className="text-[11px] font-medium text-[var(--earth)]">
                  {day.timing[locale]}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-bold text-[var(--navy)]">
                {day.name[locale]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {day.meaning[locale]}
              </p>
            </div>

            <div className="mt-4 border-t border-[var(--border-warm)] pt-3">
              <p className="text-[11px] italic text-[var(--navy)]">
                “{day.greeting[locale]}”
              </p>
              <button
                type="button"
                onClick={() => handleCopyGreeting(day.id, day.greeting[locale])}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-white px-3 py-1.5 text-[11px] font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
              >
                {copiedId === day.id ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--sage-dark)]" />
                    <span>{locale === "my" ? "ကူးယူပြီးပါပြီ" : "Greeting Copied"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[var(--sage)]" />
                    <span>{locale === "my" ? "နှုတ်ဆက်စာ ကူးယူရန်" : "Copy Greeting"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
