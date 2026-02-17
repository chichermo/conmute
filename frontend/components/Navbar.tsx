"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "@/i18n/config";

const FALLBACK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/integrations", label: "Integrations" },
  { href: "/routes", label: "Routes" },
  { href: "/challenges", label: "Challenges" },
  { href: "/faq", label: "FAQ" },
  { href: "/profile", label: "Profile" },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const links = mounted
    ? [
        { href: "/", label: t("nav.home") },
        { href: "/guides", label: t("nav.guides") },
        { href: "/integrations", label: t("nav.integrations") },
        { href: "/routes", label: t("nav.routes") },
        { href: "/challenges", label: t("nav.challenges") },
        { href: "/faq", label: t("nav.faq") },
        { href: "/profile", label: t("nav.profile") },
      ]
    : FALLBACK_LINKS;

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
    if (typeof window !== "undefined") {
      document.documentElement.lang = code;
      document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    }
  };

  const navLink = (href: string, label: string, mobile = false) => {
    const active = pathname === href;
    if (mobile) {
      return (
        <Link
          href={href}
          onClick={() => setMobileOpen(false)}
          className={`block rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
            active
              ? "bg-teal-500/20 text-teal-400"
              : "text-slate-200 hover:bg-slate-800/90 hover:text-slate-50"
          }`}
        >
          {label}
        </Link>
      );
    }
    return (
      <Link
        href={href}
        onClick={() => setMobileOpen(false)}
        className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
          active
            ? "bg-teal-500/25 text-teal-400 ring-1 ring-teal-500/30"
            : "text-slate-300 hover:bg-slate-800/90 hover:text-slate-100"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#0c0f14]/98 shadow-xl backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.25rem] lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold text-white shadow-lg shadow-teal-900/30">
            E
          </span>
          <div className="hidden sm:block">
            <span className="block text-base font-bold tracking-tight text-slate-50">
              EcoCommute BE
            </span>
            <span className="block text-xs font-medium text-slate-400">
              Sustainable Mobility
            </span>
          </div>
          <span className="text-base font-bold tracking-tight text-slate-50 sm:hidden">
            EcoCommute
          </span>
        </Link>

        {/* Desktop: links en formato pill */}
        <div className="hidden items-center gap-2 lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/60 p-1">
            {links.map(({ href, label }) => (
              <span key={href}>{navLink(href, label, false)}</span>
            ))}
          </div>
          {mounted && (
            <div className="relative ml-2">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800/80 hover:text-slate-50 transition-all"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
              >
                {SUPPORTED_LANGUAGES.find((l) => l.code === i18n.language)?.name || "EN"}
                <svg className={`h-4 w-4 transition-transform ${langOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-10" aria-hidden onClick={() => setLangOpen(false)} />
                  <ul
                    role="listbox"
                    className="absolute right-0 top-full z-20 mt-2 w-40 overflow-auto rounded-xl border border-slate-700 bg-slate-800/98 py-2 shadow-2xl shadow-black/40"
                  >
                    {SUPPORTED_LANGUAGES.map(({ code, name }) => (
                      <li key={code} role="option">
                        <button
                          type="button"
                          onClick={() => changeLanguage(code)}
                          className={`w-full px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                            i18n.language === code
                              ? "bg-teal-500/25 text-teal-400"
                              : "text-slate-300 hover:bg-slate-700/80 hover:text-slate-100"
                          }`}
                        >
                          {name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-1 lg:hidden">
          {mounted && (
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              className="rounded-xl p-2.5 text-slate-300 hover:bg-slate-800/90 hover:text-slate-50 transition-colors"
              aria-label="Select language"
            >
              <span className="text-sm font-semibold">{i18n.language?.toUpperCase()}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl p-2.5 text-slate-300 hover:bg-slate-800/90 hover:text-slate-50 transition-colors"
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 top-16 z-40 overflow-auto bg-black/80 backdrop-blur-md lg:hidden"
          aria-modal
          role="dialog"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="rounded-b-2xl border-x border-b border-slate-700/80 bg-slate-900/98 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {links.map(({ href, label }) => (
                <span key={href}>{navLink(href, label, true)}</span>
              ))}
            </div>
            {mounted && (
              <div className="mt-4 border-t border-slate-700/80 pt-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{t("profile.language")}</p>
                <div className="flex flex-wrap gap-2">
                  {SUPPORTED_LANGUAGES.map(({ code, name }) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => changeLanguage(code)}
                      className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                        i18n.language === code
                          ? "bg-teal-600 text-white shadow-lg shadow-teal-900/30"
                          : "border border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-600 hover:bg-slate-700/80 hover:text-slate-100"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
