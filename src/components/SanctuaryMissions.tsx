"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Flame,
  Plus,
  Sparkles,
  Trash2,
  Trophy,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  DAILY_ROTATING_MISSIONS,
  FAITH_PATH_CONFIGS,
  FaithPath,
} from "@/data/faithMissions";

export interface CustomMission {
  id: string;
  title: string;
  xp_reward: number;
  completed_date: string | null;
}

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
  faithPath,
  todayStr,
  todayLog,
  recentLogs,
  notesCount,
  eventsCount,
  customMissions,
  onAddCustomMission,
  onToggleCustomMission,
  onDeleteCustomMission,
}: {
  faithPath: FaithPath;
  todayStr: string;
  todayLog: PracticeLogLite;
  recentLogs: PracticeLogLite[];
  notesCount: number;
  eventsCount: number;
  customMissions: CustomMission[];
  onAddCustomMission: (title: string) => Promise<void>;
  onToggleCustomMission: (mission: CustomMission) => Promise<void>;
  onDeleteCustomMission: (id: string) => Promise<void>;
}) {
  const { locale } = useLanguage();
  const pathConfig = FAITH_PATH_CONFIGS[faithPath];
  const [newMissionTitle, setNewMissionTitle] = useState("");
  const [addingMission, setAddingMission] = useState(false);

  const dailyBonus = useMemo(() => {
    const pool = DAILY_ROTATING_MISSIONS[faithPath];
    const now = new Date();
    const daySeed = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
    return pool[daySeed % pool.length];
  }, [faithPath]);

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
    for (const cm of customMissions) {
      if (cm.completed_date === todayStr) {
        xp += cm.xp_reward;
      }
    }
    for (const l of mergedMap.values()) {
      xp += l.meditation_mins * 2;
      if (l.chanting_done) xp += 20;
      if (l.reading_done) xp += 20;
      if (l.kindness_done) xp += 30;
    }

    // Level calculation
    const levels = [
      { level: 1, min: 0, next: 100, title: pathConfig.levels[0] },
      { level: 2, min: 100, next: 250, title: pathConfig.levels[1] },
      { level: 3, min: 250, next: 500, title: pathConfig.levels[2] },
      { level: 4, min: 500, next: 1000, title: pathConfig.levels[3] },
      { level: 5, min: 1000, next: 2000, title: pathConfig.levels[4] },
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
  }, [todayLog, recentLogs, notesCount, eventsCount, pathConfig, customMissions, todayStr]);

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMissionTitle.trim()) return;
    setAddingMission(true);
    try {
      await onAddCustomMission(newMissionTitle.trim());
      setNewMissionTitle("");
    } finally {
      setAddingMission(false);
    }
  };

  const missions = [
    {
      id: "m-meditation",
      title: pathConfig.missions.meditation[locale](todayLog.goal_mins),
      progress: Math.min(todayLog.meditation_mins, todayLog.goal_mins),
      target: todayLog.goal_mins,
      unit: locale === "my" ? "မိနစ်" : "min",
      xp: "+50 XP",
      done: todayLog.meditation_mins >= todayLog.goal_mins,
    },
    {
      id: "m-chanting",
      title: pathConfig.missions.chanting[locale],
      progress: todayLog.chanting_done ? 1 : 0,
      target: 1,
      unit: "",
      xp: "+20 XP",
      done: todayLog.chanting_done,
    },
    {
      id: "m-wisdom-kindness",
      title: pathConfig.missions.wisdomKindness[locale],
      progress: (todayLog.reading_done ? 1 : 0) + (todayLog.kindness_done ? 1 : 0),
      target: 2,
      unit: "",
      xp: "+50 XP",
      done: todayLog.reading_done && todayLog.kindness_done,
    },
    {
      id: "m-notes",
      title: pathConfig.missions.note[locale],
      progress: Math.min(notesCount, 1),
      target: 1,
      unit: "",
      xp: "+15 XP",
      done: notesCount >= 1,
    },
    {
      id: "m-streak3",
      title: pathConfig.missions.streak[locale],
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
          <div className="mt-4 grid grid-cols-7 gap-1 sm:gap-1.5">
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

        {/* Today's Rotating Bonus Mission */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[var(--earth)]/30 bg-[var(--bg-sand)]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--earth)]" />
            <p className="text-xs font-semibold leading-relaxed text-[var(--navy)]">
              {dailyBonus[locale]}
            </p>
          </div>
          <Link
            href={dailyBonus.href}
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-[var(--navy)] px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[var(--sage-dark)] sm:self-center"
          >
            <span>{locale === "my" ? "သွားရောက်ပြုလုပ်ရန်" : "Go Now"}</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {/* User's Custom Missions (Supabase Live DB) */}
        <div className="mt-5 border-t border-[var(--border-warm)] pt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--earth)]">
            {locale === "my"
              ? "ကိုယ်ပိုင် Mission များ (Custom Missions — Live DB)"
              : "Your Custom Missions (Saved to Supabase)"}
          </p>

          <form onSubmit={handleCreateCustom} className="mt-3 flex gap-2">
            <input
              type="text"
              value={newMissionTitle}
              onChange={(e) => setNewMissionTitle(e.target.value)}
              placeholder={
                locale === "my"
                  ? "ဥပမာ - ညတိုင်း ပဋ္ဌာန်း ၁ ခေါက်ရွတ်မယ်..."
                  : "e.g. Recite Patthana once tonight..."
              }
              className="min-w-0 flex-1 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
            />
            <button
              type="submit"
              disabled={addingMission}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[var(--sage)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] disabled:opacity-60 cursor-pointer sm:px-4"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{locale === "my" ? "ထည့်မည်" : "Add"}</span>
            </button>
          </form>

          {customMissions.length > 0 && (
            <div className="mt-3 space-y-2">
              {customMissions.map((cm) => {
                const doneToday = cm.completed_date === todayStr;
                return (
                  <div
                    key={cm.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                      doneToday
                        ? "border-[var(--sage)] bg-[var(--sage-soft)]"
                        : "border-[var(--border-warm)] bg-[var(--bg-cream)]/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleCustomMission(cm)}
                      className="flex flex-1 items-center gap-2.5 text-left font-medium text-[var(--navy)] cursor-pointer"
                    >
                      {doneToday ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--sage-dark)]" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                      )}
                      <span className={doneToday ? "line-through opacity-80" : ""}>
                        {cm.title}
                      </span>
                    </button>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[var(--earth)]">
                        +{cm.xp_reward} XP
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteCustomMission(cm.id)}
                        className="text-[var(--text-muted)] hover:text-red-600 cursor-pointer"
                        aria-label="Delete mission"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
