"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Flame, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FaithId } from "@/data/teachings";
import { playCalmBell } from "@/lib/calmBell";

export function FaithInteractiveTools({ faithId }: { faithId: FaithId }) {
  const { locale } = useLanguage();

  // Christianity: Gratitude & Prayer Reflection
  const [litCandle, setLitCandle] = useState(false);
  const [gratitudeNote, setGratitudeNote] = useState("");

  // Islam: Digital Tasbih (33 / 99)
  const [tasbihTarget, setTasbihTarget] = useState<33 | 99>(33);
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihRounds, setTasbihRounds] = useState(0);
  const [tasbihPhraseIdx, setTasbihPhraseIdx] = useState(0);

  // Hinduism: Shanti Breath Timer
  const [shantiRunning, setShantiRunning] = useState(false);
  const [shantiSecs, setShantiSecs] = useState(60);

  useEffect(() => {
    if (!shantiRunning) return;
    const id = window.setInterval(() => {
      setShantiSecs((prev) => {
        if (prev <= 1) {
          setShantiRunning(false);
          playCalmBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [shantiRunning]);

  if (faithId === "christianity") {
    return (
      <div className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--sage)]" />
          <h3 className="text-base font-bold text-[var(--navy)]">
            {locale === "my"
              ? "နေ့စဉ် ကျေးဇူးတော်နှင့် ငြိမ်းချမ်းရေး ဆုတောင်း (Interactive)"
              : "Daily Gratitude & Peace Prayer Reflection"}
          </h3>
        </div>
        <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] sm:h-56">
          <Image
            src="/images/christian-chapel.jpg"
            alt={locale === "my" ? "ငြိမ်းချမ်းသော ခရစ်ယာန် ဘုရားကျောင်း" : "Serene Christian Chapel"}
            fill
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--navy)] backdrop-blur-xs">
            {locale === "my" ? "တိတ်ဆိတ်ငြိမ်းချမ်းသော ဆုတောင်းရာနေရာ" : "Quiet Sanctuary of Grace"}
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-warm)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--earth)]">
              {locale === "my" ? "ကျေးဇူးတင်စရာ တစ်ခု မှတ်သားရန်" : "Gratitude Reflection"}
            </p>
            <textarea
              rows={3}
              value={gratitudeNote}
              onChange={(e) => setGratitudeNote(e.target.value)}
              placeholder={
                locale === "my"
                  ? "ယနေ့ ကျေးဇူးတင်မိသော အရာတစ်ခု သို့မဟုတ် အိမ်နီးချင်းအတွက် ဆုတောင်းစကား..."
                  : "Write one thing you are grateful for today, or a quiet prayer for your neighbors..."
              }
              className="mt-3 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-3 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)] focus:bg-white"
            />
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-warm)] bg-white p-5 text-center">
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {locale === "my"
                ? "“ငြိမ်းချမ်းရေးကို ဖန်တီးတတ်သော သူတို့သည် မင်္ဂလာရှိကြ၏။” (ရှင်မဿဲ ၅:၉)"
                : "“Blessed are the peacemakers, for they will be called children of God.” (Matthew 5:9)"}
            </p>
            <button
              type="button"
              onClick={() => setLitCandle((prev) => !prev)}
              className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                litCandle
                  ? "border border-[var(--sage)]/30 bg-[var(--sage-soft)] text-[var(--sage-dark)]"
                  : "bg-[var(--sage)] text-white hover:bg-[var(--sage-dark)]"
              }`}
            >
              <Flame className="h-4 w-4" />
              <span>
                {litCandle
                  ? locale === "my"
                    ? "ငြိမ်းချမ်းရေး ဖယောင်းတိုင် ထွန်းညှိပြီးပါပြီ"
                    : "Peace Candle Lit"
                  : locale === "my"
                    ? "ငြိမ်းချမ်းရေး ဖယောင်းတိုင် ထွန်းညှိမည်"
                    : "Light a Candle for Peace"}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (faithId === "islam") {
    const phrases = [
      { my: "SubhanAllah (အလ္လာဟ်အရှင်မြတ် သန့်ရှင်းစင်ကြယ်တော်မူ၏)", en: "SubhanAllah (Glory be to God)" },
      { my: "Alhamdulillah (ချီးမွမ်းခြင်းအပေါင်းသည် အလ္လာဟ်အရှင်မြတ်အတွက်)", en: "Alhamdulillah (All praise is due to God)" },
      { my: "Assalamu Alaikum (သင့်အပေါ် ငြိမ်းချမ်းမှု ရှိပါစေ)", en: "Assalamu Alaikum (Peace be upon you)" },
    ];

    const handleTap = () => {
      if (tasbihCount + 1 >= tasbihTarget) {
        setTasbihCount(0);
        setTasbihRounds((r) => r + 1);
      } else {
        setTasbihCount((c) => c + 1);
      }
    };

    return (
      <div className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--sage)]" />
          <h3 className="text-base font-bold text-[var(--navy)]">
            {locale === "my"
              ? "ဒစ်ဂျစ်တယ် တစ်စ်ဘီ (Digital Tasbih 33 / 99) နှင့် ငြိမ်းချမ်းမှု နှုတ်ဆက်ခြင်း"
              : "Digital Tasbih (33 / 99 Counter) & Daily Salam"}
          </h3>
        </div>
        <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] sm:h-56">
          <Image
            src="/images/islamic-mosque.jpg"
            alt={locale === "my" ? "ငြိမ်းချမ်းသော ဗလီဝတ်ကျောင်းတော်" : "Serene Mosque Courtyard"}
            fill
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--navy)] backdrop-blur-xs">
            {locale === "my" ? "ငြိမ်းချမ်းမှု (Salam) နှင့် ဆုတောင်းရာနေရာ" : "Courtyard of Peace (Salam)"}
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5 text-center">
            <div className="flex flex-wrap justify-center gap-2">
              {([33, 99] as const).map((target) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => {
                    setTasbihTarget(target);
                    setTasbihCount(0);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    tasbihTarget === target
                      ? "bg-[var(--navy)] text-white"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)]"
                  }`}
                >
                  {target} {locale === "my" ? "လုံး" : "Beads"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleTap}
              className="my-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--navy)] shadow-sm transition active:scale-95 hover:bg-[var(--sage)] hover:text-white cursor-pointer"
            >
              <span className="text-2xl font-bold">{tasbihCount}</span>
              <span className="text-[11px] opacity-80">/ {tasbihTarget}</span>
            </button>

            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--earth)]">
                {locale === "my" ? `အပတ်ရေ: ${tasbihRounds}` : `Rounds: ${tasbihRounds}`}
              </span>
              <button
                type="button"
                onClick={() => {
                  setTasbihCount(0);
                  setTasbihRounds(0);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1.5 text-xs font-medium text-[var(--navy)] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{locale === "my" ? "ပြန်စမည်" : "Reset"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--earth)]">
                {locale === "my" ? "ရွတ်ဖတ်ဆင်ခြင်ရန် စကားစု" : "Remembrance Phrase (Dhikr)"}
              </p>
              <div className="mt-3 space-y-2">
                {phrases.map((p, idx) => (
                  <button
                    key={p.en}
                    type="button"
                    onClick={() => setTasbihPhraseIdx(idx)}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition cursor-pointer ${
                      tasbihPhraseIdx === idx
                        ? "border-[var(--sage)] bg-[var(--sage-soft)] font-semibold text-[var(--navy)]"
                        : "border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--text-muted)]"
                    }`}
                  >
                    {p[locale]}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              {locale === "my"
                ? "စိတ်နှလုံး ငြိမ်းအေးစေရန်နှင့် ကျေးဇူးသိတတ်ရန် နေ့စဉ် အောက်မေ့သတိရခြင်း။"
                : "Quiet remembrance to cultivate gratitude, humility, and inner peace."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (faithId === "hinduism") {
    const mins = Math.floor(shantiSecs / 60);
    const secs = shantiSecs % 60;
    const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    return (
      <div className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--sage)]" />
          <h3 className="text-base font-bold text-[var(--navy)]">
            {locale === "my"
              ? "ရှန်တိ အသက်ရှူ ငြိမ်းချမ်းမှု လေ့ကျင့်ခန်း (Shanti Breath)"
              : "Shanti Breath & Universal Peace Reflection"}
          </h3>
        </div>
        <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] sm:h-56">
          <Image
            src="/images/hindu-temple.jpg"
            alt={locale === "my" ? "ငြိမ်းချမ်းသော ဟိန္ဒူဘုရားကျောင်း" : "Serene Hindu Temple"}
            fill
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--navy)] backdrop-blur-xs">
            {locale === "my" ? "ငြိမ်းချမ်းမှု (Shanti) နှင့် ဓမ္မဝတ်ပြုရာနေရာ" : "Sanctuary of Shanti & Dharma"}
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[var(--sage)] bg-[var(--sage-soft)]">
              <span className="text-xl font-bold tabular-nums text-[var(--navy)]">
                {formatted}
              </span>
            </div>
            <p className="mt-3 text-xs font-medium text-[var(--sage-dark)]">
              {shantiRunning
                ? locale === "my"
                  ? "စိတ်၊ နှုတ်၊ ကိုယ် ငြိမ်းချမ်းပါစေ (Om Shanti)"
                  : "Peace in mind, speech, and action (Om Shanti)"
                : locale === "my"
                  ? "၁ မိနစ် ငြိမ်းချမ်းစွာ အသက်ရှူ လေ့ကျင့်ပါ"
                  : "Take 1 minute for quiet Shanti breathing"}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setShantiRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {shantiRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>
                  {shantiRunning
                    ? locale === "my"
                      ? "ခေတ္တရပ်"
                      : "Pause"
                    : locale === "my"
                      ? "စတင်မည်"
                      : "Start"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShantiRunning(false);
                  setShantiSecs(60);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-2 text-xs text-[var(--navy)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[var(--border-warm)] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--earth)]">
              Vasudhaiva Kutumbakam
            </p>
            <p className="font-serif-quote mt-2 text-base text-[var(--navy)]">
              {locale === "my"
                ? "“ကမ္ဘာကြီးတစ်ခုလုံးသည် မိသားစုတစ်ခုတည်း ဖြစ်သည်။”"
                : "“The whole world is one single family.”"}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              {locale === "my"
                ? "သဘာဝပတ်ဝန်းကျင်နှင့် လူသားအားလုံး ငြိမ်းချမ်းသာယာစေရန် မေတ္တာစိတ်ဖြင့် အသက်ရှူဆင်ခြင်ပါ။"
                : "Breathe calmly while extending goodwill to all humanity and nature."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
