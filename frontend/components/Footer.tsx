"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const year = new Date().getFullYear();

  if (!mounted) {
    return (
      <footer className="mt-auto border-t border-slate-800 bg-[#0c0f14]/80">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">EcoCommute BE</span>
            <span className="text-sm text-slate-500">© {year}</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-auto border-t border-slate-800/90 bg-[#0c0f14]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-100"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white text-sm font-bold">
                E
              </span>
              EcoCommute BE
            </Link>
            <p className="mt-2 max-w-xs text-sm text-slate-300">
              {t("footer.tagline", "Your guide to sustainable mobility in Belgium")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t("nav.home")}
              </h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("footer.home")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t("nav.guides")}
              </h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/guides" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("guides.title")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t("nav.integrations")}
              </h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/integrations" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("integrations.title")}
                  </Link>
                </li>
                <li>
                  <Link href="/routes" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("routes.title")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t("footer.legal", "Legal")}
              </h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link href="/faq" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("nav.faq")}
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="text-sm text-slate-300 hover:text-teal-400">
                    {t("nav.profile")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            © {year} EcoCommute BE. {t("footer.rights", "All rights reserved")}
          </p>
        </div>
      </div>
    </footer>
  );
}
