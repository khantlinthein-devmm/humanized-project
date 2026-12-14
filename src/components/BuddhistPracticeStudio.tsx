"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Flame, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { playCalmBell } from "@/lib/calmBell";

interface PagodaItem {
  id: string;
  city: { my: string; en: string };
  name: { my: string; en: string };
  description: { my: string; en: string };
  image: string;
}

const PAGODAS: PagodaItem[] = [
  {
    id: "shwedagon",
    city: { my: "ရန်ကုန်", en: "Yangon" },
    name: {
      my: "ရွှေတိဂုံစေတီတော်မြတ်ကြီး",
      en: "Shwedagon Pagoda",
    },
    description: {
      my: "ရန်ကုန်မြို့ရှိ သမိုင်းဝင် ဘုရားစေတီတော်မြတ်ကြီးအား ငြိမ်းချမ်းစွာ အာရုံပြု ဖူးမြော်နိုင်ပါသည်။",
      en: "Pay respectful homage to Yangon's historic golden pagoda in quiet reflection.",
    },
    image: "/images/shwedagon-yangon.jpg",
  },
  {
    id: "mandalay",
    city: { my: "မန္တလေး", en: "Mandalay" },
    name: {
      my: "မန္တလေး ဘုရားစေတီတော်များ",
      en: "Mandalay Sacred Pagodas",
    },
    description: {
      my: "မန္တလေးမြို့၏ ငြိမ်းချမ်းသော ဘုရားစေတီပုထိုးတော်များကို အာရုံပြု၍ မေတ္တာပို့ ဖူးမြော်နိုင်ပါသည်။",
      en: "Reflect peacefully on Mandalay's sacred pagodas and offer wishes of loving-kindness.",
    },
    image: "/images/mandalay-pagoda.jpg",
  },
];

const TIMER_PRESETS = [
  { label: "1 min", seconds: 60 },
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
];

