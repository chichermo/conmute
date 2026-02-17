/**
 * Seed inicial de desafíos
 * Ejecutar: npx tsx scripts/seedChallenges.ts
 */

import "dotenv/config";
import mongoose from "mongoose";
import { Challenge } from "../models/index.js";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/eco-commute";

const CHALLENGES = [
  {
    title: "Semana en bici",
    description: "Usa solo la bicicleta para desplazarte 5 días",
    rewardPoints: 50,
    premiumOnly: false,
  },
  {
    title: "Sin coche un mes",
    description: "Evita el coche durante 30 días consecutivos",
    rewardPoints: 200,
    premiumOnly: false,
  },
  {
    title: "Explorador de tren",
    description: "Prueba 3 líneas diferentes de SNCB en una semana",
    rewardPoints: 75,
    premiumOnly: false,
  },
  {
    title: "Desafío carbono cero",
    description: "Mantén emisiones bajo 1 kg CO2/día durante 7 días",
    rewardPoints: 150,
    premiumOnly: true,
  },
  {
    title: "Commutador verde",
    description: "Acumula 100 km en transporte público en un mes",
    rewardPoints: 100,
    premiumOnly: false,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Challenge.deleteMany({});
  await Challenge.insertMany(CHALLENGES);
  console.log(`✓ ${CHALLENGES.length} desafíos creados`);
  await mongoose.disconnect();
}

seed().catch(console.error);
