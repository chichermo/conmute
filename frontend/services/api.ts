import axios from "axios";
import { cachedFetch } from "@/lib/apiCache";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status >= 500) {
      console.warn("API error, consider retry:", err.config?.url);
    }
    return Promise.reject(err);
  }
);

export async function register(data: {
  email: string;
  password: string;
  language?: string;
  region?: string;
}) {
  const res = await api.post("/auth/register", data);
  return res.data;
}

export async function login(data: { email: string; password: string }) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

export async function optimizeRoute(data: {
  origin: string;
  destination: string;
  distanceKm: number;
}) {
  const res = await api.post("/routes/optimize", data);
  return res.data;
}

export async function getChallenges() {
  const res = await api.get("/challenges");
  return res.data;
}

export async function redeemReward(rewardId: number) {
  const res = await api.post("/rewards/redeem", { rewardId });
  return res.data;
}

export async function getTrainStations(lang?: string, q?: string) {
  const params: Record<string, string> = {};
  if (lang) params.lang = lang;
  if (q) params.q = q;
  return cachedFetch(
    "/trains/stations",
    Object.keys(params).length ? params : undefined,
    async () => {
      const p = new URLSearchParams(params);
      const res = await api.get(`/trains/stations?${p}`);
      return res.data;
    }
  );
}

export async function getTrainConnections(from: string, to: string, lang?: string, date?: string, time?: string) {
  const params = new URLSearchParams({ from, to });
  if (lang) params.set("lang", lang);
  if (date) params.set("date", date);
  if (time) params.set("time", time);
  const res = await api.get(`/trains/connections?${params}`);
  return res.data;
}

export async function getAirportBuses() {
  const res = await api.get("/routes/airport-buses");
  return res.data;
}

export async function getStationCoords(name: string) {
  const res = await api.get(`/trains/station-coords?name=${encodeURIComponent(name)}`);
  return res.data;
}

export async function getGuideCategories() {
  const res = await api.get("/guides/categories");
  return res.data;
}

export async function getGuides(category?: string) {
  const params = category ? `?category=${category}` : "";
  const res = await api.get(`/guides${params}`);
  return res.data;
}

export async function getGuide(slug: string) {
  const res = await api.get(`/guides/${slug}`);
  return res.data;
}

export async function getTransportApps() {
  const res = await api.get("/integrations/transport-apps");
  return res.data;
}

export async function getMunicipalities(q?: string, region?: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (region) params.set("region", region);
  const res = await api.get(`/integrations/municipalities?${params}`);
  return res.data;
}

export async function getCommunities() {
  const res = await api.get("/integrations/communities");
  return res.data;
}

export async function getCities(q?: string, region?: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (region) params.set("region", region);
  const res = await api.get(`/integrations/cities?${params}`);
  return res.data;
}

export async function getCityDetail(id: string) {
  const res = await api.get(`/integrations/cities/${id}`);
  return res.data;
}

export async function getTransportOperators() {
  const res = await api.get("/integrations/transport-operators");
  return res.data;
}

/** Bicis compartidas (Villo, Blue-bike, etc.) */
export async function getBikeSharing(region?: string) {
  const params = region ? { region } : undefined;
  const url = "/mobility/bike-sharing";
  const p = params ? `?${new URLSearchParams(params)}` : "";
  const res = await api.get(`${url}${p}`);
  return res.data;
}

/** Aparcamientos P+R */
export async function getPRParking(city?: string, region?: string) {
  const params = new URLSearchParams();
  if (city) params.set("city", city);
  if (region) params.set("region", region);
  const q = params.toString() ? `?${params}` : "";
  const res = await api.get(`/mobility/parking${q}`);
  return res.data;
}

/** Resumen servicios movilidad */
export async function getMobilitySummary() {
  const res = await api.get("/mobility/summary");
  return res.data;
}
