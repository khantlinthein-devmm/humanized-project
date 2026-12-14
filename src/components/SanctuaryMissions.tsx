"use client";

import React, { useMemo } from "react";
import { Award, CheckCircle2, Flame, Sparkles, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PracticeLogLite {
  log_date: string;
  goal_mins: number;
  meditation_mins: number;
  chanting_done: boolean;
  reading_done: boolean;
  kindness_done: boolean;
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isLogActive(log?: PracticeLogLite): boolean {
  if (!log) return false;
  return (
    log.meditation_mins > 0 ||
    log.chanting_done ||
    log.reading_done ||
    log.kindness_done
  );
}

export function SanctuaryMissions({
  todayLog,
  recentLogs,
  notesCount,
  eventsCount,
}: {
  todayLog: PracticeLogLite;
  recentLogs: PracticeLogLite[];
  notesCount: number;
  eventsCount: number;
}) {
  const { locale } = useLanguage();

  const stats = useMemo(() => {
    const activeDates = new Set<string>();
    for (const l of recentLogs) {
      if (isLogActive(l)) activeDates.add(l.log_date);
    }
    if (isLogActive(todayLog)) activeDates.add(todayLog.log_date);

    // Compute current streak ending today (or yesterday if today not started yet)
    const now = new Date();
    let currentStreak = 0;
    const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!activeDates.has(toIsoDate(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (activeDates.has(toIsoDate(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    // Last 7 days strip
    const last7Days: { iso: string; label: string; active: boolean; isToday: boolean }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const iso = toIsoDate(d);
      last7Days.push({
        iso,
        label: d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2),
        active: activeDates.has(iso),
        isToday: i === 0,
      });
    }

    // Compute total Peace XP
    const mergedMap = new Map<string, PracticeLogLite>();
    for (const l of recentLogs) mergedMap.set(l.log_date, l);
    mergedMap.set(todayLog.log_date, todayLog);

    let xp = notesCount * 15 + eventsCount * 10;
    for (const l of mergedMap.values()) {
      xp += l.meditation_mins * 2;
      if (l.chanting_done) xp += 20;
      if (l.reading_done) xp += 20;
      if (l.kindness_done) xp += 30;
    }

    // Level calculation
    const levels = [
      { level: 1, min: 0, next: 100, title: { my: "ငြိမ်းချမ်းမှု ရှာဖွေသူ", en: "Seeker of Peace" } },
      { level: 2, min: 100, next: 250, title: { my: "သတိတရား လျှောက်လှမ်းသူ", en: "Mindful Walker" } },
      { level: 3, min: 250, next: 500, title: { my: "နားလည်မှု တံတားဆောက်သူ", en: "Bridge Builder" } },
      { level: 4, min: 500, next: 1000, title: { my: "မေတ္တာနှလုံးသားရှင်", en: "Compassionate Heart" } },
      { level: 5, min: 1000, next: 2000, title: { my: "Agape ငြိမ်းချမ်းရေး ဖန်တီးသူ", en: "Agape Peacemaker" } },
    ];
    let currentLevel = levels[0];
    for (const lv of levels) {
      if (xp >= lv.min) currentLevel = lv;
    }
    const levelPct = Math.min(
      100,
      Math.round(((xp - currentLevel.min) / (currentLevel.next - currentLevel.min)) * 100)
    );

    return { currentStreak, last7Days, xp, currentLevel, levelPct };
  }, [todayLog, recentLogs, notesCount, eventsCount]);

  const missions = [
    {
      id: "m-meditation",
      title:
        locale === "my"
          ? `တရားထိုင် ${todayLog.goal_mins} မိနစ် ပြည့်အောင် လေ့ကျင့်ပါ`
          : `Complete ${todayLog.goal_mins} min of Meditation`,
      progress: Math.min(todayLog.meditation_mins, todayLog.goal_mins),
      target: todayLog.goal_mins,
      unit: locale === "my" ? "မိနစ်" : "min",
      xp: "+50 XP",
      done: todayLog.meditation_mins >= todayLog.goal_mins,
    },
    {
      id: "m-chanting",
      title:
        locale === "my"
          ? "နေ့စဉ် ဘုရားရှိခိုး / ပုတီးစိပ် / ဆုတောင်း ပြုလုပ်ပါ"
          : "Complete Daily Prayer, Chanting, or Beads",
      progress: todayLog.chanting_done ? 1 : 0,
      target: 1,
      unit: "",
      xp: "+20 XP",
      done: todayLog.chanting_done,
    },
    {
      id: "m-wisdom-kindness",
      title:
        locale === "my"
          ? "ကျမ်းစာဖတ်၍ ကောင်းမှုတစ်ခု ပြုလုပ်ပါ"
          : "Read Scripture & Do 1 Act of Kindness",
      progress: (todayLog.reading_done ? 1 : 0) + (todayLog.kindness_done ? 1 : 0),
      target: 2,
      unit: "",
      xp: "+50 XP",
      done: todayLog.reading_done && todayLog.kindness_done,
    },
    {
      id: "m-notes",
      title:
        locale === "my"
          ? "ကိုယ်ပိုင် ဆင်ခြင်ချက် မှတ်စု အနည်းဆုံး ၁ ခု ရေးပါ"
          : "Write at least 1 Private Reflection Note",
      progress: Math.min(notesCount, 1),
      target: 1,
      unit: "",
      xp: "+15 XP",
      done: notesCount >= 1,
    },
    {
      id: "m-streak3",
      title:
        locale === "my"
          ? "၃ ရက်ဆက်တိုက် ကျင့်စဉ် Streak ရယူပါ"
          : "Reach a 3-Day Practice Streak",
      progress: Math.min(stats.currentStreak, 3),
      target: 3,
      unit: locale === "my" ? "ရက်" : "days",
      xp: "+75 XP",
      done: stats.currentStreak >= 3,
    },
  ];

  const completedMissions = missions.filter((m) => m.done).length;

  return (
    <div className="space-y-5">
      {/* Streak + XP Level Banner */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Streak Card */}
        <div className="rounded-3xl border border-[var(--border-warm)] bg-gradient-to-br from-white to-[var(--bg-sand)] p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  stats.currentStreak > 0
                    ? "bg-amber-100 text-amber-600"
                    : "bg-[var(--bg-cream)] text-[var(--text-muted)]"
                }`}
              >
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--navy)]">
                  {stats.currentStreak}{" "}
                  <span className="text-sm font-semibold text-[var(--earth)]">
                    {locale === "my" ? "ရက်ဆက်တိုက် Streak" : "Day Streak"}
                  </span>
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {stats.currentStreak > 0
                    ? locale === "my"
                      ? "ကောင်းမွန်သော အလေ့အကျင့်ကို ဆက်လက်ထိန်းသိမ်းထားပါ!"
                      : "Keep your peaceful rhythm going!"
                    : locale === "my"
                      ? "ယနေ့ ကျင့်စဉ်တစ်ခု စတင်၍ Streak စတင်လိုက်ပါ။"
                      : "Complete one practice today to ignite your streak."}
                </p>
              </div>
            </div>
          </div>

          {/* 7-Day Flame Strip */}
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {stats.last7Days.map((d) => (
              <div
                key={d.iso}
                className={`flex flex-col items-center rounded-xl border py-2 text-[10px] font-semibold ${
                  d.active
                    ? "border-[var(--sage)] bg-[var(--sage)] text-white"
                    : d.isToday
                      ? "border-[var(--earth)] bg-white text-[var(--navy)]"
                      : "border-[var(--border-warm)] bg-white/70 text-[var(--text-muted)]"
                }`}
              >
                <span>{d.label}</span>
                <Flame
                  className={`mt-1 h-3.5 w-3.5 ${
                    d.active ? "text-amber-200" : "opacity-30"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* XP & Level Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-warm)] bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
                  Level {stats.currentLevel.level}
                </p>
                <h2 className="text-lg font-bold text-[var(--navy)]">
                  {stats.currentLevel.title[locale]}
                </h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--sage-soft)] px-3 py-1 text-xs font-bold text-[var(--sage-dark)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{stats.xp} XP</span>
            </span>
          </div>

          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>
                {locale === "my" ? "နောက်တစ်ဆင့်သို့" : "Next Level Progress"}
              </span>
              <span className="font-semibold text-[var(--navy)]">
                {stats.xp} / {stats.currentLevel.next} XP
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-sand)]">
              <div
                className="h-full rounded-full bg-[var(--sage)] transition-all duration-500"
                style={{ width: `${stats.levelPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Daily & Weekly Missions Panel */}
      <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[var(--earth)]" />
            <h3 className="text-base font-bold text-[var(--navy)]">
              {locale === "my"
                ? "နေ့စဉ်နှင့် အပတ်စဉ် Mission များ"
                : "Daily & Weekly Missions"}
            </h3>
          </div>
          <span className="rounded-full bg-[var(--bg-sand)] px-3 py-1 text-xs font-semibold text-[var(--navy)]">
            {completedMissions} / {missions.length}{" "}
            {locale === "my" ? "ပြီးစီး" : "Done"}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {missions.map((m) => {
            const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 transition ${
                  m.done
                    ? "border-[var(--sage)] bg-[var(--sage-soft)]/70"
                    : "border-[var(--border-warm)] bg-[var(--bg-cream)]/60"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold leading-snug text-[var(--navy)]">
                    {m.title}
                  </p>
                  {m.done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--sage-dark)]" />
                  ) : (
                    <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[var(--earth)]">
                      {m.xp}
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-[var(--sage)] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-right text-[10px] font-medium text-[var(--text-muted)]">
                    {m.progress} / {m.target} {m.unit}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
