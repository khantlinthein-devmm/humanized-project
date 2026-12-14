"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  Pause,
  Play,
  Search,
  Share2,
  Volume2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FAITH_NAMES, FaithId } from "@/data/teachings";
import {
  BIBLE_BOOKS,
  BUDDHIST_SUTTAS,
  GITA_CHAPTER_SUMMARIES_MY,
  GITA_CHAPTERS,
  QURAN_SURAHS,
} from "@/data/scriptureCatalog";
import type { ScriptureResponse, ScriptureVerseItem } from "@/app/api/scriptures/route";
import { VerseShareModal } from "@/components/VerseShareModal";
import { SkeletonCards } from "@/components/SkeletonCards";

const FAITH_TABS: FaithId[] = ["buddhism", "christianity", "islam", "hinduism"];

export function ScriptureReader({ initialFaith = "buddhism" }: { initialFaith?: FaithId }) {
  const { locale } = useLanguage();
  const [faith, setFaith] = useState<FaithId>(initialFaith);

  // Selectors
  const [surah, setSurah] = useState(1);
  const [bibleBook, setBibleBook] = useState("John");
  const [bibleChapter, setBibleChapter] = useState(1);
  const [sutta, setSutta] = useState("patthana-24");
  const [gitaChapter, setGitaChapter] = useState(12);
  const [gitaStart, setGitaStart] = useState(1);

  // Sidebar & search state
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [verseSearch, setVerseSearch] = useState("");
  const [fontScale, setFontScale] = useState<"sm" | "md" | "lg">("md");
  const [selectedVerse, setSelectedVerse] = useState<ScriptureVerseItem | null>(null);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingIdx(null);
  };

  useEffect(() => {
    stopAudio();
  }, [faith, surah, bibleBook, bibleChapter, sutta, gitaChapter]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const playVerseAt = (index: number, autoAdvance = false) => {
    if (!data || !data.items[index]?.audioUrl) return;
    if (playingIdx === index && audioRef.current) {
      stopAudio();
      return;
    }
    stopAudio();
    const audio = new Audio(data.items[index].audioUrl);
    audioRef.current = audio;
    setPlayingIdx(index);
    audio.onended = () => {
      if (autoAdvance && index + 1 < data.items.length && data.items[index + 1]?.audioUrl) {
        playVerseAt(index + 1, true);
      } else {
        setPlayingIdx(null);
        audioRef.current = null;
      }
    };
    audio.onerror = () => {
      setPlayingIdx(null);
      audioRef.current = null;
    };
    audio.play().catch(() => {
      setPlayingIdx(null);
    });
  };

  // Reader state
  const [data, setData] = useState<ScriptureResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeBibleBook = useMemo(
    () => BIBLE_BOOKS.find((b) => b.name === bibleBook) ?? BIBLE_BOOKS[0],
    [bibleBook]
  );

  useEffect(() => {
    setFaith(initialFaith);
  }, [initialFaith]);

  useEffect(() => {
    setSidebarSearch("");
  }, [faith]);

  useEffect(() => {
    let cancelled = false;

    async function loadScripture() {
      setLoading(true);
      setError("");
      setVerseSearch("");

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
    const q = verseSearch.trim().toLowerCase();
    if (!q) return data.items;
    return data.items.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.secondaryText?.toLowerCase().includes(q) ||
        item.original?.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q)
    );
  }, [data, verseSearch]);

  const sq = sidebarSearch.trim().toLowerCase();

  const filteredSuttas = useMemo(
    () =>
      BUDDHIST_SUTTAS.filter(
        (item) =>
          !sq ||
          item.title.my.toLowerCase().includes(sq) ||
          item.title.en.toLowerCase().includes(sq)
      ),
    [sq]
  );

  const filteredBibleBooks = useMemo(
    () =>
      BIBLE_BOOKS.filter(
        (b) =>
          !sq ||
          b.name.toLowerCase().includes(sq) ||
          b.my.toLowerCase().includes(sq)
      ),
    [sq]
  );

  const filteredSurahs = useMemo(
    () =>
      QURAN_SURAHS.filter(
        (s) =>
          !sq ||
          s.name.toLowerCase().includes(sq) ||
          String(s.number).includes(sq)
      ),
    [sq]
  );

  const filteredGitaChapters = useMemo(
    () =>
      GITA_CHAPTERS.filter((ch) => {
        if (!sq) return true;
        const summary = GITA_CHAPTER_SUMMARIES_MY[ch] || "";
        return String(ch).includes(sq) || summary.toLowerCase().includes(sq);
      }),
    [sq]
  );

  const sidebarTitle =
    faith === "buddhism"
      ? locale === "my"
        ? "ပဋ္ဌာန်း၊ ပရိတ်ကြီးနှင့် သုတ္တန်များ"
        : "Patthana, Paritta & Suttas"
      : faith === "christianity"
        ? locale === "my"
          ? "သမ္မာကျမ်းစာ (၆၆ စောင်)"
          : "Holy Bible (66 Books)"
        : faith === "islam"
          ? locale === "my"
            ? "ကုရ်အာန် (၁၁၄ စူရာဟ်)"
            : "Holy Quran (114 Surahs)"
          : locale === "my"
            ? "ဘဂဝါဒ်ဂီတာ (၁၈ ခန်း)"
            : "Bhagavad Gita (18 Chapters)";

  return (
    <div className="space-y-6">
      {/* Top Faith Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {FAITH_TABS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFaith(f)}
            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer sm:px-5 sm:py-2.5 sm:text-sm ${
              faith === f
                ? "bg-[var(--sage)] text-white shadow-sm"
                : "border border-[var(--border-warm)] bg-white text-[var(--navy)] hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            }`}
          >
            {FAITH_NAMES[f][locale]}
          </button>
        ))}
      </div>

      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="inline-flex w-full items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-white px-4 py-3 text-sm font-semibold text-[var(--navy)] shadow-xs cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[var(--sage)]" />
            <span>{sidebarTitle}</span>
          </span>
          {mobileSidebarOpen ? (
            <X className="h-4 w-4 text-[var(--text-muted)]" />
          ) : (
            <span className="text-xs font-medium text-[var(--sage-dark)]">
              {locale === "my" ? "စာရင်းဖွင့်ရန်" : "Open List"}
            </span>
          )}
        </button>
      </div>

      {/* Sidebar + Reading Pane */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Sidebar */}
        <aside
          className={`lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 ${
            mobileSidebarOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-4 shadow-xs">
            <h2 className="px-1 text-sm font-bold text-[var(--navy)]">
              {sidebarTitle}
            </h2>

            {/* Sidebar Filter */}
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder={locale === "my" ? "စာရင်းရှာရန်..." : "Search list..."}
                className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] py-2 pl-8 pr-3 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
              />
            </div>

            {/* Scrollable List */}
            <div className="mt-3 max-h-[60vh] space-y-1 overflow-y-auto pr-1">
              {faith === "buddhism" &&
                filteredSuttas.map((item) => {
                  const active = sutta === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSutta(item.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-[var(--sage)] text-white shadow-xs"
                          : "text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                      }`}
                    >
                      {item.title[locale]}
                    </button>
                  );
                })}

              {faith === "christianity" &&
                filteredBibleBooks.map((b) => {
                  const active = bibleBook === b.name;
                  return (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => {
                        setBibleBook(b.name);
                        setBibleChapter(1);
                        setMobileSidebarOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-[var(--sage)] text-white shadow-xs"
                          : "text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                      }`}
                    >
                      <span>{locale === "my" ? `${b.my} (${b.name})` : b.name}</span>
                      <span className={`text-[10px] ${active ? "text-white/80" : "text-[var(--text-muted)]"}`}>
                        {b.chapters}
                      </span>
                    </button>
                  );
                })}

              {faith === "islam" &&
                filteredSurahs.map((s) => {
                  const active = surah === s.number;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => {
                        setSurah(s.number);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full rounded-xl px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-[var(--sage)] text-white shadow-xs"
                          : "text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                      }`}
                    >
                      {s.number}. {s.name}
                    </button>
                  );
                })}

              {faith === "hinduism" &&
                filteredGitaChapters.map((ch) => {
                  const active = gitaChapter === ch;
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setGitaChapter(ch);
                        setGitaStart(1);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-[var(--sage)] text-white shadow-xs"
                          : "text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                      }`}
                    >
                      {locale === "my"
                        ? `အခန်း ${ch}`
                        : `Chapter ${ch}`}
                    </button>
                  );
                })}
            </div>
          </div>
        </aside>

        {/* Right Reading Pane */}
        <section className="lg:col-span-8 xl:col-span-9">
          <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-5 shadow-xs sm:p-8">
            {/* Bible Chapter Strip (scrollable on mobile so Psalms 150 doesn't push verses down) */}
            {faith === "christianity" && (
              <div className="mb-5 border-b border-[var(--border-warm)] pb-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--earth)]">
                    {locale === "my"
                      ? `${activeBibleBook.my} — အခန်းကြီး`
                      : `${activeBibleBook.name} — Chapter`}
                  </p>
                  <select
                    value={bibleChapter}
                    onChange={(e) => setBibleChapter(Number(e.target.value))}
                    aria-label="Select chapter"
                    className="rounded-lg border border-[var(--border-warm)] bg-[var(--bg-cream)] px-2.5 py-1 text-xs font-semibold text-[var(--navy)] sm:hidden"
                  >
                    {Array.from({ length: activeBibleBook.chapters }, (_, i) => i + 1).map(
                      (ch) => (
                        <option key={ch} value={ch}>
                          {locale === "my" ? `အခန်း ${ch}` : `Ch ${ch}`}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible">
                  {Array.from({ length: activeBibleBook.chapters }, (_, i) => i + 1).map(
                    (ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setBibleChapter(ch)}
                        className={`h-8 min-w-8 shrink-0 rounded-lg px-2 text-xs font-semibold transition cursor-pointer ${
                          bibleChapter === ch
                            ? "bg-[var(--navy)] text-white"
                            : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                        }`}
                      >
                        {ch}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}

            {loading ? (
              <div className="py-4">
                <SkeletonCards count={5} />
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
                {error}
              </div>
            ) : data ? (
              <div>
                <div className="flex flex-col gap-4 border-b border-[var(--border-warm)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--earth)]">
                      <BookOpen className="h-4 w-4 text-[var(--sage)]" />
                      <span>{data.source}</span>
                    </div>
                    <h2 className="mt-1.5 text-xl font-bold text-[var(--navy)] sm:text-2xl">
                      {data.title}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {data.subtitle}
                    </p>
                  </div>

                  {/* Verse Search & Font Size */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <div className="inline-flex items-center rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-0.5 text-[11px] font-semibold text-[var(--navy)]">
                      <button
                        type="button"
                        onClick={() =>
                          setFontScale((s) => (s === "lg" ? "md" : "sm"))
                        }
                        disabled={fontScale === "sm"}
                        className="rounded-lg px-2 py-1 hover:bg-white disabled:opacity-40 cursor-pointer"
                        aria-label="Decrease font size"
                      >
                        A-
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFontScale((s) => (s === "sm" ? "md" : "lg"))
                        }
                        disabled={fontScale === "lg"}
                        className="rounded-lg px-2 py-1 hover:bg-white disabled:opacity-40 cursor-pointer"
                        aria-label="Increase font size"
                      >
                        A+
                      </button>
                    </div>

                    <div className="relative flex-1 sm:w-48 sm:flex-none">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                      <input
                        type="text"
                        value={verseSearch}
                        onChange={(e) => setVerseSearch(e.target.value)}
                        placeholder={
                          locale === "my" ? "အခန်းထဲတွင် ရှာရန်..." : "Filter verses..."
                        }
                        className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] py-2 pl-8 pr-3 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                      />
                    </div>
                  </div>
                </div>

                {data.summaryMy && (
                  <p className="mt-4 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-3 text-xs leading-relaxed text-[var(--navy)] sm:text-sm">
                    {data.summaryMy}
                  </p>
                )}

                {data.items.some((it) => it.audioUrl) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--sage-soft)]/70 px-4 py-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--navy)]">
                      <Volume2 className="h-4 w-4 text-[var(--sage-dark)]" />
                      <span>
                        {locale === "my"
                          ? "စူရာဟ် အသံဖိုင် နားထောင်ရန် (Mishary Alafasy)"
                          : "Listen to Surah Recitation (Mishary Alafasy)"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        playingIdx !== null ? stopAudio() : playVerseAt(0, true)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] cursor-pointer"
                    >
                      {playingIdx !== null ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>{locale === "my" ? "ရပ်မည်" : "Stop Audio"}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>{locale === "my" ? "အစမှဖွင့်မည်" : "Play Surah"}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="mt-6 space-y-4">
                  {filteredItems.map((item, idx) => (
                    <div
                      key={`${idx}-${item.number}`}
                      className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/50 p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-2.5 sm:gap-3">
                        <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-[var(--sage-soft)] px-1.5 text-[11px] font-bold text-[var(--sage-dark)] sm:h-7 sm:min-w-7 sm:px-2 sm:text-xs">
                          {item.number}
                        </span>
                        <div className="min-w-0 flex-1 space-y-2 break-words">
                          {item.original && (
                            <p className="text-sm font-medium leading-relaxed text-[var(--earth)]">
                              {item.original}
                            </p>
                          )}
                          <p
                            className={`whitespace-pre-line leading-relaxed text-[var(--navy)] ${
                              fontScale === "lg"
                                ? "text-base sm:text-lg"
                                : fontScale === "sm"
                                  ? "text-xs sm:text-sm"
                                  : "text-sm sm:text-base"
                            }`}
                          >
                            {item.text}
                          </p>
                          {item.secondaryText && (
                            <p className="whitespace-pre-line text-xs leading-relaxed text-[var(--text-muted)]">
                              {item.secondaryText}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {item.audioUrl && (
                              <button
                                type="button"
                                onClick={() => playVerseAt(idx, false)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                                  playingIdx === idx
                                    ? "border-[var(--sage)] bg-[var(--sage)] text-white"
                                    : "border-[var(--border-warm)] bg-white text-[var(--navy)] hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
                                }`}
                              >
                                {playingIdx === idx ? (
                                  <>
                                    <Pause className="h-3 w-3" />
                                    <span>{locale === "my" ? "ရပ်ရန်" : "Pause"}</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-3 w-3 text-[var(--sage)]" />
                                    <span>{locale === "my" ? "အသံနားထောင်ရန်" : "Listen"}</span>
                                  </>
                                )}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedVerse(item)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-white px-3 py-1 text-[11px] font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
                            >
                              <Share2 className="h-3 w-3 text-[var(--sage)]" />
                              <span>
                                {locale === "my" ? "ကတ်ဖြင့်မျှဝေရန်" : "Share Card"}
                              </span>
                            </button>
                          </div>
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
                      {gitaStart}–{Math.min(gitaStart + 9, data.totalCount)} /{" "}
                      {data.totalCount}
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
        </section>
      </div>

      {selectedVerse && data && (
        <VerseShareModal
          verse={selectedVerse}
          chapterTitle={data.title}
          faith={faith}
          onClose={() => setSelectedVerse(null)}
        />
      )}
    </div>
  );
}
