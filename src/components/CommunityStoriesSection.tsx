"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  HandHeart,
  MapPin,
  MessageSquarePlus,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMUNITY_PROJECTS } from "@/data/stories";
import type { LiveStory } from "@/app/api/stories/route";

export function CommunityStoriesSection({
  onSelectShareStory,
}: {
  onSelectShareStory: () => void;
}) {
  const { locale } = useLanguage();
  const [stories, setStories] = useState<LiveStory[]>([]);
  const [showStoryForm, setShowStoryForm] = useState(false);

  // Story submission form state
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [location, setLocation] = useState("");
  const [faithsInvolved, setFaithsInvolved] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [storySubmitted, setStorySubmitted] = useState(false);

  useEffect(() => {
    fetch("/api/stories")
      .then((res) => res.json())
      .then((json: { stories?: LiveStory[] }) => {
        if (json.stories) setStories(json.stories);
      })
      .catch(() => {});
  }, []);

  const handleSubmitStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          summary: summary.trim(),
          location: location.trim(),
          faiths_involved: faithsInvolved.trim(),
          author_name: authorName.trim(),
        }),
      });
      if (res.ok) {
        setStorySubmitted(true);
        setTitle("");
        setSummary("");
        setLocation("");
        setFaithsInvolved("");
        setAuthorName("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-16 space-y-12">
      {/* Real-Life Stories (Dynamic from Supabase) */}
      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--navy)]">
              {locale === "my"
                ? "လက်တွေ့ဘဝ ဇာတ်လမ်းများ (Real-Life Stories)"
                : "Real-Life Stories & Community Voices"}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {locale === "my"
                ? "မတူညီသော ဘာသာဝင်များ အတူတကွ ကူညီစာနာခဲ့ကြသည့် ဖြစ်ရပ်မှန် ဇာတ်လမ်းများ (Live Database)။"
                : "True stories of neighbors across faiths stepping up for one another (Live Database)."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setStorySubmitted(false);
              setShowStoryForm((v) => !v);
              if (!showStoryForm) {
                // Keep callback available if needed
                void onSelectShareStory;
              }
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-white px-4 py-2 text-xs font-semibold text-[var(--navy)] shadow-xs transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-[var(--sage)]" />
            <span>
              {locale === "my" ? "သင့်ဇာတ်လမ်းကို မျှဝေရန်" : "Share Your Story"}
            </span>
          </button>
        </div>

        {/* Inline Live Story Submission Form */}
        {showStoryForm && (
          <div className="mt-5 rounded-3xl border border-[var(--sage)]/40 bg-white p-6 shadow-xs">
            {storySubmitted ? (
              <div className="flex flex-col items-center py-4 text-center">
                <CheckCircle2 className="h-9 w-9 text-[var(--sage-dark)]" />
                <p className="mt-2 text-sm font-bold text-[var(--navy)]">
                  {locale === "my"
                    ? "သင့်ဇာတ်လမ်းကို လက်ခံရရှိပါပြီ!"
                    : "Thank you for sharing your story!"}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {locale === "my"
                    ? "Admin မှ စိစစ်အတည်ပြုပြီးသည်နှင့် ဝက်ဘ်ဆိုဒ်ပေါ်တွင် အလိုအလျောက် ဖော်ပြပေးပါမည်။"
                    : "Your story has been saved to our review queue and will appear live once approved."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitStory} className="space-y-4">
                <h3 className="text-base font-bold text-[var(--navy)]">
                  {locale === "my"
                    ? "ဖြစ်ရပ်မှန် ဇာတ်လမ်း ပေးပို့ရန်"
                    : "Submit a Real-Life Interfaith Story"}
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={locale === "my" ? "သင်၏ အမည်" : "Your Name"}
                    className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={locale === "my" ? "မြို့ / နေရာ (ဥပမာ - ရန်ကုန်)" : "City / Location"}
                    className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  />
                  <input
                    type="text"
                    value={faithsInvolved}
                    onChange={(e) => setFaithsInvolved(e.target.value)}
                    placeholder={locale === "my" ? "ပါဝင်သော အသိုင်းအဝိုင်း" : "Communities Involved"}
                    className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                  />
                </div>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={locale === "my" ? "ဇာတ်လမ်း ခေါင်းစဉ် *" : "Story Title *"}
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                />
                <textarea
                  required
                  minLength={10}
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={
                    locale === "my"
                      ? "အတူတကွ ကူညီစာနာခဲ့ကြသည့် အဖြစ်အပျက်ကို မျှဝေရေးသားပါ..."
                      : "Share the story of kindness or solidarity across faiths..."
                  }
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowStoryForm(false)}
                    className="rounded-full border border-[var(--border-warm)] px-4 py-2 text-xs font-medium text-[var(--navy)] cursor-pointer"
                  >
                    {locale === "my" ? "ပိတ်မည်" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sage)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--sage-dark)] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{locale === "my" ? "ဇာတ်လမ်းပေးပို့မည်" : "Submit Story"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {stories.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5 shadow-xs"
            >
              <div>
                {story.location && (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--earth)]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{story.location}</span>
                  </div>
                )}
                <h3 className="mt-2 text-base font-bold text-[var(--navy)]">
                  {story.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {story.summary}
                </p>
              </div>
              {story.faiths_involved && (
                <div className="mt-4 border-t border-[var(--border-warm)] pt-3">
                  <span className="inline-block rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
                    {story.faiths_involved}
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Shared Community Projects (Curated Static Guide) */}
      <section className="rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <HandHeart className="h-5 w-5 text-[var(--sage-dark)]" />
          <h2 className="text-xl font-bold text-[var(--navy)] sm:text-2xl">
            {locale === "my"
              ? "အတူတကွ စတင်နိုင်သော ပရဟိတ လှုပ်ရှားမှုများ"
              : "Shared Community Projects You Can Start"}
          </h2>
        </div>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {locale === "my"
            ? "Community Makers များအနေဖြင့် မိမိတို့မြို့နယ်တွင် ဘာသာမရွေး အတူလုပ်ဆောင်နိုင်သော လက်တွေ့အစီအစဉ်များ။"
            : "Practical, low-barrier initiatives any local group can launch across faiths."}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {COMMUNITY_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-[var(--border-warm)] bg-white p-5"
            >
              <h3 className="text-sm font-bold text-[var(--navy)]">
                {project.title[locale]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.description[locale]}
              </p>
              <p className="mt-3 rounded-xl bg-[var(--bg-cream)] p-3 text-[11px] font-medium text-[var(--sage-dark)]">
                {project.howToStart[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
