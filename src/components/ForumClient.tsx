"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Database,
  Flag,
  Heart,
  Loader2,
  MessageCircle,
  Plus,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FORUM_CATEGORIES,
  ForumCategory,
  ForumPost,
  ForumReply,
} from "@/data/forumSeed";

const STORAGE_KEY = "agape-forum-prototype-posts";
const CATEGORIES: (ForumCategory | "all")[] = [
  "all",
  "general",
  "reflections",
  "projects",
  "questions",
];

export function ForumClient() {
  const { locale } = useLanguage();
  const [mode, setMode] = useState<"database" | "prototype">("prototype");
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [category, setCategory] = useState<ForumCategory | "all">("all");
  const [search, setSearch] = useState("");

  // New Post Form
  const [showNewForm, setShowNewForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postCategory, setPostCategory] = useState<ForumCategory>("general");
  const [authorName, setAuthorName] = useState("");
  const [faithTag, setFaithTag] = useState("");
  const [agreedGuidelines, setAgreedGuidelines] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Replies UI
  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replying, setReplying] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      try {
        const res = await fetch("/api/forum");
        const json = (await res.json()) as {
          mode: "database" | "prototype";
          posts: ForumPost[];
        };
        setMode(json.mode);

        if (json.mode === "prototype") {
          const saved = window.localStorage.getItem(STORAGE_KEY);
          if (saved) {
            setPosts(JSON.parse(saved) as ForumPost[]);
          } else {
            setPosts(json.posts);
          }
        } else {
          setPosts(json.posts);
        }
      } catch {
        setPosts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const persistIfPrototype = (nextPosts: ForumPost[]) => {
    if (mode === "prototype") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPosts));
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !authorName.trim() || !agreedGuidelines) {
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/forum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          category: postCategory,
          author_name: authorName.trim(),
          faith_tag: faithTag.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const json = (await res.json()) as { post: ForumPost };
      const updated = [json.post, ...posts];
      setPosts(updated);
      persistIfPrototype(updated);
      setTitle("");
      setContent("");
      setShowNewForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (postId: string) => {
    const updated = posts.map((p) =>
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updated);
    persistIfPrototype(updated);

    await fetch(`/api/forum/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like" }),
    }).catch(() => {});
  };

  const handleFlag = async (postId: string) => {
    const confirmed = window.confirm(
      locale === "my"
        ? "ဤပို့စ်သည် အပြန်အလှန် လေးစားမှု စည်းမျဉ်းနှင့် မကိုက်ညီကြောင်း သတင်းပို့လိုပါသလား။"
        : "Report this post for violating Agape's Principles of Dialogue?"
    );
    if (!confirmed) return;

    const updated = posts.filter((p) => p.id !== postId);
    setPosts(updated);
    persistIfPrototype(updated);

    await fetch(`/api/forum/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "flag" }),
    }).catch(() => {});
  };

  const handleAddReply = async (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!replyText.trim() || !replyAuthor.trim()) return;
    setReplying(true);
    try {
      const res = await fetch(`/api/forum/${postId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reply",
          content: replyText.trim(),
          author_name: replyAuthor.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const json = (await res.json()) as { reply: ForumReply };
      const updated = posts.map((p) =>
        p.id === postId ? { ...p, replies: [...p.replies, json.reply] } : p
      );
      setPosts(updated);
      persistIfPrototype(updated);
      setReplyText("");
    } finally {
      setReplying(false);
    }
  };

  const visiblePosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch = category === "all" || p.category === category;
      const searchMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.author_name.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [posts, category, search]);

  return (
    <div className="space-y-6">
      {/* Respectful Dialogue Banner + Mode Badge */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-sand)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sage-dark)]" />
          <p className="text-xs leading-relaxed text-[var(--navy)] sm:text-sm">
            {locale === "my"
              ? "ဆွေးနွေးခန်းအတွင်း ဘာသာတိုင်းကို တန်းတူလေးစား၍ အမုန်းစကားကင်းစွာ ပြောဆိုကြပါရန် မေတ္တာရပ်ခံပါသည်။ "
              : "Please honor every faith equally and speak with kindness and curiosity. "}
            <Link
              href="/about"
              className="font-semibold text-[var(--sage-dark)] underline underline-offset-2"
            >
              {locale === "my" ? "စည်းမျဉ်းများ ဖတ်ရန်" : "Read Principles of Dialogue"}
            </Link>
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border-warm)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--earth)] sm:self-center">
          <Database className="h-3.5 w-3.5 text-[var(--sage)]" />
          <span>
            {mode === "database"
              ? "Supabase Live DB"
              : locale === "my"
                ? "Prototype Mode (Supabase Ready)"
                : "Prototype Mode (Supabase Ready)"}
          </span>
        </span>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-warm)] bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                category === cat
                  ? "bg-[var(--sage)] text-white"
                  : "border border-[var(--border-warm)] bg-[var(--bg-cream)] text-[var(--navy)] hover:bg-[var(--sage-soft)]"
              }`}
            >
              {cat === "all"
                ? locale === "my"
                  ? "အားလုံး"
                  : "All"
                : FORUM_CATEGORIES[cat][locale]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-52 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={locale === "my" ? "ဆွေးနွေးချက် ရှာရန်..." : "Search topics..."}
              className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] py-2 pl-8 pr-3 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowNewForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{locale === "my" ? "ခေါင်းစဉ်အသစ် တင်ရန်" : "New Topic"}</span>
          </button>
        </div>
      </div>

      {/* Create New Post Form */}
      {showNewForm && (
        <form
          onSubmit={handleCreatePost}
          className="rounded-3xl border border-[var(--sage)]/40 bg-white p-6 shadow-sm space-y-4"
        >
          <h2 className="text-lg font-bold text-[var(--navy)]">
            {locale === "my" ? "ဆွေးနွေးချက်အသစ် စတင်ရန်" : "Start a Respectful Discussion"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--navy)]">
                {locale === "my" ? "သင်၏ အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={locale === "my" ? "ဥပမာ - Ko Min" : "e.g. Ko Min"}
                className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--navy)]">
                {locale === "my" ? "ကဏ္ဍ" : "Category"}
              </label>
              <select
                value={postCategory}
                onChange={(e) => setPostCategory(e.target.value as ForumCategory)}
                className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
              >
                {(Object.keys(FORUM_CATEGORIES) as ForumCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {FORUM_CATEGORIES[cat][locale]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--navy)]">
                {locale === "my" ? "ယုံကြည်မှု / အဖွဲ့အစည်း (Optional)" : "Faith / Background (Optional)"}
              </label>
              <input
                type="text"
                value={faithTag}
                onChange={(e) => setFaithTag(e.target.value)}
                placeholder={locale === "my" ? "ဥပမာ - ဗုဒ္ဓဘာသာ / Volunteer" : "e.g. Buddhist / Volunteer"}
                className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--navy)]">
              {locale === "my" ? "ခေါင်းစဉ် *" : "Topic Title *"}
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                locale === "my"
                  ? "ဆွေးနွေးလိုသော အကြောင်းအရာ ခေါင်းစဉ်..."
                  : "What would you like to discuss?"
              }
              className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--navy)]">
              {locale === "my" ? "အကြောင်းအရာ *" : "Message *"}
            </label>
            <textarea
              required
              minLength={5}
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={
                locale === "my"
                  ? "သင်၏ အတွေးအမြင်၊ မေးခွန်း သို့မဟုတ် ပရဟိတ အစီအစဉ်ကို ရေးသားပါ..."
                  : "Share your thoughts, question, or community initiative..."
              }
              className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--navy)] outline-none focus:border-[var(--sage)]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[var(--text-muted)] cursor-pointer">
            <input
              type="checkbox"
              required
              checked={agreedGuidelines}
              onChange={(e) => setAgreedGuidelines(e.target.checked)}
              className="mt-0.5 accent-[var(--sage)]"
            />
            <span>
              {locale === "my"
                ? "Agape ၏ အပြန်အလှန် လေးစားမှု စည်းမျဉ်းများ (Principles of Dialogue) ကို လိုက်နာ၍ ယဉ်ကျေးစွာ ဆွေးနွေးပါမည်။"
                : "I agree to follow Agape's Principles of Dialogue with mutual respect and zero hate speech."}
            </span>
          </label>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="rounded-full border border-[var(--border-warm)] px-4 py-2 text-xs font-medium text-[var(--navy)] cursor-pointer"
            >
              {locale === "my" ? "မလုပ်တော့ပါ" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sage)] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>
                {submitting
                  ? locale === "my"
                    ? "တင်နေပါသည်..."
                    : "Posting..."
                  : locale === "my"
                    ? "ပို့စ်တင်မည်"
                    : "Post Topic"}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* Posts List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-sm text-[var(--text-muted)]">
          <Loader2 className="h-6 w-6 animate-spin text-[var(--sage)]" />
          <p className="mt-2">{locale === "my" ? "ဆွေးနွေးချက်များ ဖွင့်နေပါသည်..." : "Loading discussions..."}</p>
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-warm)] bg-white p-10 text-center text-sm text-[var(--text-muted)]">
          {locale === "my" ? "ဆွေးနွေးချက် မတွေ့ရှိသေးပါ။" : "No discussions found."}
        </div>
      ) : (
        <div className="space-y-4">
          {visiblePosts.map((post) => {
            const isOpen = openPostId === post.id;
            return (
              <article
                key={post.id}
                className="rounded-3xl border border-[var(--border-warm)] bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--sage-soft)] px-3 py-0.5 text-[11px] font-semibold text-[var(--sage-dark)]">
                      {FORUM_CATEGORIES[post.category][locale]}
                    </span>
                    <span className="text-xs font-semibold text-[var(--navy)]">
                      {post.author_name}
                    </span>
                    {post.faith_tag && (
                      <span className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-2.5 py-0.5 text-[10px] text-[var(--earth)]">
                        {post.faith_tag}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[var(--navy)]">
                  {post.title}
                </h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--text-muted)]">
                  {post.content}
                </p>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleLike(post.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1.5 text-xs font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
                    >
                      <Heart className="h-3.5 w-3.5 text-[var(--sage)]" />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOpenPostId(isOpen ? null : post.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-cream)] px-3 py-1.5 text-xs font-medium text-[var(--navy)] transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[var(--earth)]" />
                      <span>
                        {post.replies.length}{" "}
                        {locale === "my" ? "ပြန်ကြားချက်" : "Replies"}
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFlag(post.id)}
                    className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] transition hover:text-red-600 cursor-pointer"
                    title={locale === "my" ? "သတင်းပို့ရန်" : "Report post"}
                  >
                    <Flag className="h-3 w-3" />
                    <span>{locale === "my" ? "သတင်းပို့ရန်" : "Report"}</span>
                  </button>
                </div>

                {/* Replies Drawer */}
                {isOpen && (
                  <div className="mt-4 space-y-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/60 p-4">
                    {post.replies.length === 0 ? (
                      <p className="text-xs text-[var(--text-muted)]">
                        {locale === "my"
                          ? "ပြန်ကြားချက် မရှိသေးပါ။ ပထမဆုံး ပါဝင်ဆွေးနွေးလိုက်ပါ။"
                          : "No replies yet. Be the first to respond kindly."}
                      </p>
                    ) : (
                      post.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="rounded-xl border border-[var(--border-warm)] bg-white p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-[var(--navy)]">
                              {reply.author_name}
                              {reply.faith_tag ? ` • ${reply.faith_tag}` : ""}
                            </span>
                            <span className="text-[var(--text-muted)]">
                              {new Date(reply.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--navy)] sm:text-sm">
                            {reply.content}
                          </p>
                        </div>
                      ))
                    )}

                    <form
                      onSubmit={(e) => handleAddReply(e, post.id)}
                      className="flex flex-col gap-2 pt-2 sm:flex-row"
                    >
                      <input
                        type="text"
                        required
                        value={replyAuthor}
                        onChange={(e) => setReplyAuthor(e.target.value)}
                        placeholder={locale === "my" ? "သင်၏ အမည်" : "Your name"}
                        className="rounded-xl border border-[var(--border-warm)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)] sm:w-36"
                      />
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={
                          locale === "my" ? "ပြန်ကြားချက် ရေးသားပါ..." : "Write a respectful reply..."
                        }
                        className="flex-1 rounded-xl border border-[var(--border-warm)] bg-white px-3 py-2 text-xs text-[var(--navy)] outline-none focus:border-[var(--sage)]"
                      />
                      <button
                        type="submit"
                        disabled={replying}
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--sage)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--sage-dark)] disabled:opacity-60 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{locale === "my" ? "ပို့မည်" : "Reply"}</span>
                      </button>
                    </form>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
