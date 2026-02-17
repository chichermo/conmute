"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getCityDetail } from "@/services/api";
import { QRCode } from "@/components/QRCode";

interface TransportOperator {
  id: string;
  name: string;
  types: string[];
  region: string;
  website: string;
  appStore: string;
  playStore: string;
  ticketUrl?: string;
  planUrl?: string;
}

interface CityUsefulLink {
  id: string;
  purposeKey: string;
  label: string;
  url: string;
  description?: string;
}

interface CityDetail {
  id: string;
  nameEn: string;
  nameNl: string;
  nameFr: string;
  region: string;
  transportOperators: string[];
  usefulLinks: CityUsefulLink[];
  website: string;
  registrationUrl?: string;
  contactPhone?: string;
}

export default function CityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [city, setCity] = useState<CityDetail | null>(null);
  const [operators, setOperators] = useState<TransportOperator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => setMounted(true), []);

  const lang = i18n.language?.slice(0, 2) || "en";
  const cityName = city
    ? lang === "nl"
      ? city.nameNl
      : lang === "fr"
        ? city.nameFr
        : city.nameEn
    : "";

  useEffect(() => {
    const id = params.id as string;
    if (!id) return;
    getCityDetail(id)
      .then((res: { city: CityDetail; operators: TransportOperator[] }) => {
        setCity(res.city);
        setOperators(res.operators || []);
      })
      .catch(() => router.push("/integrations"))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  const getTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      bus: t("cityDetail.bus", "Bus"),
      tram: t("cityDetail.tram", "Tranvía"),
      metro: t("cityDetail.metro", "Metro"),
      train: t("cityDetail.train", "Tren"),
    };
    return map[type] || type;
  };

  const getPurposeLabel = (key: string) => {
    return t(`cityDetail.purpose.${key}`, key);
  };

  if (loading || !city) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
        <p className="mt-4 text-slate-500">{mounted ? t("common.loading") : "Loading..."}</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <Link
        href="/integrations"
        className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800/90 hover:text-slate-50"
      >
        ← {t("guides.back")}
      </Link>

      <header className="overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-800 via-slate-700 to-teal-800 px-6 py-8 text-white shadow-xl dark:border-slate-700 sm:px-10 sm:py-10">
        <h1 className="text-3xl font-bold sm:text-4xl">{cityName}</h1>
        <p className="mt-2 text-slate-200/90">
          {city.nameNl} / {city.nameFr}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={city.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-white/25"
          >
            {t("integrations.website")} →
          </a>
          {city.contactPhone && (
            <a
              href={`tel:${city.contactPhone}`}
              className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-white/25"
            >
              📞 {city.contactPhone}
            </a>
          )}
        </div>
      </header>

      {/* Transporte: compañías, apps, enlaces */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">🚌</span>
          {t("cityDetail.transportInCity", "Transporte en tu ciudad")}
        </h2>
        <p className="mb-8 text-slate-300">
          {t("cityDetail.transportIntro", "Compañías que operan aquí, apps y webs para billetes y planes.")}
        </p>

        <div className="space-y-8">
          {operators.map((op) => (
            <div
              key={op.id}
              className="overflow-hidden rounded-xl border border-slate-700/90 bg-slate-800/50 p-6"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-50">{op.name}</h3>
                  <p className="text-sm text-slate-400">{op.region}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {op.types.map((tp) => (
                      <span
                        key={tp}
                        className="rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-900/50 dark:text-teal-300"
                      >
                        {getTypeLabel(tp)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0">
                  <QRCode url={op.website} size={130} alt={`QR ${op.name}`} className="shadow-md" />
                  <p className="mt-2 text-center text-xs text-slate-400">Escanea</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <a
                  href={op.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-sm font-medium text-slate-200 hover:border-teal-500 hover:bg-teal-500/20"
                >
                  🌐 {t("integrations.website")}
                </a>
                <a
                  href={op.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 hover:border-teal-400 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-600 dark:hover:bg-teal-950/50"
                >
                  📱 App Store
                </a>
                <a
                  href={op.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 hover:border-teal-400 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-600 dark:hover:bg-teal-950/50"
                >
                  🤖 Play Store
                </a>
                {op.ticketUrl && (
                  <a
                    href={op.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-teal-500/50 bg-teal-500/20 px-4 py-3 text-sm font-medium text-teal-300 hover:border-teal-400 hover:bg-teal-500/30"
                  >
                    🎫 {t("cityDetail.tickets", "Billetes")}
                  </a>
                )}
                {op.planUrl && (
                  <a
                    href={op.planUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 hover:border-teal-400 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-600 dark:hover:bg-teal-950/50"
                  >
                    🗺️ {t("cityDetail.planner", "Planificador")}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enlaces útiles: qué página visitar para qué */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">📋</span>
          {t("cityDetail.usefulLinks", "Enlaces útiles")}
        </h2>
        <p className="mb-8 text-slate-300">
          {t("cityDetail.usefulLinksIntro", "Qué webs visitar para cada trámite.")}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {city.usefulLinks.map((link) => (
            <div
              key={link.id}
              className="flex flex-col gap-4 rounded-xl border border-slate-700/90 bg-slate-800/50 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-slate-50">
                  {getPurposeLabel(link.purposeKey)}
                </h4>
                {link.description && (
                  <p className="mt-1 text-sm text-slate-400">{link.description}</p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <QRCode url={link.url} size={90} alt={`QR ${link.label}`} />
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-teal-700"
                >
                  {t("cityDetail.openLink", "Abrir")} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QR principal: web del ayuntamiento */}
      <section className="rounded-xl border-2 border-dashed border-teal-500/50 bg-teal-950/30 p-6 sm:p-8">
        <h2 className="mb-2 text-lg font-semibold text-slate-50">
          {t("cityDetail.qrMunicipality", "QR - Web oficial del ayuntamiento")}
        </h2>
        <p className="mb-4 text-sm text-slate-300">
          {t("cityDetail.qrMunicipalityDesc", "Escanea para acceder rápido desde tu móvil.")}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <QRCode url={city.website} size={160} alt="QR Ayuntamiento" />
          {city.registrationUrl && city.registrationUrl !== city.website && (
            <>
              <div className="h-16 w-px bg-slate-600" />
              <div>
                <p className="text-sm font-medium text-slate-300">
                  {t("cityDetail.qrRegistration", "QR - Registro de población")}
                </p>
                <QRCode url={city.registrationUrl} size={160} alt="QR Registro" />
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
