"use client";

import dynamic from "next/dynamic";

const MapViewClient = dynamic(() => import("./MapViewClient").then((m) => m.MapViewClient), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] w-full items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
      <span className="text-zinc-500">Cargando mapa...</span>
    </div>
  ),
});

interface MapViewProps {
  center?: [number, number];
  zoom?: number;
  co2Kg?: number;
  carbonLabel?: string;
}

export function MapView(props: MapViewProps) {
  return <MapViewClient {...props} />;
}
