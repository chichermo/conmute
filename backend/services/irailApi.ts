/**
 * iRail API - Trenes belgas (SNCB/NMBS)
 * https://api.irail.be - Sin API key
 */

const BASE_URL = "https://api.irail.be";
const USER_AGENT = "EcoCommuteBE/1.0 (https://github.com/eco-commute-be; info@eco-commute.be)";

const LANG_MAP: Record<string, string> = { es: "en", en: "en", nl: "nl", fr: "fr", de: "de", ar: "en", ru: "en", uk: "en", zh: "en", ja: "en" };

export interface IrailStation {
  id: string;
  name: string;
  standardname: string;
  locationX: number;
  locationY: number;
}

export interface IrailConnection {
  departure: { station: string; time: string; vehicle: string; platform?: string };
  arrival: { station: string; time: string };
  duration: number;
}

async function fetchApi<T>(path: string, params: Record<string, string>): Promise<T> {
  const url = new URL(path, BASE_URL);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`iRail API: ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getStations(lang = "en"): Promise<IrailStation[]> {
  const data = await fetchApi<{ station: IrailStation | IrailStation[] }>(
    "/stations/",
    { format: "json", lang: LANG_MAP[lang] || "en" }
  );
  const stations = Array.isArray(data.station) ? data.station : data.station ? [data.station] : [];
  return stations.filter((s) => s && s.id).map((s) => ({
    ...s,
    locationX: typeof s.locationX === "string" ? parseFloat(s.locationX) : s.locationX,
    locationY: typeof s.locationY === "string" ? parseFloat(s.locationY) : s.locationY,
  }));
}

export async function searchConnections(
  from: string,
  to: string,
  lang = "en",
  date?: string,
  time?: string
) {
  const now = new Date();
  const d = date || `${String(now.getDate()).padStart(2, "0")}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getFullYear()).slice(-2)}`;
  const t = time || `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;

  const data = await fetchApi<{
    connection?: Array<{
      departure: { station: string; time: string; vehicle?: string; platform?: string };
      arrival: { station: string; time: string };
      duration: number;
    }>;
    error?: number;
    message?: string;
  }>("/connections/", {
    from,
    to,
    date: d,
    time: t,
    timesel: "departure",
    format: "json",
    lang: LANG_MAP[lang] || "en",
  });

  if (data.error) throw new Error(data.message || "iRail error");
  return data.connection || [];
}
