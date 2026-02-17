/**
 * Optimizador de rutas con mocks para SNCB/STIB
 * Sin API keys: usa datos simulados para tiempos y costos
 */

import type { TransportMode } from "../models/Route.js";
import { calculateCO2 } from "./co2Calculator.js";

export interface RouteOption {
  mode: TransportMode;
  distance: number;
  co2Kg: number;
  durationMinutes: number;
  costEur: number;
  description: string;
}

// Velocidad media aproximada (km/h) para estimar duración
const AVG_SPEED_KMH: Record<string, number> = {
  bike: 15,
  bus: 20,
  train: 50,
  electric_car: 40,
};

// Costo aproximado por km (€) - mocks
const COST_PER_KM: Record<string, number> = {
  bike: 0,
  bus: 0.15,
  train: 0.12,
  electric_car: 0.05,
};

/**
 * Genera opciones de ruta optimizadas (mock SNCB/STIB)
 */
export function optimizeRoute(
  origin: string,
  destination: string,
  distanceKm: number
): RouteOption[] {
  const modes: TransportMode[] = ["bike", "train", "bus", "electric_car"];

  return modes.map((mode) => {
    const co2Kg = calculateCO2(distanceKm, mode);
    const durationMinutes = Math.round(
      (distanceKm / AVG_SPEED_KMH[mode]) * 60
    );
    const costEur = Math.round(distanceKm * COST_PER_KM[mode] * 100) / 100;

    let description = "";
    switch (mode) {
      case "bike":
        description = "Ciclismo urbano";
        break;
      case "train":
        description = "SNCB/NMBS (mock)";
        break;
      case "bus":
        description = "STIB/De Lijn/TEC (mock)";
        break;
      case "electric_car":
        description = "Coche eléctrico";
        break;
      default:
        description = mode;
    }

    return {
      mode,
      distance: distanceKm,
      co2Kg,
      durationMinutes,
      costEur,
      description,
    };
  });
}
