"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const RouteMapClient = dynamic(() => import("./RouteMapClient").then((m) => m.RouteMapClient), {
  ssr: false,
  loading: () => (
    <div className="flex h-[450px] w-full items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
      <span className="text-slate-500">Cargando mapa...</span>
    </div>
  ),
});

interface RouteMapProps {
  origin?: string | null;
  destination?: string | null;
  connections?: Array<unknown>;
  airportBuses?: Array<{ coords?: { from: [number, number]; to: [number, number] }; id: string }>;
}

export function RouteMap({ origin, destination, connections = [], airportBuses = [] }: RouteMapProps) {
  return (
    <RouteMapClient
      origin={origin}
      destination={destination}
      airportBuses={airportBuses}
    />
  );
}
