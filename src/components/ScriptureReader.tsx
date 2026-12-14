"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Loader2, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_NAMES, FaithId } from "@/data/teachings";
import {
  BIBLE_BOOKS,
  BUDDHIST_SUTTAS,
  GITA_CHAPTERS,
  QURAN_SURAHS,
} from "@/data/scriptureCatalog";
import type { ScriptureResponse } from "@/app/api/scriptures/route";

const FAITH_TABS: FaithId[] = ["buddhism", "christianity", "islam", "hinduism"];

export function ScriptureReader({ initialFaith = "islam" }: { initialFaith?: FaithId }) {
  const { locale } = useLanguage();
  const [faith, setFaith] = useState<FaithId>(initialFaith);

  // Selectors
  const [surah, setSurah] = useState(1);
  const [bibleBook, setBibleBook] = useState("John");
  const [bibleChapter, setBibleChapter] = useState(1);
  const [sutta, setSutta] = useState("patthana-24");
  const [gitaChapter, setGitaChapter] = useState(1);
  const [gitaStart, setGitaStart] = useState(1);

  // Reader state
  const [data, setData] = useState<ScriptureResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const activeBibleBook = useMemo(
    () => BIBLE_BOOKS.find((b) => b.name === bibleBook) ?? BIBLE_BOOKS[0],
    [bibleBook]
  );

  useEffect(() => {
    setFaith(initialFaith);
  }, [initialFaith]);

  useEffect(() => {
    let cancelled = false;

    async function loadScripture() {
      setLoading(true);
      setError("");
      setSearchQuery("");

      const params = new URLSearchParams({ faith });
      if (faith === "islam") params.set("surah", String(surah));
      if (faith === "christianity") {
        params.set("book", bibleBook);
        params.set("chapter", String(bibleChapter));
      }
      if (faith === "buddhism") params.set("sutta", sutta);
      if (faith === "hinduism") {
        params.set("chapter", String(gitaChapter));
        params.set("start", String(gitaStart));
        params.set("limit", "10");
      }

      try {
        const res = await fetch(`/api/scriptures?${params.toString()}`);
        if (!res.ok) throw new Error("Fetch failed");
        const json = (await res.json()) as ScriptureResponse;
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) {
          setError(
            locale === "my"
              ? "ကျမ်းစာအချက်အလက်များ ခေါ်ယူရာတွင် အခက်အခဲရှိနေပါသည်။ ထပ်မံကြိုးစားကြည့်ပါ။"
              : "Could not load scripture text right now. Please try again."
          );
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadScripture();
    return () => {
      cancelled = true;
    };
  }, [faith, surah, bibleBook, bibleChapter, sutta, gitaChapter, gitaStart, locale]);

  const filteredItems = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data.items;
    return data.items.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.secondaryText?.toLowerCase().includes(q) ||
        item.original?.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Faith Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {FAITH_TABS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFaith(f)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
              faith === f
                ? "bg-[var(--sage)] text-white shadow-sm"
                : "border border-[var(--border-warm)] bg-white text-[var(--navy)] hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            }`}
          >
            {FAITH_NAMES[f][locale]}
          </button>
        ))}
      </div>

      {/* Controls Bar */}
      <div className="rounded-2xl border border-[var(--border-warm)] bg-white p-5 shadow-xs">
        <div className="grid gap-4 md:grid-cols-3 md:items-end">
          {/* Dynamic Faith Selectors */}
          <div className="md:col-span-2">
            {faith === "islam" && (
              <div>
                <label className="block text-xs font-semibold text-[var(--navy)]">
                  {locale === "my"
                    ? "ကုရ်အာန် စူရာဟ် ရွေးချယ်ရန် (၁၁၄ ပုဒ်)"
                    : "Select Surah (1–114)"}
                </label>
                <select
                  value={surah}
                  onChange={(e) => setSurah(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                >
                  {QURAN_SURAHS.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {s.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {faith === "christianity" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[var(--navy)]">
                    {locale === "my" ? "သမ္မာကျမ်းစာအုပ် (၆၆ စောင်)" : "Select Bible Book (66 Books)"}
                  </label>
                  <select
                    value={bibleBook}
                    onChange={(e) => {
                      setBibleBook(e.target.value);
                      setBibleChapter(1);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  >
                    {BIBLE_BOOKS.map((b) => (
                      <option key={b.name} value={b.name}>
                        {locale === "my" ? `${b.my} (${b.name})` : b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--navy)]">
                    {locale === "my" ? "အခန်းကြီး (Chapter)" : "Chapter"}
                  </label>
                  <select
                    value={bibleChapter}
                    onChange={(e) => setBibleChapter(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  >
                    {Array.from({ length: activeBibleBook.chapters }, (_, i) => i + 1).map(
                      (ch) => (
                        <option key={ch} value={ch}>
                          {locale === "my" ? `အခန်း ${ch}` : `Chapter ${ch}`}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
            )}

            {faith === "buddhism" && (
              <div>
                <label className="block text-xs font-semibold text-[var(--navy)]">
                  {locale === "my"
                    ? "တိပိဋက / ဓမ္မပဒ နှင့် သုတ္တန်များ (SuttaCentral)"
                    : "Select Tipitaka Discourse / Dhammapada"}
                </label>
                <select
                  value={sutta}
                  onChange={(e) => setSutta(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                >
                  {BUDDHIST_SUTTAS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title[locale]}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {faith === "hinduism" && (
              <div>
                <label className="block text-xs font-semibold text-[var(--navy)]">
                  {locale === "my"
                    ? "ဘဂဝါဒ်ဂီတာ အခန်း (Chapter 1–18)"
                    : "Select Bhagavad Gita Chapter (1–18)"}
                </label>
                <select
                  value={gitaChapter}
                  onChange={(e) => {
                    setGitaChapter(Number(e.target.value));
                    setGitaStart(1);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2.5 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                >
                  {GITA_CHAPTERS.map((ch) => (
                    <option key={ch} value={ch}>
                      {locale === "my" ? `အခန်း ${ch}` : `Chapter ${ch}`}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Search within chapter */}
          <div>
            <label className="block text-xs font-semibold text-[var(--navy)]">
              {locale === "my" ? "အခန်းထဲတွင် ရှာဖွေရန်" : "Search in this chapter"}
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={locale === "my" ? "စကားလုံး ရှာရန်..." : "Filter verses..."}
                className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] py-2.5 pl-9 pr-3 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-sm text-[var(--text-muted)]">
            <Loader2 className="h-7 w-7 animate-spin text-[var(--sage)]" />
            <p className="mt-3">
              {locale === "my" ? "ကျမ်းစာအခန်းကို ဖွင့်နေပါသည်..." : "Loading scripture chapter..."}
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
            {error}
          </div>
        ) : data ? (
          <div>
            <div className="border-b border-[var(--border-warm)] pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--earth)]">
                <BookOpen className="h-4 w-4 text-[var(--sage)]" />
                <span>{data.source}</span>
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-[var(--navy)] sm:text-2xl">
                {data.title}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{data.subtitle}</p>
              {data.summaryMy && (
                <p className="mt-3 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-3 text-xs leading-relaxed text-[var(--navy)] sm:text-sm">
                  {data.summaryMy}
                </p>
              )}
            </div>

            <div className="mt-6 space-y-4">
              {filteredItems.map((item, idx) => (
                <div
                  key={`${idx}-${item.number}`}
                  className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/50 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-[var(--sage-soft)] px-2 text-xs font-bold text-[var(--sage-dark)]">
                      {item.number}
                    </span>
                    <div className="flex-1 space-y-2">
                      {item.original && (
                        <p className="text-sm leading-relaxed text-[var(--earth)]">
                          {item.original}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed text-[var(--navy)] sm:text-base">
                        {item.text}
                      </p>
                      {item.secondaryText && (
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          {item.secondaryText}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination for Bhagavad Gita */}
            {faith === "hinduism" && data.totalCount && (
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-warm)] pt-4">
                <button
                  type="button"
                  disabled={gitaStart <= 1}
                  onClick={() => setGitaStart((s) => Math.max(1, s - 10))}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--navy)] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{locale === "my" ? "အရှေ့ ၁၀ ဂါထာ" : "Previous 10"}</span>
                </button>
                <span className="text-xs text-[var(--text-muted)]">
                  {gitaStart}–{Math.min(gitaStart + 9, data.totalCount)} / {data.totalCount}
                </span>
                <button
                  type="button"
                  disabled={gitaStart + 10 > data.totalCount}
                  onClick={() => setGitaStart((s) => s + 10)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--navy)] disabled:opacity-40 cursor-pointer"
                >
                  <span>{locale === "my" ? "နောက်ထပ် ၁၀ ဂါထာ" : "Next 10"}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
