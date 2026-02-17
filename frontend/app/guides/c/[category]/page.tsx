"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getGuides } from "@/services/api";

interface Guide {
  _id: string;
  slug: string;
  category: string;
  title: Record<string, string>;
  order: number;
  icon?: string;
}

const CATEGORY_ICONS: Record<string, string> = {
  transport: "🚌",
  health: "🏥",
  shopping: "🛒",
  admin: "📋",
  daily: "⚡",
};

export default function GuideCategoryPage() {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const category = params.category as string;
  const [mounted, setMounted] = useState(false);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    getGuides(category)
      .then((res) => setGuides(res.guides || []))
      .catch(() => setGuides([]))
      .finally(() => setLoading(false));
  }, [category]);

  const lang = i18n.language?.slice(0, 2) || "en";
  const getTitle = (guide: Guide) =>
    guide.title?.[lang] || guide.title?.en || guide.title?.es || Object.values(guide.title || {})[0] || guide.slug;

  if (loading) return <p className="py-16">{mounted ? t("common.loading") : "Loading..."}</p>;

  return (
    <div className="space-y-6">
      <Link href="/guides" className="text-teal-600 hover:underline dark:text-teal-400">
        ← {t("guides.back")}
      </Link>
      <h1 className="flex items-center gap-2 text-2xl font-bold">
        <span>{CATEGORY_ICONS[category] || "📄"}</span>
        {t(`guides.category.${category}`)}
      </h1>
      {guides.length === 0 ? (
        <p className="text-slate-500">{t("guides.noGuides")}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g._id}
              href={`/guides/${g.slug}`}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500"
            >
              <span className="text-xl">{g.icon || "📄"}</span>
              <span className="font-medium">{getTitle(g)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
