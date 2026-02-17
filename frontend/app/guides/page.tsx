"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { getGuides, getGuideCategories } from "@/services/api";

interface Guide {
  _id: string;
  slug: string;
  category: string;
  title: Record<string, string>;
  order: number;
  icon?: string;
}

interface Category {
  id: string;
  nameKey: string;
  icon: string;
}

export default function GuidesPage() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    Promise.all([getGuides(), getGuideCategories()])
      .then(([gRes, cRes]) => {
        setGuides(gRes.guides || []);
        setCategories(cRes.categories || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const lang = i18n.language?.slice(0, 2) || "en";
  const getTitle = (guide: Guide) =>
    guide.title?.[lang] || guide.title?.en || guide.title?.es || Object.values(guide.title || {})[0] || guide.slug;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
        <p className="mt-4 text-slate-500">{mounted ? t("common.loading") : "Loading..."}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl">
          {t("guides.title")}
        </h1>
        <p className="mt-3 text-slate-300 leading-relaxed">
          {t("guides.subtitle")}
        </p>
      </header>

      {categories.map((cat) => {
        const catGuides = guides.filter((g) => g.category === cat.id);
        if (catGuides.length === 0) return null;
        return (
          <section key={cat.id} className="page-section">
            <div className="section-header">
              <span className="section-header-icon">{cat.icon}</span>
              <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
                {t(cat.nameKey)}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {catGuides.map((g) => (
                <Link
                  key={g._id}
                  href={`/guides/${g.slug}`}
                  className="group flex items-start gap-4 rounded-xl border border-slate-700/90 bg-[#141820] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl hover:shadow-teal-900/5"
                >
                  <span className="text-2xl" aria-hidden>{g.icon || "📄"}</span>
                  <span className="font-medium text-slate-50 group-hover:text-teal-400">
                    {getTitle(g)}
                  </span>
                  <span className="ml-auto text-teal-400" aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
