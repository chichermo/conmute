/**
 * Fórmulas de emisión CO2 por modo de transporte (kg/km)
 * bike = 0, bus = 0.1, train = 0.05, electric_car = 0.08
 */

export const CO2_PER_KM: Record<string, number> = {
  bike: 0,
  bus: 0.1,
  train: 0.05,
  electric_car: 0.08,
} as const;

export type TransportMode = keyof typeof CO2_PER_KM;

export function calculateCO2(distanceKm: number, mode: TransportMode): number {
  const factor = CO2_PER_KM[mode] ?? 0;
  return Math.round(distanceKm * factor * 100) / 100;
}
