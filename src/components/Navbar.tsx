"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Globe, LogIn, Menu, Moon, Sun, User, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/teachings", label: t.nav.teachings },
    { href: "/faiths", label: t.nav.faiths },
    { href: "/scriptures", label: locale === "my" ? "ကျမ်းစာများ" : "Scriptures" },
    { href: "/forum", label: locale === "my" ? "ဆွေးနွေးခန်း" : "Forum" },
    { href: "/about", label: t.nav.about },
    { href: "/join", label: t.nav.join },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-warm)] bg-[var(--bg-cream)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 group sm:gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border-warm)] bg-white shadow-sm sm:h-10 sm:w-10">
            <Image
              src="/logo.png"
              alt="Agape Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold tracking-tight text-[var(--navy)] group-hover:text-[var(--sage)] transition-colors sm:text-lg">
              {t.brand.name}
            </span>
            <span className="hidden text-[11px] text-[var(--text-muted)] sm:block">
              {t.brand.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-all ${
                  active
                    ? "bg-[var(--sage)] text-white shadow-sm"
                    : "text-[var(--navy)] hover:bg-[var(--sage-soft)] hover:text-[var(--sage-dark)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth, Language Toggle & Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/sanctuary"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:gap-1.5 sm:px-3 sm:text-xs ${
              pathname === "/sanctuary"
                ? "bg-[var(--navy)] text-white"
                : user
                  ? "border border-[var(--sage)] bg-[var(--sage-soft)] text-[var(--sage-dark)] hover:bg-[var(--sage)] hover:text-white"
                  : "border border-[var(--border-warm)] bg-white text-[var(--navy)] hover:border-[var(--sage)] hover:bg-[var(--sage-soft)]"
            }`}
          >
            {user ? (
              <>
                <User className="h-3.5 w-3.5" />
                <span>{locale === "my" ? "ကိုယ်ပိုင်" : "My Space"}</span>
              </>
            ) : (
              <>
                <LogIn className="h-3.5 w-3.5 text-[var(--sage)]" />
                <span>{locale === "my" ? "ဝင်ရန်" : "Sign In"}</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-warm)] bg-white text-[var(--navy)] shadow-xs transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to night reading mode"}
            title={theme === "dark" ? "Day Mode" : "Night Reading Mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[var(--navy)]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[var(--navy)] shadow-xs transition hover:border-[var(--sage)] hover:bg-[var(--sage-soft)] cursor-pointer sm:gap-1.5 sm:px-3 sm:text-xs"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--sage)]" />
            <span className="sm:hidden">{locale === "my" ? "EN" : "မြန်မာ"}</span>
            <span className="hidden sm:inline">
              {locale === "my" ? "မြန်မာ | EN" : "EN | မြန်မာ"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-warm)] bg-white p-2 text-[var(--navy)] lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-[var(--border-warm)] bg-[var(--bg-cream)] px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--sage)] text-white"
                      : "text-[var(--navy)] hover:bg-[var(--sage-soft)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
