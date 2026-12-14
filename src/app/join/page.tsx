"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CommunityStoriesSection } from "@/components/CommunityStoriesSection";

export default function JoinPage() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(0);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          interest: t.joinPage.interests[interest] || "",
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        locale === "my"
          ? "ပေးပို့ရာတွင် အခက်အခဲရှိနေပါသည်။ ခဏနေမှ ထပ်မံကြိုးစားကြည့်ပါ။"
          : "Something went wrong while submitting. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
  };

  const handleSelectShareStory = () => {
    setSubmitted(false);
    setInterest(2); // "Share a Real-Life Interfaith Story"
    document.getElementById("join-form-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {t.joinPage.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.joinPage.subtitle}
        </p>
      </div>

      <div id="join-form-section" className="mt-12 grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-8 lg:col-span-3">
          <h2 className="text-xl font-bold text-[var(--navy)]">
            {t.joinPage.formTitle}
          </h2>

          {submitted ? (
            <div className="mt-6 rounded-2xl border border-[var(--sage)]/30 bg-[var(--sage-soft)] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--sage-dark)]" />
              <h3 className="mt-3 text-lg font-semibold text-[var(--navy)]">
                {t.joinPage.successTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {t.joinPage.successDesc}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 rounded-full border border-[var(--border-warm)] bg-white px-5 py-2 text-xs font-semibold text-[var(--navy)] transition hover:bg-[var(--bg-cream)] cursor-pointer"
              >
                OK
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  {t.joinPage.nameLabel}
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.joinPage.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-sm text-[var(--navy)] outline-none transition focus:border-[var(--sage)] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  {t.joinPage.emailLabel}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.joinPage.emailPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-sm text-[var(--navy)] outline-none transition focus:border-[var(--sage)] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  {t.joinPage.interestLabel}
                </label>
                <select
                  id="interest"
                  value={interest}
                  onChange={(e) => setInterest(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-sm text-[var(--navy)] outline-none transition focus:border-[var(--sage)] focus:bg-white"
                >
                  {t.joinPage.interests.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  {t.joinPage.messageLabel}
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.joinPage.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-2.5 text-sm text-[var(--navy)] outline-none transition focus:border-[var(--sage)] focus:bg-white"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--sage)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sage-dark)] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting
                    ? locale === "my"
                      ? "ပေးပို့နေပါသည်..."
                      : "Sending..."
                    : t.joinPage.submitBtn}
                </span>
              </button>
            </form>
          )}
        </section>

        {/* Upcoming Roadmap */}
        <aside className="space-y-5 lg:col-span-2">
          <div className="rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--navy)]">
              <Clock className="h-4 w-4 text-[var(--earth)]" />
              <h2>{t.joinPage.roadmapTitle}</h2>
            </div>

            <div className="mt-5 space-y-4">
              {t.joinPage.roadmapItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-warm)] bg-white p-4"
                >
                  <span className="inline-block rounded-full bg-[var(--sage-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
                    {item.status}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-[var(--navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <CommunityStoriesSection onSelectShareStory={handleSelectShareStory} />
    </div>
  );
}
