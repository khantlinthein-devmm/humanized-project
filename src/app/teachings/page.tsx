"use client";

import React, { useMemo, useState } from "react";
import { BookMarked, Filter } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { QuoteShareActions } from "@/components/QuoteShareActions";
import {
  FAITH_NAMES,
  FaithId,
  TEACHINGS,
  TOPICS,
  TopicId,
} from "@/data/teachings";

const TOPIC_ORDER: TopicId[] = ["compassion", "peace", "integrity", "forgiveness"];
const FAITH_ORDER: FaithId[] = ["buddhism", "christianity", "islam", "hinduism"];

export default function TeachingsPage() {
  const { locale, t } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState<TopicId | "all">("all");
  const [selectedFaith, setSelectedFaith] = useState<FaithId | "all">("all");

  const filteredTeachings = useMemo(() => {
    return TEACHINGS.filter((item) => {
      const topicMatch = selectedTopic === "all" || item.topic === selectedTopic;
      const faithMatch = selectedFaith === "all" || item.faith === selectedFaith;
      return topicMatch && faithMatch;
    });
  }, [selectedTopic, selectedFaith]);

  const visibleTopics =
    selectedTopic === "all" ? TOPIC_ORDER : [selectedTopic];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {t.teachingsPage.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.teachingsPage.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mt-10 rounded-2xl border border-[var(--border-warm)] bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Topic Filter */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--navy)]">
              <Filter className="h-3.5 w-3.5 text-[var(--sage)]" />
              <span>{t.teachingsPage.filterTopic}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedTopic === "all"}
                onClick={() => setSelectedTopic("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selectedTopic === "all"
                    ? "bg-[var(--sage)] text-white"
                    : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                }`}
              >
                {t.teachingsPage.allTopics}
              </button>
              {TOPIC_ORDER.map((topicId) => (
                <button
                  key={topicId}
                  type="button"
                  aria-pressed={selectedTopic === topicId}
                  onClick={() => setSelectedTopic(topicId)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    selectedTopic === topicId
                      ? "bg-[var(--sage)] text-white"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                  }`}
                >
                  {TOPICS[topicId].label[locale]}
                </button>
              ))}
            </div>
          </div>

          {/* Faith Filter */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--navy)]">
              <BookMarked className="h-3.5 w-3.5 text-[var(--earth)]" />
              <span>{t.teachingsPage.filterFaith}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedFaith === "all"}
                onClick={() => setSelectedFaith("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selectedFaith === "all"
                    ? "bg-[var(--navy)] text-white"
                    : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                }`}
              >
                {t.teachingsPage.allFaiths}
              </button>
              {FAITH_ORDER.map((faithId) => (
                <button
                  key={faithId}
                  type="button"
                  aria-pressed={selectedFaith === faithId}
                  onClick={() => setSelectedFaith(faithId)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    selectedFaith === faithId
                      ? "bg-[var(--navy)] text-white"
                      : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                  }`}
                >
                  {FAITH_NAMES[faithId][locale]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-side Teachings Grouped by Topic */}
      <div className="mt-10 space-y-12">
        {filteredTeachings.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-warm)] bg-white p-10 text-center text-sm text-[var(--text-muted)]">
            {t.teachingsPage.emptyState}
          </div>
        ) : (
          visibleTopics.map((topicId) => {
            const entries = filteredTeachings.filter((e) => e.topic === topicId);
            if (entries.length === 0) return null;

            return (
              <section key={topicId} className="space-y-5">
                <div className="border-l-4 border-[var(--sage)] pl-4">
                  <h2 className="text-xl font-bold text-[var(--navy)] sm:text-2xl">
                    {TOPICS[topicId].label[locale]}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {TOPICS[topicId].description[locale]}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {entries.map((entry) => (
                    <article
                      key={entry.id}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-white p-6 shadow-xs transition hover:border-[var(--sage)]"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--sage-soft)] px-3 py-1 text-xs font-semibold text-[var(--sage-dark)]">
                            {FAITH_NAMES[entry.faith][locale]}
                          </span>
                        </div>

                        <blockquote className="font-serif-quote text-base leading-relaxed text-[var(--navy)] sm:text-lg">
                          “{entry.quote[locale]}”
                        </blockquote>
                      </div>

                      <div className="mt-5 border-t border-[var(--border-warm)] pt-4">
                        <p className="text-xs font-semibold text-[var(--earth)]">
                          {t.teachingsPage.sourceLabel}: {entry.source[locale]}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {entry.reflection[locale]}
                        </p>
                        <QuoteShareActions entry={entry} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Scriptural Accuracy Note */}
      <aside className="mt-14 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-6">
        <h3 className="text-sm font-semibold text-[var(--navy)]">
          {t.teachingsPage.accuracyTitle}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          {t.teachingsPage.accuracyDesc}
        </p>
      </aside>
    </div>
  );
}
