"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Info, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_PROFILES } from "@/data/faiths";
import { FaithId } from "@/data/teachings";
import { BuddhistPracticeStudio } from "@/components/BuddhistPracticeStudio";
import { FaithInteractiveTools } from "@/components/FaithInteractiveTools";
import { InterfaithCalendar } from "@/components/InterfaithCalendar";

export default function FaithsPage() {
  const { locale, t } = useLanguage();
  const [selectedFaithId, setSelectedFaithId] = useState<FaithId>("buddhism");
  const [sectionTab, setSectionTab] = useState<"tools" | "overview">("tools");

  const activeFaith =
    FAITH_PROFILES.find((f) => f.id === selectedFaithId) ?? FAITH_PROFILES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {t.faithsPage.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.faithsPage.subtitle}
        </p>
      </div>

      {/* Faith Selector Tabs */}
      <div
        className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        role="tablist"
        aria-label={t.faithsPage.title}
      >
        {FAITH_PROFILES.map((faith) => {
          const isActive = faith.id === activeFaith.id;
          return (
            <button
              key={faith.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedFaithId(faith.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                isActive
                  ? "bg-[var(--sage)] text-white shadow-sm"
                  : "border border-[var(--border-warm)] bg-white text-[var(--navy)] hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
              }`}
            >
              {faith.name[locale]}
            </button>
          );
        })}
      </div>

      {/* Active Faith Detail Panel */}
      <div className="mt-8" role="tabpanel">
        <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-5 shadow-xs sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border-warm)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[var(--navy)]">
                {activeFaith.name[locale]}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--sage-dark)]">
                {activeFaith.subtitle[locale]}
              </p>
            </div>

            {/* Inner Quick Switcher: Interactive Tools vs Overview/Scriptures */}
            <div className="inline-flex rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setSectionTab("tools")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  sectionTab === "tools"
                    ? "bg-[var(--navy)] text-white shadow-xs"
                    : "text-[var(--navy)] hover:text-[var(--sage-dark)]"
                }`}
              >
                {locale === "my" ? "Tools & Counter များ" : "Interactive Tools"}
              </button>
              <button
                type="button"
                onClick={() => setSectionTab("overview")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  sectionTab === "overview"
                    ? "bg-[var(--navy)] text-white shadow-xs"
                    : "text-[var(--navy)] hover:text-[var(--sage-dark)]"
                }`}
              >
                {locale === "my" ? "အနှစ်ချုပ်နှင့် ကျမ်းဂန်များ" : "Overview & Scriptures"}
              </button>
            </div>
          </div>

          {sectionTab === "tools" ? (
            <div className="mt-2">
              {activeFaith.id === "buddhism" ? (
                <BuddhistPracticeStudio />
              ) : (
                <FaithInteractiveTools faithId={activeFaith.id} />
              )}
            </div>
          ) : (
            <>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {activeFaith.overview[locale]}
              </p>

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {/* Core Values & Respectful Note */}
                <div className="space-y-5 lg:col-span-1">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
                      {t.faithsPage.coreValuesLabel}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {activeFaith.coreValues[locale].map((value) => (
                        <li
                          key={value}
                          className="flex items-center gap-2 text-sm font-medium text-[var(--navy)]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--sage)]" />
                          <span>{value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--navy)]">
                      <Info className="h-3.5 w-3.5 text-[var(--sage)]" />
                      <span>{t.faithsPage.respectfulNoteLabel}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {activeFaith.respectfulNote[locale]}
                    </p>
                  </div>
                </div>

                {/* Practical Activities / Practices */}
                <div className="lg:col-span-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
                    {t.faithsPage.practicesLabel}
                  </h3>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
                    {activeFaith.practices.map((practice) => (
                      <div
                        key={practice.title.en}
                        className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/70 p-4"
                      >
                        <h4 className="text-sm font-semibold text-[var(--navy)]">
                          {practice.title[locale]}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {practice.description[locale]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sacred Scriptures & Key Texts */}
              <div className="mt-8 border-t border-[var(--border-warm)] pt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
                    <BookOpen className="h-4 w-4 text-[var(--sage)]" />
                    <span>
                      {locale === "my"
                        ? "အဓိက ကျမ်းဂန်များနှင့် ကောက်နုတ်ချက်များ"
                        : "Sacred Scriptures & Key Texts"}
                    </span>
                  </div>
                  <Link
                    href={`/scriptures?faith=${activeFaith.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[var(--sage-dark)]"
                  >
                    <span>
                      {locale === "my"
                        ? "ကျမ်းစာအပြည့်အစုံ ဖတ်ရှုရန်"
                        : "Open Full Scripture Reader"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {activeFaith.scriptures.map((scripture) => (
                    <article
                      key={scripture.title.en}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/60 p-5"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-[var(--navy)]">
                          {scripture.title[locale]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {scripture.summary[locale]}
                        </p>
                        <blockquote className="font-serif-quote mt-3 border-l-2 border-[var(--sage)] pl-3 text-xs leading-relaxed text-[var(--navy)] sm:text-sm">
                          “{scripture.verse[locale]}”
                        </blockquote>
                      </div>
                      <p className="mt-3 text-[11px] font-semibold text-[var(--earth)]">
                        — {scripture.reference[locale]}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      <InterfaithCalendar />

      {/* Future Expansion Note */}
      <div className="mt-12 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-6 text-center sm:p-8">
        <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--sage)] shadow-xs">
          <Sparkles className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--navy)]">
          {t.faithsPage.comingSoonTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
          {t.faithsPage.comingSoonDesc}
        </p>
      </div>
    </div>
  );
}
