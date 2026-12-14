"use client";

import React from "react";
import { HandHeart, MapPin, MessageSquarePlus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMUNITY_PROJECTS, REAL_LIFE_STORIES } from "@/data/stories";

export function CommunityStoriesSection({
  onSelectShareStory,
}: {
  onSelectShareStory: () => void;
}) {
  const { locale } = useLanguage();

  return (
    <div className="mt-16 space-y-12">
      {/* Real-Life Stories */}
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
                ? "မတူညီသော ဘာသာဝင်များ အတူတကွ ကူညီစာနာခဲ့ကြသည့် ဖြစ်ရပ်မှန် ဇာတ်လမ်းများ။"
                : "True stories of neighbors across faiths stepping up for one another."}
            </p>
          </div>
          <button
            type="button"
            onClick={onSelectShareStory}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-white px-4 py-2 text-xs font-semibold text-[var(--navy)] shadow-xs transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-[var(--sage)]" />
            <span>
              {locale === "my" ? "သင့်ဇာတ်လမ်းကို မျှဝေရန်" : "Share Your Story"}
            </span>
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {REAL_LIFE_STORIES.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--earth)]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{story.location[locale]}</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--navy)]">
                  {story.title[locale]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {story.summary[locale]}
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--border-warm)] pt-3">
                <span className="inline-block rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
                  {story.faithsInvolved[locale]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shared Community Projects */}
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
