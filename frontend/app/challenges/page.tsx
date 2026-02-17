"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getChallenges } from "@/services/api";

interface Challenge {
  _id: string;
  title: string;
  description: string;
  rewardPoints: number;
  premiumOnly: boolean;
}

export default function ChallengesPage() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    getChallenges()
      .then((data) => setChallenges(data.challenges || []))
      .catch(() => setChallenges([]))
      .finally(() => setLoading(false));
  }, []);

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
          {t("challenges.title")}
        </h1>
      </header>

      {challenges.length === 0 ? (
        <div className="rounded-xl border border-slate-700/90 bg-[#141820] p-12 text-center shadow-xl">
          <p className="text-slate-300">
            {t("challenges.noChallenges")}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {challenges.map((c) => (
            <div
              key={c._id}
              className="rounded-xl border border-slate-700/90 bg-[#141820] p-5 shadow-xl transition-all hover:border-teal-500/40 hover:shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-50">
                  {c.title}
                </h3>
                {c.premiumOnly && (
                  <span className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                    {t("challenges.premiumOnly")}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-300">
                {c.description}
              </p>
              <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-teal-400">
                <span aria-hidden>+</span>
                {c.rewardPoints} {t("challenges.rewardPoints")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
