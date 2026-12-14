"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  Library,
  Mail,
  MessageSquareHeart,
  RefreshCw,
  Sparkles,
} from "lucide-react";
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

  const highlights = [
    {
      value: "4",
      label: locale === "my" ? "အဓိက ဘာသာတရားများ" : "World Faith Traditions",
    },
    {
      value: "32+",
      label: locale === "my" ? "တူညီသော ကျမ်းဂန်အဆုံးအမများ" : "Verified Common Teachings",
    },
    {
      value: locale === "my" ? "အပြည့်အစုံ" : "Full",
      label: locale === "my" ? "ပဋ္ဌာန်း၊ ကျမ်းစာ ဖတ်ရှုရန်" : "Scriptures & Patthana Reader",
    },
    {
      value: "Live",
      label: locale === "my" ? "အပြန်အလှန် ဆွေးနွေးခန်း" : "Community Dialogue Forum",
    },
  ];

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
      href: "/scriptures",
      icon: Library,
      title:
        locale === "my"
          ? "ကျမ်းစာအပြည့်အစုံ ဖတ်ရှုရန်"
          : "Full Scripture Reader",
      desc:
        locale === "my"
          ? "ပဋ္ဌာန်း ၂၄ ပစ္စည်း၊ ပရိတ်ကြီး၊ သမ္မာကျမ်းစာ (၆၆ စောင်)၊ ကုရ်အာန် (၁၁၄ စူရာဟ်) နှင့် ဘဂဝါဒ်ဂီတာတို့ကို Sidebar ဖြင့် ဖတ်ရှုပါ။"
          : "Read Patthana 24 Paccaya, Paritta Suttas, Holy Bible (66 books), Holy Quran (114 surahs), and Bhagavad Gita in a calm sidebar reader.",
    },
    {
      href: "/forum",
      icon: MessageSquareHeart,
      title:
        locale === "my"
          ? "အပြန်အလှန် ဆွေးနွေးခန်း (Forum)"
          : "Community Dialogue Forum",
      desc:
        locale === "my"
          ? "မတူညီသော ယုံကြည်မှုများအကြား လေးစားစွာ မေးမြန်းဖလှယ်ပြီး ပရဟိတလှုပ်ရှားမှုများ အတူတကွ စီစဉ်ပါ။"
          : "Ask respectful questions, reflect on shared wisdom, and coordinate interfaith community initiatives together.",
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
        {/* Soft ambient radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[var(--sage)]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-[var(--earth)]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24 animate-fade-up">
          <div className="mx-auto mb-5 relative h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--border-warm)] bg-white shadow-sm">
            <Image
              src="/logo.png"
              alt="Agape Emblem"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-white/90 px-4 py-1.5 text-xs font-medium text-[var(--sage-dark)] shadow-xs backdrop-blur-xs">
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

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/teachings"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--sage)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--sage-dark)]"
            >
              <span>{t.home.ctaTeachings}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/scriptures"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-white px-6 py-3 text-sm font-semibold text-[var(--navy)] shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            >
              <Library className="h-4 w-4 text-[var(--sage)]" />
              <span>
                {locale === "my" ? "ကျမ်းစာများ ဖတ်ရှုရန်" : "Read Scriptures"}
              </span>
            </Link>
            <Link
              href="/forum"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-white px-6 py-3 text-sm font-semibold text-[var(--navy)] shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            >
              <MessageSquareHeart className="h-4 w-4 text-[var(--earth)]" />
              <span>{locale === "my" ? "ဆွေးနွေးခန်း ဝင်ရန်" : "Join Forum"}</span>
            </Link>
          </div>

          {/* Highlights Strip */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--border-warm)] bg-white/80 px-4 py-4 backdrop-blur-xs shadow-xs"
              >
                <p className="text-xl font-bold text-[var(--sage-dark)] sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[var(--text-muted)] sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Quote Section */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-[0_8px_30px_-12px_rgba(36,52,71,0.1)] sm:p-10">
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

      {/* Explore Cards (6-Card Grid) */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[var(--navy)] sm:text-3xl">
            {t.home.exploreTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            {t.home.exploreSubtitle}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillarCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-6 shadow-[0_4px_20px_-10px_rgba(36,52,71,0.08)] transition duration-200 hover:-translate-y-1 hover:border-[var(--sage)] hover:shadow-[0_12px_28px_-10px_rgba(79,111,82,0.18)]"
              >
                <div>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage-dark)] transition-colors group-hover:bg-[var(--sage)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--navy)] group-hover:text-[var(--sage-dark)] transition-colors sm:text-lg">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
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
