"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, Mail, RefreshCw, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_NAMES, TEACHINGS, TOPICS } from "@/data/teachings";

export default function HomePage() {
  const { locale, t } = useLanguage();

  const initialIndex = useMemo(() => {
    const now = new Date();
    const daySeed = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
    return daySeed % TEACHINGS.length;
  }, []);

  const [quoteIdx, setQuoteIdx] = useState(initialIndex);
  const dailyQuote = TEACHINGS[quoteIdx];

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % TEACHINGS.length);
  };

  const pillarCards = [
    {
      href: "/teachings",
      icon: BookOpen,
      title: t.home.cards.teachingsTitle,
      desc: t.home.cards.teachingsDesc,
    },
    {
      href: "/faiths",
      icon: Compass,
      title: t.home.cards.faithsTitle,
      desc: t.home.cards.faithsDesc,
    },
    {
      href: "/about",
      icon: HeartHandshake,
      title: t.home.cards.aboutTitle,
      desc: t.home.cards.aboutDesc,
    },
    {
      href: "/join",
      icon: Mail,
      title: t.home.cards.joinTitle,
      desc: t.home.cards.joinDesc,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-warm)] bg-gradient-to-b from-[var(--bg-cream)] via-[var(--bg-cream)] to-[var(--bg-sand)]">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--sage-dark)] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[var(--earth)]" />
            <span>{t.home.heroBadge}</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-2xl font-bold leading-snug tracking-tight text-[var(--navy)] sm:text-4xl sm:leading-tight">
            <span className="block text-[var(--navy)]">{t.home.coreMessageLine1}</span>
            <span className="mt-3 block text-[var(--sage-dark)]">
              {t.home.coreMessageLine2}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {t.home.missionSummary}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/teachings"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--sage)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sage-dark)]"
            >
              <span>{t.home.ctaTeachings}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/faiths"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-white px-6 py-3 text-sm font-semibold text-[var(--navy)] shadow-xs transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            >
              <span>{t.home.ctaFaiths}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Quote Section */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--sage-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--sage-dark)]">
              {t.home.dailyQuoteLabel}
            </span>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1 font-medium text-[var(--navy)]">
                {FAITH_NAMES[dailyQuote.faith][locale]}
              </span>
              <span className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1 font-medium text-[var(--earth)]">
                {TOPICS[dailyQuote.topic].label[locale]}
              </span>
            </div>
          </div>

          <blockquote className="font-serif-quote mt-6 text-lg leading-relaxed text-[var(--navy)] sm:text-2xl sm:leading-relaxed">
            “{dailyQuote.quote[locale]}”
          </blockquote>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-warm)] pt-5">
            <div>
              <p className="text-sm font-semibold text-[var(--sage-dark)]">
                — {dailyQuote.source[locale]}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {dailyQuote.reflection[locale]}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextQuote}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[var(--sage)]" />
              <span>{t.home.nextQuoteBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Explore Cards */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[var(--navy)] sm:text-3xl">
            {t.home.exploreTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            {t.home.exploreSubtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {pillarCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--sage)] hover:shadow-md"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--navy)] group-hover:text-[var(--sage-dark)] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sage)]">
                  <span>{locale === "my" ? "ဆက်လက်ကြည့်ရှုရန်" : "Explore"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
