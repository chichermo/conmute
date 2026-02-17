"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { getTransportApps, getMunicipalities, getCommunities, getCities } from "@/services/api";

interface City {
  id: string;
  nameEn: string;
  nameNl: string;
  nameFr: string;
  region: string;
  transportOperators: string[];
}

export default function IntegrationsPage() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [apps, setApps] = useState<Array<{ name: string; operator: string; region: string; appStore: string; playStore: string; website: string }>>([]);
  const [allMunicipalities, setAllMunicipalities] = useState<Array<{ id?: string; nameEn: string; nameNl: string; nameFr: string; website: string; registrationUrl?: string; contactPhone?: string; region: string }>>([]);
  const [communities, setCommunities] = useState<Array<{ name: string; url: string; type: string; description: string }>>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [muniQuery, setMuniQuery] = useState("");
  const [cityQuery, setCityQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    Promise.all([
      getTransportApps(),
      getMunicipalities(),
      getCommunities(),
      getCities(),
    ])
      .then(([a, m, c, citiesRes]) => {
        setApps(a.apps || []);
        setAllMunicipalities(m.municipalities || []);
        setCommunities(c.communities || []);
        setCities(citiesRes.cities || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const municipalities = !muniQuery
    ? allMunicipalities
    : allMunicipalities.filter(
        (m) =>
          m.nameEn.toLowerCase().includes(muniQuery.toLowerCase()) ||
          m.nameNl.toLowerCase().includes(muniQuery.toLowerCase()) ||
          m.nameFr.toLowerCase().includes(muniQuery.toLowerCase())
      );

  const filteredCities = !cityQuery
    ? cities
    : cities.filter(
        (c) =>
          c.nameEn.toLowerCase().includes(cityQuery.toLowerCase()) ||
          c.nameNl.toLowerCase().includes(cityQuery.toLowerCase()) ||
          c.nameFr.toLowerCase().includes(cityQuery.toLowerCase())
      );

  if (!mounted || loading) {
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
          {t("integrations.title")}
        </h1>
        <p className="mt-3 text-slate-300 leading-relaxed">
          {t("integrations.subtitle")}
        </p>
      </header>

      {/* Ciudades: info detallada, transportes, apps, QR */}
      <section className="page-section rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10">
        <div className="section-header">
          <span className="section-header-icon">🏙️</span>
          <h2 className="text-xl font-bold text-slate-50 sm:text-2xl">
            {t("integrations.cities", "Tu ciudad")}
          </h2>
        </div>
        <p className="mb-6 text-slate-300 leading-relaxed">
          {t("integrations.citiesDesc", "Accede a transportes, compañías, apps, webs y códigos QR por ciudad.")}
        </p>
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder={t("integrations.searchCity", "Buscar ciudad")}
            className="w-full max-w-md rounded-xl border border-slate-600 bg-slate-800/90 pl-11 pr-4 py-3 text-slate-50 placeholder:text-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCities.map((city) => (
            <Link
              key={city.id}
              href={`/integrations/cities/${city.id}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl hover:shadow-teal-900/10"
            >
              <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
                city.region === "brussels" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200" :
                city.region === "flanders" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200" :
                "bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200"
              }`}>
                {city.region === "brussels" ? "BXL" : city.region === "flanders" ? "VL" : "WAL"}
              </span>
              <h3 className="pr-16 font-semibold text-slate-50 group-hover:text-teal-400">
                {city.nameEn}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{city.nameNl} / {city.nameFr}</p>
              <p className="mt-3 text-xs text-slate-400">
                {city.transportOperators.length} {t("cityDetail.operators", "operadores")} · QR codes
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-400">
                {t("cityDetail.viewDetail", "Ver detalle")}
                <span className="transition group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Apps oficiales de transporte */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">🚌</span>
          {t("integrations.transportApps")}
        </h2>
        <p className="mb-6 text-slate-300 leading-relaxed">
          {t("integrations.appsDesc", "Apps oficiales con enlaces directos a descargas.")}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apps.map((app) => (
            <div
              key={app.name}
              className="flex flex-col rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl"
            >
              <h3 className="font-semibold text-slate-50">{app.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{app.region}</p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={app.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                >
                  🌐 {t("integrations.website")}
                </a>
                <div className="flex gap-2">
                  <a
                    href={app.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800/80 px-2 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-700/80"
                  >
                    <span>🍎</span> App
                  </a>
                  <a
                    href={app.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800/80 px-2 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-700/80"
                  >
                    <span>▶</span> Play
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ayuntamientos */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">🏛️</span>
          {t("integrations.municipalities")}
        </h2>
        <p className="mb-6 text-slate-300 leading-relaxed">
          {t("integrations.municipalitiesDesc", "Webs oficiales y registro.")}
        </p>
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            value={muniQuery}
            onChange={(e) => setMuniQuery(e.target.value)}
            placeholder={t("integrations.searchMunicipality")}
            className="w-full max-w-md rounded-xl border border-slate-600 bg-slate-800/90 pl-11 pr-4 py-3 text-slate-50 placeholder:text-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {municipalities.map((m) => {
            const cityIds = ["brussels", "antwerp", "ghent", "charleroi", "liege", "leuven", "namur", "mechelen", "bruges", "mons"];
            const hasDetail = m.id && cityIds.includes(m.id);
            return (
              <div
                key={m.id || m.website}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl"
              >
                <div>
                  <h3 className="font-semibold text-slate-50">{m.nameEn}</h3>
                  <p className="mt-1 text-sm text-slate-400">{m.nameNl} / {m.nameFr}</p>
                  {m.contactPhone && (
                    <a href={`tel:${m.contactPhone}`} className="mt-2 flex items-center gap-1.5 text-sm text-slate-300 hover:text-teal-400">
                      📞 {m.contactPhone}
                    </a>
                  )}
                </div>
                <div className="flex shrink-0 flex-col gap-2 text-right">
                  <a href={m.website} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-700">
                    {t("integrations.website")} →
                  </a>
                  {m.registrationUrl && (
                    <a href={m.registrationUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-teal-400 hover:text-teal-300">
                      {t("integrations.registration")} →
                    </a>
                  )}
                  {hasDetail && (
                    <Link href={`/integrations/cities/${m.id}`} className="text-xs font-medium text-slate-400 hover:text-teal-400">
                      {t("cityDetail.viewDetail")} →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mapas y rutas */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">🗺️</span>
          {t("integrations.maps")}
        </h2>
        <p className="mb-6 text-slate-300 leading-relaxed">
          {t("integrations.mapsDesc", "Planificación de rutas y navegación.")}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="https://www.openstreetmap.org"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl"
          >
            <span className="text-3xl" aria-hidden>🗺️</span>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-50 group-hover:text-teal-400">OpenStreetMap</h3>
              <p className="mt-1 text-sm text-slate-400">{t("integrations.osmDesc")}</p>
            </div>
            <span className="text-teal-400" aria-hidden>→</span>
          </a>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl"
          >
            <span className="text-3xl" aria-hidden>📍</span>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-50 group-hover:text-teal-400">Google Maps</h3>
              <p className="mt-1 text-sm text-slate-400">{t("integrations.gmapsDesc")}</p>
            </div>
            <span className="text-teal-400" aria-hidden>→</span>
          </a>
        </div>
      </section>

      {/* Comunidades */}
      <section className="rounded-xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-8">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold text-slate-50">
          <span className="text-3xl">👥</span>
          {t("integrations.communities")}
        </h2>
        <p className="mb-6 text-slate-300 leading-relaxed">
          {t("integrations.communitiesDesc", "Comunidades de expatriados.")}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {communities.map((c) => (
            <a
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-slate-700/90 bg-[#1a1f2e] p-5 shadow-xl transition-all hover:border-teal-500/60 hover:shadow-2xl"
            >
              <span className="text-3xl" aria-hidden>{c.type === "facebook" ? "📘" : c.type === "reddit" ? "🔴" : "👥"}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-50 group-hover:text-teal-400">{c.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{c.description}</p>
              </div>
              <span className="text-teal-400" aria-hidden>→</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
