"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Loader2,
  Lock,
  LogOut,
  NotebookPen,
  Plus,
  Sparkles,
  Target,
  Trash2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";
import { CustomMission, SanctuaryMissions } from "@/components/SanctuaryMissions";
import { FAITH_PATH_CONFIGS, FaithPath } from "@/data/faithMissions";

interface PracticeLog {
  id?: string;
  log_date: string;
  goal_mins: number;
  meditation_mins: number;
  chanting_done: boolean;
  reading_done: boolean;
  kindness_done: boolean;
}

interface CalendarEvent {
  id: string;
  event_date: string;
  title: string;
  category: string;
  notes: string;
}

interface UserNote {
  id: string;
  title: string;
  content: string;
  tag: string;
  created_at: string;
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function SanctuaryClient() {
  const { locale } = useLanguage();
  const { user, loading: authLoading, signInWithGoogle, signOut } = useAuth();

  const [activeTab, setActiveTab] = useState<"tracker" | "calendar" | "notes">(
    "tracker"
  );
  const [faithPath, setFaithPath] = useState<FaithPath>("buddhism");
  const [dataLoading, setDataLoading] = useState(false);

  // Practice Tracker State
  const todayStr = useMemo(() => toIsoDate(new Date()), []);
  const [todayLog, setTodayLog] = useState<PracticeLog>({
    log_date: todayStr,
    goal_mins: 15,
    meditation_mins: 0,
    chanting_done: false,
    reading_done: false,
    kindness_done: false,
  });
  const [recentLogs, setRecentLogs] = useState<PracticeLog[]>([]);
  const [savingPractice, setSavingPractice] = useState(false);

  // Calendar State
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [eventTitle, setEventTitle] = useState("");
  const [eventNotes, setEventNotes] = useState("");

  // Notes State
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteTag, setNoteTag] = useState("");

  // Custom Missions State
  const [customMissions, setCustomMissions] = useState<CustomMission[]>([]);

