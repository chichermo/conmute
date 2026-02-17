"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getStationCoords } from "@/services/api";

const BELGIUM_CENTER: [number, number] = [50.5039, 4.4699];
const DEFAULT_ZOOM = 8;

export function RouteMapClient({
  origin,
  destination,
  airportBuses = [],
}: {
  origin?: string | null;
  destination?: string | null;
  airportBuses: Array<{ coords?: { from: [number, number]; to: [number, number] }; id: string }>;
}) {
  const hasTrainRoute = Boolean(origin && destination);
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const polylineRef = useRef<L.Polyline | null>(null);
  const [osmUrl, setOsmUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) return;

    mapRef.current = L.map(containerRef.current).setView(BELGIUM_CENTER, DEFAULT_ZOOM);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(mapRef.current);

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      polylineRef.current?.remove();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    polylineRef.current?.remove();
    polylineRef.current = null;

    const showRoute = async () => {
      const map = mapRef.current;
      if (!map) return;

      let latLngs: L.LatLng[] = [];

      if (hasTrainRoute && origin && destination) {
        setOsmUrl(
          `https://www.openstreetmap.org/directions?from=${encodeURIComponent(origin)}&to=${encodeURIComponent(destination)}`
        );
        try {
          const [fromRes, toRes] = await Promise.all([
            getStationCoords(origin),
            getStationCoords(destination),
          ]);
          const fromLat = fromRes?.lat;
          const fromLng = fromRes?.lng;
          const toLat = toRes?.lat;
          const toLng = toRes?.lng;

          if (fromLat != null && fromLng != null && toLat != null && toLng != null) {
            const from = L.latLng(fromLat, fromLng);
            const to = L.latLng(toLat, toLng);
            latLngs = [from, to];

            const blueIcon = L.divIcon({
              html: '<div style="background:#059669;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 1px 3px rgba(0,0,0,0.4)"></div>',
              iconSize: [22, 22],
              iconAnchor: [11, 11],
            });
            const greenIcon = L.divIcon({
              html: '<div style="background:#10b981;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 1px 3px rgba(0,0,0,0.4)"></div>',
              iconSize: [22, 22],
              iconAnchor: [11, 11],
            });

            const m1 = L.marker(from, { icon: blueIcon }).addTo(map);
            m1.bindPopup(`<b>${origin}</b>`);
            const m2 = L.marker(to, { icon: greenIcon }).addTo(map);
            m2.bindPopup(`<b>${destination}</b>`);
            markersRef.current = [m1, m2];

            polylineRef.current = L.polyline(latLngs, {
              color: "#059669",
              weight: 4,
              opacity: 0.8,
              dashArray: "8, 12",
            }).addTo(map);

            map.fitBounds(L.latLngBounds(latLngs), { padding: [40, 40], maxZoom: 10 });
          }
        } catch {
          map.setView(BELGIUM_CENTER, DEFAULT_ZOOM);
        }
      } else if (airportBuses.length > 0 && airportBuses[0].coords) {
        const c = airportBuses[0].coords;
        latLngs = [L.latLng(c.from[0], c.from[1]), L.latLng(c.to[0], c.to[1])];
        const blueIcon = L.divIcon({
          html: '<div style="background:#059669;width:14px;height:14px;border-radius:50%;border:2px solid white"></div>',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        L.marker(latLngs[0], { icon: blueIcon }).addTo(map);
        L.marker(latLngs[1], { icon: blueIcon }).addTo(map);
        polylineRef.current = L.polyline(latLngs, { color: "#059669", weight: 3, opacity: 0.7 }).addTo(map);
        map.fitBounds(L.latLngBounds(latLngs), { padding: [40, 40], maxZoom: 9 });
      } else {
        setOsmUrl(null);
        map.setView(BELGIUM_CENTER, DEFAULT_ZOOM);
      }
    };

    showRoute();
    return () => {
      markersRef.current.forEach((m) => m.remove());
      polylineRef.current?.remove();
    };
  }, [origin, destination, hasTrainRoute, airportBuses]);

  return (
    <div className="space-y-4">
      <div className="relative h-[450px] w-full overflow-hidden rounded-2xl border-2 border-slate-700/90 shadow-xl">
        <div ref={containerRef} className="h-full w-full" />
        <div className="absolute bottom-4 left-4 rounded-xl border border-slate-700/80 bg-slate-900/95 px-4 py-2.5 shadow-xl">
          <p className="text-sm font-medium text-slate-300">
            {origin && destination ? `${origin} → ${destination}` : "Bélgica"}
          </p>
        </div>
      </div>
      {osmUrl && (
        <a
          href={osmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 font-medium text-white hover:bg-teal-700"
        >
          🗺️ Ver ruta en OpenStreetMap →
        </a>
      )}
    </div>
  );
}
