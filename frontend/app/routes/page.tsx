"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { getTrainStations, getTrainConnections, getAirportBuses, getBikeSharing, getPRParking } from "@/services/api";
import { RouteMap } from "@/components/RouteMap";

type Tab = "trains" | "airport" | "mobility" | "map";

export default function RoutesPage() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("trains");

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

  const [airportBuses, setAirportBuses] = useState<Array<{
    id: string;
    operator: string;
    operatorWebsite: string;
    from: string;
    to: string;
    line?: string;
    description: string;
    duration: string;
    frequency: string;
    priceFrom: string;
    ticketUrl?: string;
    plannerUrl?: string;
    coords?: { from: [number, number]; to: [number, number] };
  }>>([]);
  const [airportFilter, setAirportFilter] = useState<"all" | "bru" | "crl">("all");

  const [bikeSharing, setBikeSharing] = useState<Array<{
    id: string;
    name: string;
    region: string;
    website: string;
    appStore?: string;
    playStore?: string;
    description: string;
    coverage: string[];
  }>>([]);
  const [prParking, setPRParking] = useState<Array<{
    id: string;
    name: string;
    city: string;
    region: string;
    stations: string[];
    capacity?: string;
    price?: string;
    website?: string;
  }>>([]);

  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    getAirportBuses().then((r: { routes: typeof airportBuses }) => setAirportBuses(r.routes || []));
  }, []);

  useEffect(() => {
    getBikeSharing().then((r: { services?: typeof bikeSharing }) => setBikeSharing(r.services || []));
  }, []);

  useEffect(() => {
    getPRParking().then((r: { parkings?: typeof prParking }) => setPRParking(r.parkings || []));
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
    return new Date(n * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  const formatDuration = (sec: string | number) => {
    const n = typeof sec === "string" ? parseInt(sec, 10) : sec;
    return `${Math.floor(n / 60)} min`;
  };

  const filteredBuses = airportBuses.filter((r) => {
    if (airportFilter === "bru") return r.to.includes("Zaventem") || r.from.includes("Zaventem");
    if (airportFilter === "crl") return r.to.includes("Charleroi") || r.from.includes("Charleroi");
    return true;
  });


  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
        <p className="mt-4 text-slate-500">Loading...</p>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "trains", label: t("routes.train"), icon: "🚉" },
    { id: "airport", label: t("routes.airportBuses"), icon: "✈️" },
    { id: "mobility", label: t("routes.mobility", "Mobility"), icon: "🚴" },
    { id: "map", label: t("map.title"), icon: "🗺️" },
  ];

  return (
    <div className="page-container space-y-8">
      <header className="page-header">
        <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl">
          {t("routes.title")}
        </h1>
        <p className="mt-3 text-slate-300 leading-relaxed">
          {t("routes.subtitle", "Trenes, buses y buses a aeropuertos.")}
        </p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-700/90">
        {tabs.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${
              activeTab === id
                ? "border-teal-500 text-teal-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Tab: Trenes */}
      {activeTab === "trains" && (
        <section className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10">
          <div className="section-header mb-6">
            <span className="section-header-icon">🚉</span>
            <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
              {t("home.trainSearch")}
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3">
            <div ref={fromRef} className="relative flex-1">
              <label className="mb-1.5 block text-sm font-medium text-slate-300">{t("home.origin")}</label>
              <input
                type="text"
                value={fromStation}
                onChange={(e) => {
                  setFromStation(e.target.value);
                  searchStations(e.target.value, setFromSuggestions);
                  setShowSuggestionsFrom(true);
                }}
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
              onClick={() => {
                setFromStation(toStation);
                setToStation(fromStation);
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-full border-2 border-slate-600 bg-slate-800/90 text-slate-300 hover:border-teal-500 hover:bg-teal-500/25 hover:text-teal-400"
              aria-label="Swap"
            >
              <svg className="h-5 w-5 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>
            <div ref={toRef} className="relative flex-1">
              <label className="mb-1.5 block text-sm font-medium text-slate-600">{t("home.destination")}</label>
              <input
                type="text"
                value={toStation}
                onChange={(e) => {
                  setToStation(e.target.value);
                  searchStations(e.target.value, setToSuggestions);
                  setShowSuggestionsTo(true);
                }}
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
            <p className="mt-3 flex items-center gap-2 text-sm text-red-400">⚠ {error}</p>
          )}
          <button
            onClick={handleSearchTrains}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-teal-600 py-3.5 font-semibold text-white shadow-lg hover:bg-teal-500 disabled:opacity-60"
          >
            {loading ? t("common.loading") : t("home.search")}
          </button>
          {connections.length > 0 && (
            <div className="mt-8 space-y-4 border-t border-slate-700 pt-6">
              <h3 className="font-semibold text-slate-50">{t("home.trainResults")}</h3>
              <div className="space-y-2">
                {connections.slice(0, 6).map((c, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 rounded-xl bg-slate-800/50 px-4 py-3"
                  >
                    <span className="font-medium tabular-nums text-slate-200">{formatTime(c.departure.time)}</span>
                    <span className="flex flex-1 items-center justify-center gap-1 text-center text-sm text-slate-300">
                      <span className="rounded bg-teal-500/20 px-1.5 py-0.5 text-xs font-medium text-teal-400">
                        {c.departure.vehicleinfo?.shortname || c.departure.vehicle || "—"}
                      </span>
                      <span>{formatDuration(c.duration)}</span>
                    </span>
                    <span className="font-medium tabular-nums text-slate-200">{formatTime(c.arrival.time)}</span>
                  </div>
                ))}
              </div>
              <a
                href={`https://www.openstreetmap.org/directions?from=${encodeURIComponent(fromStation)}&to=${encodeURIComponent(toStation)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-teal-300"
              >
                {t("integrations.viewOnMap")} →
              </a>
            </div>
          )}
        </section>
      )}

      {/* Tab: Buses aeropuertos */}
      {activeTab === "airport" && (
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {(["all", "bru", "crl"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setAirportFilter(f)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  airportFilter === f
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-900/30"
                    : "border border-slate-600 bg-slate-800/80 text-slate-300 hover:border-slate-500 hover:bg-slate-700/80"
                }`}
              >
                {f === "all" ? t("routes.all") : f === "bru" ? "Brussels (BRU)" : "Charleroi (CRL)"}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBuses.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl border border-slate-700/90 bg-[#141820] p-5 shadow-xl transition-all hover:border-teal-500/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                    {r.line || r.operator}
                  </span>
                  <span className="text-sm font-medium text-teal-400">{r.priceFrom}</span>
                </div>
                <h3 className="mt-3 font-semibold text-slate-50">{r.operator}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {r.from} → {r.to}
                </p>
                <p className="mt-2 text-xs text-slate-400">{r.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
                  <span>⏱ {r.duration}</span>
                  <span>•</span>
                  <span>🔄 {r.frequency}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {r.ticketUrl && (
                    <a
                      href={r.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-700"
                    >
                      {t("cityDetail.tickets")}
                    </a>
                  )}
                  {r.plannerUrl && (
                    <a
                      href={r.plannerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800/80"
                    >
                      {t("cityDetail.planner")}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab: Movilidad */}
      {activeTab === "mobility" && (
        <section className="space-y-8">
          <div className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10">
            <div className="section-header mb-6">
              <span className="section-header-icon">🚴</span>
              <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
                {t("routes.bikeSharing", "Bike sharing")}
              </h2>
            </div>
            <p className="mb-6 text-slate-400">
              {t("routes.bikeSharingDesc", "Villo!, Blue-bike, Trotti and more. Rent a bike or e-scooter in Belgian cities.")}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bikeSharing.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-slate-700/80 bg-slate-800/50 p-5 transition-all hover:border-teal-500/40"
                >
                  <h3 className="font-semibold text-slate-50">{s.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{s.region}</p>
                  <p className="mt-2 text-sm text-slate-300">{s.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={s.website} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-700">
                      {t("integrations.website", "Website")}
                    </a>
                    {s.appStore && (
                      <a href={s.appStore} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm font-medium text-slate-200 hover:border-slate-500">
                        App Store
                      </a>
                    )}
                    {s.playStore && (
                      <a href={s.playStore} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm font-medium text-slate-200 hover:border-slate-500">
                        Play Store
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10">
            <div className="section-header mb-6">
              <span className="section-header-icon">🅿️</span>
              <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
                {t("routes.prParking", "P+R Parkings")}
              </h2>
            </div>
            <p className="mb-6 text-slate-400">
              {t("routes.prParkingDesc", "Park your car and take the train. Often free or discounted with a transport ticket.")}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {prParking.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-700/80 bg-slate-800/50 p-5 transition-all hover:border-teal-500/40"
                >
                  <h3 className="font-semibold text-slate-50">{p.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{p.city} • {p.stations.join(", ")}</p>
                  {p.price && <p className="mt-2 text-sm text-slate-300">{p.price}</p>}
                  {p.website && (
                    <a href={p.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-teal-400 hover:text-teal-300">
                      {t("integrations.website", "Website")} →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tab: Mapa */}
      {activeTab === "map" && (
        <section className="space-y-6">
          <RouteMap
            origin={fromStation || null}
            destination={toStation || null}
            airportBuses={airportFilter !== "all" ? filteredBuses.filter((b) => b.coords) : []}
          />
          <p className="text-sm text-slate-400">
            {t("routes.mapHint", "Busca trenes arriba para ver la ruta. O filtra buses aeropuertos.")}
          </p>
        </section>
      )}
    </div>
  );
}