  const loadUserData = useCallback(async () => {
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    setDataLoading(true);
    try {
      const [profileRes, logsRes, eventsRes, notesRes, missionsRes] = await Promise.all([
        supabase
          .from("user_profiles")
          .select("faith_path")
          .eq("user_id", user.id)
          .maybeSingle(),
        supabase
          .from("user_practice_logs")
          .select("*")
          .order("log_date", { ascending: false })
          .limit(30),
        supabase
          .from("user_calendar_events")
          .select("*")
          .order("event_date", { ascending: true }),
        supabase
          .from("user_notes")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("user_custom_missions")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (profileRes.data?.faith_path) {
        setFaithPath(profileRes.data.faith_path as FaithPath);
      }
      const logs = (logsRes.data || []) as PracticeLog[];
      setRecentLogs(logs);
      const foundToday = logs.find((l) => l.log_date === todayStr);
      if (foundToday) {
        setTodayLog(foundToday);
      }
      setEvents((eventsRes.data || []) as CalendarEvent[]);
      setNotes((notesRes.data || []) as UserNote[]);
      setCustomMissions((missionsRes.data || []) as CustomMission[]);
    } finally {
      setDataLoading(false);
    }
  }, [user, todayStr]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const handleSelectFaithPath = async (nextPath: FaithPath) => {
    setFaithPath(nextPath);
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    await supabase.from("user_profiles").upsert(
      {
        user_id: user.id,
        faith_path: nextPath,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );
  };

  const savePracticeUpdate = async (next: PracticeLog) => {
    setTodayLog(next);
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    setSavingPractice(true);
    try {
      const { data } = await supabase
        .from("user_practice_logs")
        .upsert(
          {
            user_id: user.id,
            log_date: next.log_date,
            goal_mins: next.goal_mins,
            meditation_mins: next.meditation_mins,
            chanting_done: next.chanting_done,
            reading_done: next.reading_done,
            kindness_done: next.kindness_done,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,log_date" }
        )
        .select()
        .single();

      if (data) {
        setRecentLogs((prev) => {
          const filtered = prev.filter((l) => l.log_date !== next.log_date);
          return [data as PracticeLog, ...filtered];
        });
      }
    } finally {
      setSavingPractice(false);
    }
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !eventTitle.trim()) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    const { data } = await supabase
      .from("user_calendar_events")
      .insert([
        {
          user_id: user.id,
          event_date: selectedDate,
          title: eventTitle.trim(),
          notes: eventNotes.trim(),
          category: "practice",
        },
      ])
      .select()
      .single();

    if (data) {
      setEvents((prev) => [...prev, data as CalendarEvent]);
      setEventTitle("");
      setEventNotes("");
    }
  };

  const handleDeleteEvent = async (id: string) => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    await supabase.from("user_calendar_events").delete().eq("id", id);
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !noteTitle.trim() || !noteContent.trim()) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    const { data } = await supabase
      .from("user_notes")
      .insert([
        {
          user_id: user.id,
          title: noteTitle.trim(),
          content: noteContent.trim(),
          tag: noteTag.trim(),
        },
      ])
      .select()
      .single();

    if (data) {
      setNotes((prev) => [data as UserNote, ...prev]);
      setNoteTitle("");
      setNoteContent("");
      setNoteTag("");
    }
  };

  const handleDeleteNote = async (id: string) => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    await supabase.from("user_notes").delete().eq("id", id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAddCustomMission = async (title: string) => {
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const { data } = await supabase
      .from("user_custom_missions")
      .insert([{ user_id: user.id, title, xp_reward: 25 }])
      .select()
      .single();
    if (data) {
      setCustomMissions((prev) => [data as CustomMission, ...prev]);
    }
  };

  const handleToggleCustomMission = async (mission: CustomMission) => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const nextDate = mission.completed_date === todayStr ? null : todayStr;
    setCustomMissions((prev) =>
      prev.map((m) =>
        m.id === mission.id ? { ...m, completed_date: nextDate } : m
      )
    );
    await supabase
      .from("user_custom_missions")
      .update({ completed_date: nextDate })
      .eq("id", mission.id);
  };

  const handleDeleteCustomMission = async (id: string) => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    setCustomMissions((prev) => prev.filter((m) => m.id !== id));
    await supabase.from("user_custom_missions").delete().eq("id", id);
  };

  // Compute daily progress (4 goals: meditation target, chanting, reading, kindness)
  const completedCount =
    (todayLog.meditation_mins >= todayLog.goal_mins ? 1 : 0) +
    (todayLog.chanting_done ? 1 : 0) +
    (todayLog.reading_done ? 1 : 0) +
    (todayLog.kindness_done ? 1 : 0);
  const progressPct = Math.round((completedCount / 4) * 100);

  // Calendar grid days
  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewMonth]);

  const eventDateSet = useMemo(() => new Set(events.map((e) => e.event_date)), [events]);
  const practiceDateSet = useMemo(
    () =>
      new Set(
        recentLogs
          .filter(
            (l) =>
              l.meditation_mins > 0 ||
              l.chanting_done ||
              l.reading_done ||
              l.kindness_done
          )
          .map((l) => l.log_date)
      ),
    [recentLogs]
  );

  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-sm text-[var(--text-muted)]">
        <Loader2 className="h-7 w-7 animate-spin text-[var(--sage)]" />
      </div>
    );
  }

  // Logged-Out Guest View
  if (!user) {
    const lockedFeatures = [
      {
        icon: Target,
        title:
          locale === "my"
            ? "နေ့စဉ် တရားထိုင်နှင့် ကျင့်စဉ် ပန်းတိုင်"
            : "Daily Practice & Meditation Tracker",
        desc:
          locale === "my"
            ? "တရားထိုင်မိနစ်၊ ပုတီးစိပ်/ဆုတောင်း၊ ကျမ်းစာဖတ်ခြင်းနှင့် ကောင်းမှုပြုခြင်းတို့ နေ့စဉ်ပြည့်မပြည့် မှတ်တမ်းတင်ပါ။"
            : "Track daily meditation minutes, prayer/chanting, scripture reading, and acts of kindness.",
      },
      {
        icon: CalendarIcon,
        title:
          locale === "my"
            ? "ကိုယ်ပိုင် လစဉ်ပြက္ခဒိန် (Personal Calendar)"
            : "Personal Spiritual Calendar",
        desc:
          locale === "my"
            ? "ဥပုသ်နေ့၊ ဆုတောင်းရက်၊ ပရဟိတနေ့နှင့် ကိုယ်ပိုင်အစီအစဉ်များကို ပြက္ခဒိန်ပေါ်တွင် သိမ်းဆည်းပါ။"
            : "Mark Uposatha days, fasting, prayer schedules, and interfaith events on your private calendar.",
      },
      {
        icon: NotebookPen,
        title:
          locale === "my"
            ? "ကိုယ်ပိုင် မှတ်စုနှင့် ဆင်ခြင်ချက် (Private Notes)"
            : "Private Reflections & Notes Journal",
        desc:
          locale === "my"
            ? "ကျမ်းစာဖတ်ရင်း မှတ်သားလိုသည်များနှင့် နေ့စဉ် ကျေးဇူးတင်စရာ မှတ်စုများကို လုံခြုံစွာ သိမ်းဆည်းပါ။"
            : "Keep private spiritual notes, gratitude entries, and scripture reflections synced to your account.",
      },
    ];

    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
            <Lock className="h-6 w-6" />
          </div>

          <h1 className="text-2xl font-bold text-[var(--navy)] sm:text-3xl">
            {locale === "my"
              ? "သင်၏ ကိုယ်ပိုင် ငြိမ်းချမ်းမှုနေရာ (Personal Sanctuary)"
              : "Your Personal Sanctuary"}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {locale === "my"
              ? "အကောင့်မဝင်ဘဲ ပုံမှန် ကျမ်းစာများနှင့် ဆွေးနွေးခန်းများကို အခမဲ့ ဖတ်ရှုနိုင်ပါသည်။ Google အကောင့်ဖြင့် ဝင်ရောက်ပါက Duolingo ပုံစံ နေ့စဉ် Streak များ၊ Mission များ၊ ကိုယ်ပိုင်ပြက္ခဒိန်နှင့် မှတ်စုများကို အသုံးပြုနိုင်ပါမည်။"
              : "All public teachings, scriptures, and community tools are open to everyone. Sign in with Google to unlock Duolingo-style Streaks, Daily Missions, your private Calendar, and Notes Journal."}
          </p>

          <button
            type="button"
            onClick={signInWithGoogle}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[var(--navy)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--sage-dark)] cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[var(--sage-soft)]" />
            <span>
              {locale === "my"
                ? "Google အကောင့်ဖြင့် ဝင်ရောက်မည်"
                : "Continue with Google"}
            </span>
          </button>

          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            {lockedFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5"
                >
                  <Icon className="h-5 w-5 text-[var(--sage)]" />
                  <h2 className="mt-3 text-sm font-bold text-[var(--navy)]">
                    {f.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Logged-In User Sanctuary
  const displayName =
    user.user_metadata?.full_name || user.email?.split("@")[0] || "Friend";
  const pathConfig = FAITH_PATH_CONFIGS[faithPath];
  const faithOptions: FaithPath[] = [
    "buddhism",
    "christianity",
    "islam",
    "hinduism",
    "interfaith",
  ];

  const selectedDateEvents = events.filter((e) => e.event_date === selectedDate);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header Bar + Faith Path Selector */}
      <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--earth)]">
              {locale === "my" ? "မင်္ဂလာပါ • Personal Sanctuary" : "Welcome back • Personal Sanctuary"}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[var(--navy)]">
              {displayName}
            </h1>
            <p className="text-xs text-[var(--text-muted)]">{user.email}</p>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--navy)] transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 sm:self-center cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{locale === "my" ? "ထွက်မည်" : "Sign Out"}</span>
          </button>
        </div>

        {/* Faith Path Switcher */}
        <div className="border-t border-[var(--border-warm)] pt-4">
          <p className="mb-2 text-xs font-semibold text-[var(--navy)]">
            {locale === "my"
              ? "သင်၏ ယုံကြည်မှု လမ်းစဉ် ရွေးချယ်ရန် (Mission များ အလိုအလျောက် ပြောင်းလဲပါမည်)"
              : "Choose Your Spiritual Path (Tailors Your Missions & Practice Labels)"}
          </p>
          <div className="flex flex-wrap gap-2">
            {faithOptions.map((fp) => {
              const active = faithPath === fp;
              return (
                <button
                  key={fp}
                  type="button"
                  onClick={() => handleSelectFaithPath(fp)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[var(--navy)] text-white shadow-xs"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                  }`}
                >
                  {FAITH_PATH_CONFIGS[fp].label[locale]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Duolingo-style Streaks, XP Level & Missions */}
      <SanctuaryMissions
        faithPath={faithPath}
        todayStr={todayStr}
        todayLog={todayLog}
        recentLogs={recentLogs}
        notesCount={notes.length}
        eventsCount={events.length}
        customMissions={customMissions}
        onAddCustomMission={handleAddCustomMission}
        onToggleCustomMission={handleToggleCustomMission}
        onDeleteCustomMission={handleDeleteCustomMission}
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            id: "tracker" as const,
            icon: Target,
            label: locale === "my" ? "နေ့စဉ် ကျင့်စဉ်ပန်းတိုင်" : "Daily Practice Tracker",
          },
          {
            id: "calendar" as const,
            icon: CalendarIcon,
            label: locale === "my" ? "ကိုယ်ပိုင် ပြက္ခဒိန်" : "Personal Calendar",
          },
          {
            id: "notes" as const,
            icon: NotebookPen,
            label: locale === "my" ? "ကိုယ်ပိုင် မှတ်စုများ" : "Private Notes",
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                active
                  ? "bg-[var(--sage)] text-white shadow-sm"
                  : "border border-[var(--border-warm)] bg-white text-[var(--navy)] hover:bg-[var(--sage-soft)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {dataLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-[var(--sage)]" />
        </div>
      ) : (
        <>
          {/* TAB 1: DAILY PRACTICE TRACKER */}
          {activeTab === "tracker" && (
            <div className="grid gap-6 lg:grid-cols-5">
              <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs lg:col-span-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--navy)]">
                      {locale === "my"
                        ? `ယနေ့ ကျင့်စဉ်မှတ်တမ်း (${todayStr})`
                        : `Today's Practice (${todayStr})`}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">
                      {savingPractice
                        ? locale === "my"
                          ? "သိမ်းဆည်းနေပါသည်..."
                          : "Saving..."
                        : locale === "my"
                          ? "Supabase တွင် အလိုအလျောက် သိမ်းဆည်းပေးပါသည်"
                          : "Automatically synced to your account"}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--sage-soft)] px-3.5 py-1.5 text-sm font-bold text-[var(--sage-dark)]">
                    {progressPct}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-sand)]">
                  <div
                    className="h-full rounded-full bg-[var(--sage)] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* Meditation Goal */}
                <div className="mt-6 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--navy)]">
                      {pathConfig.meditationLabel[locale]}
                    </span>
                    <span className="text-sm font-bold text-[var(--sage-dark)]">
                      {todayLog.meditation_mins} / {todayLog.goal_mins}{" "}
                      {locale === "my" ? "မိနစ်" : "min"}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {locale === "my" ? "ပန်းတိုင်:" : "Goal:"}
                      </span>
                      {[10, 15, 30, 60].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() =>
                            savePracticeUpdate({ ...todayLog, goal_mins: g })
                          }
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                            todayLog.goal_mins === g
                              ? "bg-[var(--navy)] text-white"
                              : "border border-[var(--border-warm)] bg-white text-[var(--navy)]"
                          }`}
                        >
                          {g}m
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {[5, 10, 15].map((add) => (
                        <button
                          key={add}
                          type="button"
                          onClick={() =>
                            savePracticeUpdate({
                              ...todayLog,
                              meditation_mins: todayLog.meditation_mins + add,
                            })
                          }
                          className="rounded-full bg-[var(--sage)] px-3 py-1 text-xs font-semibold text-white hover:bg-[var(--sage-dark)] cursor-pointer"
                        >
                          +{add}m
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Daily Checkboxes */}
                <div className="mt-4 space-y-2.5">
                  {[
                    {
                      key: "chanting_done" as const,
                      label: pathConfig.chantingLabel[locale],
                    },
                    {
                      key: "reading_done" as const,
                      label: pathConfig.readingLabel[locale],
                    },
                    {
                      key: "kindness_done" as const,
                      label: pathConfig.kindnessLabel[locale],
                    },
                  ].map((item) => {
                    const checked = todayLog[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() =>
                          savePracticeUpdate({
                            ...todayLog,
                            [item.key]: !checked,
                          })
                        }
                        className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition cursor-pointer ${
                          checked
                            ? "border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--navy)] font-semibold"
                            : "border-[var(--border-warm)] bg-white text-[var(--navy)] hover:bg-[var(--bg-cream)]"
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--sage-dark)]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[var(--border-warm)]" />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Recent History */}
              <aside className="rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-6 lg:col-span-2">
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {locale === "my" ? "မကြာသေးမီ မှတ်တမ်းများ" : "Recent Practice History"}
                </h3>
                <div className="mt-4 space-y-2.5">
                  {recentLogs.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      {locale === "my"
                        ? "ယနေ့ ကျင့်စဉ်ကို စတင်မှတ်တမ်းတင်လိုက်ပါ။"
                        : "Start logging today's practice to build your history."}
                    </p>
                  ) : (
                    recentLogs.slice(0, 7).map((log) => (
                      <div
                        key={log.log_date}
                        className="flex items-center justify-between rounded-xl border border-[var(--border-warm)] bg-white px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-semibold text-[var(--navy)]">
                          {log.log_date}
                        </span>
                        <span className="text-[var(--sage-dark)] font-medium">
                          {log.meditation_mins}m •{" "}
                          {(log.chanting_done ? 1 : 0) +
                            (log.reading_done ? 1 : 0) +
                            (log.kindness_done ? 1 : 0)}
                          /3
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </aside>
            </div>
          )}

          {/* TAB 2: PERSONAL MONTHLY CALENDAR */}
          {activeTab === "calendar" && (
            <div className="grid gap-6 lg:grid-cols-5">
              <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs lg:col-span-3">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-[var(--navy)]">
                    {viewMonth.toLocaleString(locale === "my" ? "en-US" : "en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h2>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(
                          new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                        )
                      }
                      className="rounded-lg border border-[var(--border-warm)] p-1.5 hover:bg-[var(--sage-soft)] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(
                          new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                        )
                      }
                      className="rounded-lg border border-[var(--border-warm)] p-1.5 hover:bg-[var(--sage-soft)] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[var(--text-muted)]">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                    <div key={d} className="py-1">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-1.5">
                  {calendarDays.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} />;
                    const iso = toIsoDate(day);
                    const isSelected = iso === selectedDate;
                    const isToday = iso === todayStr;
                    const hasEvent = eventDateSet.has(iso);
                    const hasPractice = practiceDateSet.has(iso);

                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setSelectedDate(iso)}
                        className={`flex h-10 flex-col items-center justify-center rounded-xl border text-xs font-medium transition cursor-pointer sm:h-12 ${
                          isSelected
                            ? "border-[var(--sage)] bg-[var(--sage)] text-white shadow-xs"
                            : isToday
                              ? "border-[var(--earth)] bg-[var(--bg-sand)] text-[var(--navy)] font-bold"
                              : "border-[var(--border-warm)] bg-[var(--bg-cream)]/50 text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                        }`}
                      >
                        <span>{day.getDate()}</span>
                        <div className="mt-0.5 flex gap-1">
                          {hasPractice && (
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isSelected ? "bg-white" : "bg-[var(--sage)]"
                              }`}
                            />
                          )}
                          {hasEvent && (
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isSelected ? "bg-amber-200" : "bg-[var(--earth)]"
                              }`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Selected Date Events */}
              <aside className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs lg:col-span-2">
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {selectedDate}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {selectedDateEvents.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      {locale === "my"
                        ? "ဤနေ့အတွက် မှတ်သားထားသော အစီအစဉ် မရှိသေးပါ။"
                        : "No personal events scheduled for this date."}
                    </p>
                  ) : (
                    selectedDateEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className="flex items-start justify-between gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-3"
                      >
                        <div>
                          <p className="text-xs font-bold text-[var(--navy)]">
                            {ev.title}
                          </p>
                          {ev.notes && (
                            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                              {ev.notes}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="text-[var(--text-muted)] hover:text-red-600 cursor-pointer"
                          aria-label="Delete event"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleAddEvent} className="mt-5 space-y-3 border-t border-[var(--border-warm)] pt-4">
                  <input
                    type="text"
                    required
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder={
                      locale === "my"
                        ? "ဥပမာ - ဥပုသ်သီလ / တရားထိုင် / ပရဟိတ"
                        : "e.g. Uposatha Day / Prayer / Volunteering"
                    }
                    className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  />
                  <input
                    type="text"
                    value={eventNotes}
                    onChange={(e) => setEventNotes(e.target.value)}
                    placeholder={locale === "my" ? "မှတ်ချက် (Optional)" : "Notes (optional)"}
                    className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--sage-dark)] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{locale === "my" ? "ပြက္ခဒိန်တွင် မှတ်သားမည်" : "Add to Calendar"}</span>
                  </button>
                </form>
              </aside>
            </div>
          )}

          {/* TAB 3: PRIVATE NOTES */}
          {activeTab === "notes" && (
            <div className="grid gap-6 lg:grid-cols-5">
              <form
                onSubmit={handleAddNote}
                className="space-y-4 rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs lg:col-span-2"
              >
                <h2 className="text-base font-bold text-[var(--navy)]">
                  {locale === "my" ? "မှတ်စုအသစ် ရေးသားရန်" : "New Private Note"}
                </h2>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder={locale === "my" ? "ခေါင်းစဉ်" : "Title"}
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                />
                <input
                  type="text"
                  value={noteTag}
                  onChange={(e) => setNoteTag(e.target.value)}
                  placeholder={locale === "my" ? "Tag (ဥပမာ - ကျမ်းစာ / မေတ္တာ)" : "Tag (e.g. Scripture, Gratitude)"}
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                />
                <textarea
                  required
                  rows={4}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder={
                    locale === "my"
                      ? "သင်၏ ဆင်ခြင်ချက် သို့မဟုတ် မှတ်စု..."
                      : "Write your reflection or study note..."
                  }
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--sage)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--sage-dark)] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{locale === "my" ? "မှတ်စုသိမ်းမည်" : "Save Note"}</span>
                </button>
              </form>

              <section className="space-y-3 lg:col-span-3">
                {notes.length === 0 ? (
                  <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-10 text-center text-sm text-[var(--text-muted)]">
                    {locale === "my"
                      ? "ကိုယ်ပိုင်မှတ်စု မရှိသေးပါ။ ဘယ်ဘက်မှ စတင်ရေးသားနိုင်ပါသည်။"
                      : "No private notes yet. Start writing your first reflection."}
                  </div>
                ) : (
                  notes.map((n) => (
                    <article
                      key={n.id}
                      className="rounded-2xl border border-[var(--border-warm)] bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[var(--navy)]">
                            {n.title}
                          </h3>
                          {n.tag && (
                            <span className="mt-1 inline-block rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--sage-dark)]">
                              {n.tag}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(n.id)}
                          className="text-[var(--text-muted)] hover:text-red-600 cursor-pointer"
                          aria-label="Delete note"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--text-muted)]">
                        {n.content}
                      </p>
                    </article>
                  ))
                )}
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
