"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapViewClientProps {
  center?: [number, number];
  zoom?: number;
  co2Kg?: number;
  carbonLabel?: string;
}

export function MapViewClient({
  center = [50.8503, 4.3517],
  zoom = 10,
  co2Kg = 0,
  carbonLabel = "Huella CO₂",
}: MapViewClientProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) return;

    mapRef.current = L.map(containerRef.current).setView(center, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [center, zoom]);

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
      <div ref={containerRef} className="h-full w-full" />
      {co2Kg >= 0 && (
        <div className="absolute bottom-4 left-4 rounded-xl border border-slate-700/80 bg-slate-900/95 px-4 py-2.5 shadow-xl">
          <span className="text-sm font-medium text-slate-300">
            {carbonLabel}:{" "}
          </span>
          <span className="font-semibold text-teal-400">
            {co2Kg} kg
          </span>
        </div>
      )}
    </div>
  );
}
