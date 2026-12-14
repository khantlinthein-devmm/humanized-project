"use client";

import React, { useEffect, useState } from "react";
import {
  CloudRain,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { playCalmBell } from "@/lib/calmBell";
import {
  AmbientMode,
  setAmbientVolume,
  startAmbient,
  stopAmbient,
} from "@/lib/ambientAudio";

type ToolTab = "mala" | "tasbih" | "timer" | "ambient";

export function QuickToolsPopup() {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ToolTab>("mala");

  // Mala 108
  const [malaCount, setMalaCount] = useState(0);
  const [malaRounds, setMalaRounds] = useState(0);

  // Tasbih 33 / 99
  const [tasbihTarget, setTasbihTarget] = useState<33 | 99>(33);
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihRounds, setTasbihRounds] = useState(0);

  // Quick Meditation Timer
  const [duration, setDuration] = useState(180);
  const [remaining, setRemaining] = useState(180);
  const [running, setRunning] = useState(false);
  const [bellOn, setBellOn] = useState(true);

  // Calm Ambient Sound (0 MB Web Audio)
  const [ambientMode, setAmbientMode] = useState<AmbientMode | null>(null);
  const [ambientVol, setAmbientVol] = useState(0.25);

  useEffect(() => {
    return () => stopAmbient();
  }, []);

  const handleToggleAmbient = (mode: AmbientMode) => {
    if (ambientMode === mode) {
      stopAmbient();
      setAmbientMode(null);
    } else {
      startAmbient(mode, ambientVol);
      setAmbientMode(mode);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setAmbientVol(nextVol);
    setAmbientVolume(nextVol);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (bellOn) playCalmBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, bellOn]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formattedTime = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const handleMalaTap = () => {
    if (malaCount + 1 >= 108) {
      setMalaCount(0);
      setMalaRounds((r) => r + 1);
      if (bellOn) playCalmBell();
    } else {
      setMalaCount((c) => c + 1);
    }
  };

  const handleTasbihTap = () => {
    if (tasbihCount + 1 >= tasbihTarget) {
      setTasbihCount(0);
      setTasbihRounds((r) => r + 1);
      if (bellOn) playCalmBell();
    } else {
      setTasbihCount((c) => c + 1);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      {/* Pop-up Panel */}
      {open && (
        <div
          className="mb-3 w-[calc(100vw-2rem)] max-w-xs rounded-3xl border border-[var(--border-warm)] bg-white p-4 shadow-xl animate-fade-up sm:w-80"
          role="dialog"
          aria-label={locale === "my" ? "အမြန်သုံး Counter နှင့် Timer" : "Quick Practice Tools"}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[var(--sage)]" />
              <span className="text-xs font-bold text-[var(--navy)]">
                {locale === "my" ? "အမြန်သုံး Counter & Timer" : "Quick Practice Tools"}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setBellOn((b) => !b)}
                className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] cursor-pointer"
                aria-label="Toggle bell"
                title={bellOn ? "Bell On" : "Bell Muted"}
              >
                {bellOn ? (
                  <Volume2 className="h-3.5 w-3.5 text-[var(--sage)]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] cursor-pointer"
                aria-label="Close tools"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mini Tabs */}
          <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-[var(--bg-cream)] p-1 text-[10px] font-semibold">
            {[
              { id: "mala" as const, label: locale === "my" ? "ပုတီး" : "Mala" },
              { id: "tasbih" as const, label: "Tasbih" },
              { id: "timer" as const, label: locale === "my" ? "Timer" : "Timer" },
              { id: "ambient" as const, label: locale === "my" ? "နောက်ခံသံ" : "Sound" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-lg py-1.5 transition cursor-pointer ${
                  tab === t.id
                    ? "bg-[var(--sage)] text-white shadow-xs"
                    : "text-[var(--navy)] hover:bg-white/70"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* MALA 108 */}
          {tab === "mala" && (
            <div className="mt-4 flex flex-col items-center text-center">
              <button
                type="button"
                onClick={handleMalaTap}
                className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--navy)] shadow-sm transition active:scale-95 hover:bg-[var(--sage)] hover:text-white cursor-pointer"
              >
                <span className="text-2xl font-bold tabular-nums">{malaCount}</span>
                <span className="text-[11px] opacity-80">/ 108</span>
              </button>
              <div className="mt-3 flex w-full items-center justify-between text-xs">
                <span className="font-medium text-[var(--earth)]">
                  {locale === "my" ? `အပတ်ရေ: ${malaRounds}` : `Rounds: ${malaRounds}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMalaCount(0);
                    setMalaRounds(0);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] px-2.5 py-1 text-[11px] text-[var(--navy)] hover:bg-[var(--bg-cream)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{locale === "my" ? "ပြန်စ" : "Reset"}</span>
                </button>
              </div>
            </div>
          )}

          {/* TASBIH 33 / 99 */}
          {tab === "tasbih" && (
            <div className="mt-4 flex flex-col items-center text-center">
              <div className="mb-3 flex gap-1.5">
                {([33, 99] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setTasbihTarget(n);
                      setTasbihCount(0);
                    }}
                    className={`rounded-full px-3 py-0.5 text-[11px] font-semibold cursor-pointer ${
                      tasbihTarget === n
                        ? "bg-[var(--navy)] text-white"
                        : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)]"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleTasbihTap}
                className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--navy)] shadow-sm transition active:scale-95 hover:bg-[var(--sage)] hover:text-white cursor-pointer"
              >
                <span className="text-2xl font-bold tabular-nums">{tasbihCount}</span>
                <span className="text-[11px] opacity-80">/ {tasbihTarget}</span>
              </button>
              <div className="mt-3 flex w-full items-center justify-between text-xs">
                <span className="font-medium text-[var(--earth)]">
                  {locale === "my" ? `အပတ်ရေ: ${tasbihRounds}` : `Rounds: ${tasbihRounds}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTasbihCount(0);
                    setTasbihRounds(0);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] px-2.5 py-1 text-[11px] text-[var(--navy)] hover:bg-[var(--bg-cream)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{locale === "my" ? "ပြန်စ" : "Reset"}</span>
                </button>
              </div>
            </div>
          )}

          {/* MEDITATION TIMER */}
          {tab === "timer" && (
            <div className="mt-4 flex flex-col items-center text-center">
              <div className="mb-3 flex flex-wrap justify-center gap-1">
                {[60, 180, 300, 600].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setDuration(s);
                      setRemaining(s);
                    }}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                      duration === s
                        ? "bg-[var(--navy)] text-white"
                        : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)]"
                    }`}
                  >
                    {s / 60}m
                  </button>
                ))}
              </div>
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[var(--sage)] bg-[var(--bg-cream)]">
                <span className="text-xl font-bold tabular-nums text-[var(--navy)]">
                  {formattedTime}
                </span>
              </div>
              <div className="mt-3 flex w-full gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[var(--sage)] py-2 text-xs font-semibold text-white hover:bg-[var(--sage-dark)] cursor-pointer"
                >
                  {running ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>{locale === "my" ? "ရပ်" : "Pause"}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>{locale === "my" ? "စတင်" : "Start"}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setRemaining(duration);
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-2 text-[var(--navy)] cursor-pointer"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* CALM AMBIENT SOUND (0 MB Web Audio) */}
          {tab === "ambient" && (
            <div className="mt-4 space-y-3">
              <p className="text-[11px] text-[var(--text-muted)]">
                {locale === "my"
                  ? "တရားထိုင်ခြင်း၊ ကျမ်းစာဖတ်ခြင်းအတွက် ငြိမ်းချမ်းသော နောက်ခံအသံ (0 MB)"
                  : "Soothing synthesized background audio for meditation & reading (0 MB)"}
              </p>

              <div className="space-y-2">
                {[
                  {
                    id: "rain" as const,
                    icon: CloudRain,
                    label: locale === "my" ? "မိုးစက်သံ (Soft Rain)" : "Soft Rain",
                  },
                  {
                    id: "bowl" as const,
                    icon: Music2,
                    label: locale === "my" ? "ကြေးစည် ငြိမ်းချမ်းသံ (Singing Bowl)" : "Singing Bowl Drone",
                  },
                  {
                    id: "wind" as const,
                    icon: Wind,
                    label: locale === "my" ? "လေပြေညင်းသံ (Gentle Wind)" : "Gentle Wind",
                  },
                ].map((s) => {
                  const Icon = s.icon;
                  const active = ambientMode === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleToggleAmbient(s.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "border-[var(--sage)] bg-[var(--sage)] text-white"
                          : "border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        <span>{s.label}</span>
                      </span>
                      {active ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5 opacity-70" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Volume2 className="h-3.5 w-3.5 text-[var(--sage)]" />
                <input
                  type="range"
                  min={0.05}
                  max={0.5}
                  step={0.05}
                  value={ambientVol}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Ambient volume"
                  className="h-1.5 flex-1 accent-[var(--sage)] cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Fixed Corner Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold shadow-lg transition hover:-translate-y-0.5 cursor-pointer ${
          open
            ? "border-[var(--navy)] bg-[var(--navy)] text-white"
            : "border-[var(--border-warm)] bg-[var(--sage)] text-white hover:bg-[var(--sage-dark)]"
        }`}
        aria-label={locale === "my" ? "Counter နှင့် Timer ဖွင့်ရန်" : "Open Quick Practice Tools"}
      >
        {open ? (
          <X className="h-4 w-4" />
        ) : running ? (
          <Timer className="h-4 w-4 animate-pulse" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
        <span>
          {running && !open
            ? formattedTime
            : locale === "my"
              ? "Counter / Timer"
              : "Quick Tools"}
        </span>
      </button>
    </div>
  );
}