export function BuddhistPracticeStudio() {
  const { locale } = useLanguage();

  // Virtual Homage state
  const [offeredIds, setOfferedIds] = useState<Record<string, boolean>>({});

  // Mala 108 Beads state
  const [beadCount, setBeadCount] = useState(0);
  const [roundCount, setRoundCount] = useState(0);

  // Meditation Timer state
  const [duration, setDuration] = useState(180);
  const [remaining, setRemaining] = useState(180);
  const [running, setRunning] = useState(false);
  const [bellEnabled, setBellEnabled] = useState(true);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (bellEnabled) playCalmBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running, bellEnabled]);

  const handleOfferHomage = (id: string) => {
    setOfferedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleBeadTap = () => {
    if (beadCount + 1 >= 108) {
      setBeadCount(0);
      setRoundCount((r) => r + 1);
    } else {
      setBeadCount((b) => b + 1);
    }
  };

  const handleResetBeads = () => {
    setBeadCount(0);
    setRoundCount(0);
  };

  const handleSelectDuration = (secs: number) => {
    setRunning(false);
    setDuration(secs);
    setRemaining(secs);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formattedTime = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  // 8-second breathing cycle: 0-3s Inhale, 4-5s Hold, 6-7s Exhale
  const elapsed = duration - remaining;
  const breathCycle = elapsed % 8;
  const breathPhase =
    !running
      ? locale === "my"
        ? "စတင်ရန် အသင့်ဖြစ်ပါပြီ"
        : "Ready when you are"
      : breathCycle < 4
        ? locale === "my"
          ? "ဖြည်းညင်းစွာ အသက်ရှူသွင်းပါ"
          : "Breathe In Gently"
        : breathCycle < 5
          ? locale === "my"
            ? "ခေတ္တ သတိကပ်ပါ"
            : "Pause Mindfully"
          : locale === "my"
            ? "ဖြည်းညင်းစွာ ရှူထုတ်ပါ"
            : "Breathe Out Slowly";

  return (
    <div className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5 sm:p-6">
      <div className="mb-6 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-[var(--sage)]" />
        <h3 className="text-base font-bold text-[var(--navy)] sm:text-lg">
          {locale === "my"
            ? "လက်တွေ့ ဘုရားဖူးခြင်းနှင့် ငြိမ်းချမ်းမှု လေ့ကျင့်ခန်းများ (Interactive)"
            : "Interactive Visual Pilgrimage & Mindfulness Tools"}
        </h3>
      </div>

      {/* 1. Visual Pagoda Pilgrimage (Yangon & Mandalay) */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
          {locale === "my"
            ? "အွန်လိုင်း ဘုရားဖူး (ရန်ကုန် နှင့် မန္တလေး)"
            : "Visual Pagoda Homage (Yangon & Mandalay)"}
        </h4>
        <div className="mt-3 grid gap-5 md:grid-cols-2">
          {PAGODAS.map((pagoda) => {
            const offered = !!offeredIds[pagoda.id];
            return (
              <div
                key={pagoda.id}
                className="overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-white shadow-xs"
              >
                <div className="relative h-52 w-full bg-[var(--bg-sand)]">
                  <Image
                    src={pagoda.image}
                    alt={pagoda.name[locale]}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--navy)] backdrop-blur-xs">
                    {pagoda.city[locale]}
                  </span>
                </div>
                <div className="p-4">
                  <h5 className="text-base font-semibold text-[var(--navy)]">
                    {pagoda.name[locale]}
                  </h5>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {pagoda.description[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOfferHomage(pagoda.id)}
                    className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      offered
                        ? "bg-[var(--sage-soft)] text-[var(--sage-dark)] border border-[var(--sage)]/30"
                        : "bg-[var(--sage)] text-white hover:bg-[var(--sage-dark)]"
                    }`}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>
                      {offered
                        ? locale === "my"
                          ? "ဆီမီးနှင့် မေတ္တာ ပူဇော်ပြီးပါပြီ (သာဓု)"
                          : "Light & Goodwill Offered"
                        : locale === "my"
                          ? "ဆီမီးပူဇော်၍ ဖူးမြော်မည်"
                          : "Offer Light & Pay Homage"}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Mala Counter & Meditation Timer */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {/* Mala 108 Beads */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5">
          <div>
            <h4 className="text-sm font-bold text-[var(--navy)]">
              {locale === "my"
                ? "ပုတီးစိပ် လေ့ကျင့်ခန်း (၁၀၈ လုံး)"
                : "Digital Mala Beads (108 Counter)"}
            </h4>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {locale === "my"
                ? "နှိပ်တိုင်း ပုတီးတစ်လုံးစီ စိပ်၍ မေတ္တာပွားပါ (ဥပမာ - 'သတ္တဝါအားလုံး ငြိမ်းချမ်းပါစေ')။"
                : "Tap once per bead while repeating a calm intention (e.g., 'May all beings be at peace')."}
            </p>
          </div>

          <div className="my-5 flex flex-col items-center">
            <button
              type="button"
              onClick={handleBeadTap}
              className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--navy)] shadow-sm transition active:scale-95 hover:bg-[var(--sage)] hover:text-white cursor-pointer"
              aria-label={locale === "my" ? "ပုတီးတစ်လုံးစိပ်ရန်" : "Count one bead"}
            >
              <span className="text-2xl font-bold">{beadCount}</span>
              <span className="text-[11px] opacity-80">/ 108</span>
            </button>
            <p className="mt-3 text-xs font-medium text-[var(--earth)]">
              {locale === "my"
                ? `ပြီးစီးသော အပတ်ရေ: ${roundCount}`
                : `Completed Rounds: ${roundCount}`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetBeads}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-medium text-[var(--navy)] transition hover:bg-[var(--sage-soft)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{locale === "my" ? "ပြန်စမည်" : "Reset"}</span>
          </button>
        </div>

        {/* Guided Meditation Timer */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-[var(--navy)]">
                {locale === "my"
                  ? "တရားထိုင် အသက်ရှူ လေ့ကျင့်ခန်း (Meditation Timer)"
                  : "Guided Breathing & Meditation Timer"}
              </h4>
              <button
                type="button"
                onClick={() => {
                  const next = !bellEnabled;
                  setBellEnabled(next);
                  if (next) playCalmBell();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-2.5 py-1 text-[10px] font-semibold text-[var(--navy)] cursor-pointer"
                title={locale === "my" ? "ခေါင်းလောင်းသံ ဖွင့်/ပိတ်" : "Toggle completion bell"}
              >
                {bellEnabled ? (
                  <Volume2 className="h-3 w-3 text-[var(--sage)]" />
                ) : (
                  <VolumeX className="h-3 w-3 text-[var(--text-muted)]" />
                )}
                <span>{bellEnabled ? (locale === "my" ? "အသံဖွင့်" : "Bell") : (locale === "my" ? "အသံပိတ်" : "Muted")}</span>
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset.seconds}
                  type="button"
                  onClick={() => handleSelectDuration(preset.seconds)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    duration === preset.seconds
                      ? "bg-[var(--navy)] text-white"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="my-5 flex flex-col items-center text-center">
            <div
              className={`flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[var(--sage)] bg-[var(--bg-cream)] transition-transform duration-1000 ${
                running && breathCycle < 4 ? "scale-105 bg-[var(--sage-soft)]" : "scale-100"
              }`}
            >
              <span className="text-xl font-bold tabular-nums text-[var(--navy)]">
                {formattedTime}
              </span>
            </div>
            <p className="mt-3 text-xs font-semibold text-[var(--sage-dark)]">
              {breathPhase}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>{locale === "my" ? "ခေတ္တရပ်" : "Pause"}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>{locale === "my" ? "စတင်မည်" : "Start"}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleSelectDuration(duration)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-medium text-[var(--navy)] transition hover:bg-[var(--sage-soft)] cursor-pointer"
              aria-label={locale === "my" ? "အချိန်ပြန်စရန်" : "Reset timer"}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
