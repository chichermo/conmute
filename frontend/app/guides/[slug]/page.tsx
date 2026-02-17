"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getGuide } from "@/services/api";

export default function GuideDetailPage() {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [mounted, setMounted] = useState(false);
  const [guide, setGuide] = useState<{
    title: Record<string, string>;
    content: Record<string, string>;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!slug) return;
    getGuide(slug)
      .then((res) => setGuide(res.guide))
      .catch(() => router.push("/guides"))
      .finally(() => setLoading(false));
  }, [slug, router]);

  const lang = i18n.language?.slice(0, 2) || "en";
  const title = guide?.title?.[lang] || guide?.title?.en || guide?.title?.es || Object.values(guide?.title || {})[0];
  const content = guide?.content?.[lang] || guide?.content?.en || guide?.content?.es || Object.values(guide?.content || {})[0] || "";

  if (loading) return <p className="py-16">{mounted ? t("common.loading") : "Loading..."}</p>;
  if (!guide) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/guides" className="text-teal-600 hover:underline dark:text-teal-400">
        ← {t("guides.back")}
      </Link>
      <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{title}</h1>
        <div className="mt-6 whitespace-pre-line text-slate-700 dark:text-slate-300">
          {content}
        </div>
      </article>
    </div>
  );
}
