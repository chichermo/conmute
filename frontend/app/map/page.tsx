"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { MapView } from "@/components/MapView";
import { useStore } from "@/store/useStore";

export default function MapPage() {
  const { t } = useTranslation();
  const { routeResult } = useStore();
  const co2Kg = routeResult?.bestOption?.co2Kg ?? 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        {t("map.title")}
      </h1>
      <MapView co2Kg={co2Kg} carbonLabel={t("map.carbonFootprint")} />
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {t("map.carbonFootprint")}: <strong>{co2Kg} {t("map.kgLabel")}</strong>
        </p>
      </div>
      <Link
        href="/"
        className="inline-block text-teal-600 hover:underline dark:text-teal-400"
      >
        ← {t("home.search")}
      </Link>
    </div>
  );
}
