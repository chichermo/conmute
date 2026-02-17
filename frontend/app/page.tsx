"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { getTrainStations, getTrainConnections } from "@/services/api";
import { useStore } from "@/store/useStore";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (fromRef.current?.contains(target) || toRef.current?.contains(target)) return;
      setShowSuggestionsFrom(false);
      setShowSuggestionsTo(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const { setRouteResult } = useStore();
  const [fromStation, setFromStation] = useState("");
  const [toStation, setToStation] = useState("");
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [connections, setConnections] = useState<Array<{
    departure: { station: string; time: string; vehicle?: string; vehicleinfo?: { shortname?: string }; platform?: string };
    arrival: { station: string; time: string };
    duration: string | number;
  }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuggestionsFrom, setShowSuggestionsFrom] = useState(false);
  const [showSuggestionsTo, setShowSuggestionsTo] = useState(false);

  const searchStations = useCallback(
    async (q: string, setter: (s: string[]) => void) => {
      if (q.length < 2) {
        setter([]);
        return;
      }
      try {
        const data = await getTrainStations(i18n.language, q);
        const names = (data.stations || []).map((s: { name: string }) => s.name).slice(0, 8);
        setter(names);
      } catch {
        setter([]);
      }
    },
    [i18n.language]
  );

  const handleFromChange = (v: string) => {
    setFromStation(v);
    searchStations(v, setFromSuggestions);
    setShowSuggestionsFrom(true);
  };
  const handleToChange = (v: string) => {
    setToStation(v);
    searchStations(v, setToSuggestions);
    setShowSuggestionsTo(true);
  };

  const handleSearchTrains = async () => {
    if (!fromStation || !toStation) {
      setError(t("home.enterStations"));
      return;
    }
    setLoading(true);
    setError("");
    setConnections([]);
    try {
      const data = await getTrainConnections(fromStation, toStation, i18n.language);
      setConnections(data.connections || []);
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
          t("home.trainError")
      );
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (ts: string) => {
    const n = parseInt(ts, 10);
    if (isNaN(n)) return ts;
    const d = new Date(n * 1000);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  const formatDuration = (sec: string | number) => {
    const n = typeof sec === "string" ? parseInt(sec, 10) : sec;
    const m = Math.floor(n / 60);
    return `${m} min`;
  };

  const isRtl = mounted && i18n.language === "ar";

  const swapStations = () => {
    setFromStation(toStation);
    setToStation(fromStation);
    setFromSuggestions(toSuggestions);
    setToSuggestions(fromSuggestions);
    setError("");
  };

  // Evitar hydration mismatch: servidor y cliente renderizan lo mismo hasta montar
  if (!mounted) {
    return (
      <div className="space-y-10" dir="ltr">
        <div className="text-center">
          <div className="mx-auto h-9 w-72 animate-pulse rounded bg-slate-700" />
          <div className="mx-auto mt-2 h-5 w-96 max-w-full animate-pulse rounded bg-slate-700" />
        </div>
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-sm">
          <div className="mb-4 h-6 w-40 animate-pulse rounded bg-slate-700" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-20 animate-pulse rounded bg-slate-800" />
            <div className="h-20 animate-pulse rounded bg-slate-800" />
          </div>
          <div className="mt-4 h-12 w-full animate-pulse rounded-xl bg-slate-700" />
        </section>
        <section>
          <div className="mb-4 h-6 w-48 animate-pulse rounded bg-slate-700" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50" />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container space-y-14" dir={isRtl ? "rtl" : "ltr"}>
      {/* Hero */}
      <header className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900/80 px-6 py-14 text-white shadow-2xl sm:px-12 sm:py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
        <div className="relative max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight drop-shadow-sm sm:text-4xl lg:text-[2.5rem]">
            {t("home.welcome")}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200/90 sm:text-xl">
            {t("home.subtitle")}
          </p>
        </div>
      </header>

      {/* Búsqueda de trenes */}
      <section className="corp-card corp-card-accent corp-card-elevated page-section rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10">
        <div className="section-header">
          <span className="section-header-icon">🚉</span>
          <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
            {t("home.trainSearch")}
          </h2>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3">
          <div ref={fromRef} className="relative flex-1">
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              {t("home.origin")}
            </label>
            <input
              type="text"
              value={fromStation}
              onChange={(e) => handleFromChange(e.target.value)}
              onFocus={() => setShowSuggestionsFrom(true)}
              placeholder="Brussels-South, Antwerp-Central..."
              className="w-full rounded-xl border border-slate-600 bg-slate-800/90 px-4 py-3 text-slate-50 placeholder:text-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
            />
            {showSuggestionsFrom && fromSuggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-slate-700 bg-slate-800 py-1 shadow-xl">
                {fromSuggestions.map((s) => (
                  <li
                    key={s}
                    className="cursor-pointer px-4 py-2.5 text-sm text-slate-200 hover:bg-teal-500/25 hover:text-teal-300"
                    onClick={() => {
                      setFromStation(s);
                      setFromSuggestions([]);
                      setShowSuggestionsFrom(false);
                    }}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={swapStations}
            aria-label="Swap stations"
            className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-full border-2 border-slate-600 bg-slate-800/90 text-slate-300 hover:border-teal-500 hover:bg-teal-500/25 hover:text-teal-400"
          >
            <svg className="h-5 w-5 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          </button>
          <div ref={toRef} className="relative flex-1">
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              {t("home.destination")}
            </label>
            <input
              type="text"
              value={toStation}
              onChange={(e) => handleToChange(e.target.value)}
              onFocus={() => setShowSuggestionsTo(true)}
              placeholder="Brussels-South, Antwerp-Central..."
              className="w-full rounded-xl border border-slate-600 bg-slate-800/90 px-4 py-3 text-slate-50 placeholder:text-slate-500 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
            />
            {showSuggestionsTo && toSuggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-slate-700 bg-slate-800 py-1 shadow-xl">
                {toSuggestions.map((s) => (
                  <li
                    key={s}
                    className="cursor-pointer px-4 py-2.5 text-sm text-slate-200 hover:bg-teal-500/25 hover:text-teal-300"
                    onClick={() => {
                      setToStation(s);
                      setToSuggestions([]);
                      setShowSuggestionsTo(false);
                    }}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {error && (
          <p className="mt-3 flex items-center gap-2 text-sm text-red-400">
            <span aria-hidden>⚠</span> {error}
          </p>
        )}
        <button
          onClick={handleSearchTrains}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-teal-600 py-3.5 font-semibold text-white shadow-lg hover:bg-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-60"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
              {t("common.loading")}
            </span>
          ) : (
            t("home.search")
          )}
        </button>
        {connections.length > 0 && (
          <div className="mt-8 space-y-4 border-t border-slate-700 pt-6">
            <h3 className="font-semibold text-slate-100">{t("home.trainResults")}</h3>
            <div className="space-y-2">
              {connections.slice(0, 5).map((c, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-4 rounded-xl bg-slate-800/50 px-4 py-3"
                >
                  <span className="font-medium tabular-nums">{formatTime(c.departure.time)}</span>
                  <span className="flex flex-1 items-center justify-center gap-1 text-center text-sm text-slate-300">
                    <span className="hidden sm:inline">{c.departure.station}</span>
                    <span className="rounded bg-teal-500/20 px-1.5 py-0.5 text-xs font-medium text-teal-400">
                      {c.departure.vehicleinfo?.shortname || c.departure.vehicle || "—"}
                    </span>
                    <span>{formatDuration(c.duration)}</span>
                  </span>
                  <span className="font-medium tabular-nums">{formatTime(c.arrival.time)}</span>
                </div>
              ))}
            </div>
            <a
              href={`https://www.openstreetmap.org/directions?from=${encodeURIComponent(fromStation)}&to=${encodeURIComponent(toStation)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-teal-300"
            >
              {t("integrations.viewOnMap") || "Ver en mapa (OpenStreetMap)"}
              <span aria-hidden>→</span>
            </a>
          </div>
        )}
      </section>

      {/* Guías para recién llegados */}
      <section className="page-section">
        <div className="section-header">
          <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
            {t("home.guidesTitle")}
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/guides/c/transport"
            className="group corp-card corp-card-elevated flex flex-col rounded-xl border border-slate-700/90 bg-[#141820] p-5 transition-all"
          >
            <span className="text-3xl" aria-hidden>🚌</span>
            <h3 className="mt-4 font-semibold text-slate-50 group-hover:text-teal-400">
              {t("guides.category.transport")}
            </h3>
            <p className="mt-2 flex-1 text-sm text-slate-300">
              {t("guides.transportDesc")}
            </p>
            <span className="mt-4 text-sm font-medium text-teal-400" aria-hidden>→</span>
          </Link>
          <Link
            href="/guides/c/health"
            className="group corp-card corp-card-elevated flex flex-col rounded-xl border border-slate-700/90 bg-[#141820] p-5 transition-all"
          >
            <span className="text-3xl" aria-hidden>🏥</span>
            <h3 className="mt-4 font-semibold text-slate-50 group-hover:text-teal-400">
              {t("guides.category.health")}
            </h3>
            <p className="mt-2 flex-1 text-sm text-slate-300">
              {t("guides.healthDesc")}
            </p>
            <span className="mt-4 text-sm font-medium text-teal-400" aria-hidden>→</span>
          </Link>
          <Link
            href="/guides/c/admin"
            className="group corp-card corp-card-elevated flex flex-col rounded-xl border border-slate-700/90 bg-[#141820] p-5 transition-all"
          >
            <span className="text-3xl" aria-hidden>📋</span>
            <h3 className="mt-4 font-semibold text-slate-50 group-hover:text-teal-400">
              {t("guides.category.admin")}
            </h3>
            <p className="mt-2 flex-1 text-sm text-slate-300">
              {t("guides.adminDesc")}
            </p>
            <span className="mt-4 text-sm font-medium text-teal-400" aria-hidden>→</span>
          </Link>
        </div>
        <Link
          href="/guides"
          className="mt-6 inline-flex items-center gap-2 font-medium text-teal-400 hover:text-teal-300"
        >
          {t("guides.seeAll")}
          <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  );
}
