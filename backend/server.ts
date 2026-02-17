import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import authRoutes from "./routes/auth.js";
import routesRoutes from "./routes/routes.js";
import challengesRoutes from "./routes/challenges.js";
import rewardsRoutes from "./routes/rewards.js";
import trainsRoutes from "./routes/trains.js";
import guidesRoutes from "./routes/guides.js";
import integrationsRoutes from "./routes/integrations.js";
import mobilityRoutes from "./routes/mobility.js";
import { Challenge } from "./models/index.js";
import { Guide } from "./models/Guide.js";

const PORT = Number(process.env.PORT) || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/eco-commute";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API routes
app.use("/auth", authRoutes);
app.use("/routes", routesRoutes);
app.use("/challenges", challengesRoutes);
app.use("/rewards", rewardsRoutes);
app.use("/trains", trainsRoutes);
app.use("/guides", guidesRoutes);
app.use("/integrations", integrationsRoutes);
app.use("/mobility", mobilityRoutes);

async function seedChallenges() {
  const count = await Challenge.countDocuments();
  if (count > 0) return;
  const CHALLENGES = [
    { title: "Semana en bici", description: "Usa solo la bicicleta para desplazarte 5 días", rewardPoints: 50, premiumOnly: false },
    { title: "Sin coche un mes", description: "Evita el coche durante 30 días consecutivos", rewardPoints: 200, premiumOnly: false },
    { title: "Explorador de tren", description: "Prueba 3 líneas diferentes de SNCB en una semana", rewardPoints: 75, premiumOnly: false },
    { title: "Desafío carbono cero", description: "Mantén emisiones bajo 1 kg CO2/día durante 7 días", rewardPoints: 150, premiumOnly: true },
    { title: "Commutador verde", description: "Acumula 100 km en transporte público en un mes", rewardPoints: 100, premiumOnly: false },
  ];
  await Challenge.insertMany(CHALLENGES);
  console.log(`✓ ${CHALLENGES.length} desafíos creados`);
}

async function seedGuides() {
  const count = await Guide.countDocuments();
  if (count > 0) return;
  const GUIDES = [
    { slug: "tren-sncb", category: "transport", order: 1, title: { es: "Cómo usar el tren (SNCB/NMBS)", en: "How to use the train (SNCB/NMBS)", nl: "Hoe de trein te gebruiken", fr: "Comment utiliser le train" }, content: { es: "1. Compra billetes en la app SNCB o en la estación.\n2. Valida tu billete antes de subir.\n3. Las estaciones muestran pantallas con horarios.\n4. IC = intercity, S = cercanías.", en: "1. Buy tickets via SNCB app or at the station.\n2. Validate your ticket before boarding.\n3. Stations display screens with schedules.\n4. IC = intercity, S = suburban trains.", nl: "1. Koop kaartjes via de NMBS-app of op het station.\n2. Valideer je kaartje voor het instappen.", fr: "1. Achetez des billets via l'app SNCB ou en gare.\n2. Compostez avant de monter." } },
    { slug: "bus-bruselas", category: "transport", order: 2, title: { es: "Bus y metro en Bruselas (STIB/MIVB)", en: "Bus and metro in Brussels (STIB/MIVB)", nl: "Bus en metro in Brussel", fr: "Bus et métro à Bruxelles" }, content: { es: "Tarjeta MOBIB o billete en la app STIB. Metro: líneas 1-6. Tranvía y bus cubren toda la ciudad. Primera validación = inicio del viaje.", en: "MOBIB card or ticket in STIB app. Metro: lines 1-6. Tram and bus cover the whole city.", nl: "MOBIB-kaart of ticket in STIB-app.", fr: "Carte MOBIB ou billet dans l'app STIB." } },
    { slug: "medico-bélgica", category: "health", order: 1, title: { es: "Ir al médico en Bélgica", en: "Going to the doctor in Belgium", nl: "Naar de dokter in België", fr: "Aller chez le médecin en Belgique" }, content: { es: "1. Registra a un médico de cabecera (huisarts).\n2. Primera cita: lleva tu documento de identidad.\n3. Seguro: obligatorio. Trae la tarjeta de mutua.\n4. Las urgencias están en hospitales.", en: "1. Register with a GP (huisarts).\n2. First visit: bring ID.\n3. Health insurance is mandatory. Bring mutuality card.\n4. Emergency = hospital ER.", nl: "1. Schrijf je in bij een huisarts.\n2. Eerste bezoek: neem ID mee.", fr: "1. Inscrivez-vous chez un médecin généraliste." } },
    { slug: "combustible", category: "daily", order: 1, title: { es: "Cargar combustible en Bélgica", en: "Refueling in Belgium", nl: "Tanken in België", fr: "Faire le plein en Belgique" }, content: { es: "Gasolineras 24h: muchas son self-service. Paga en la bomba con tarjeta o en caja. Diesel (gasoil) y gasolina (essence) son comunes. Precio por litro visible.", en: "24h stations: many self-service. Pay at pump with card or at register. Diesel and gasoline common.", nl: "Tankstations: zelfbediening. Betaal met kaart aan de pomp.", fr: "Stations-service: nombreuses en libre-service." } },
    { slug: "supermercados", category: "shopping", order: 1, title: { es: "Supermercados y compras", en: "Supermarkets and shopping", nl: "Supermarkten en winkelen", fr: "Supermarchés et achats" }, content: { es: "Colruyt, Delhaize, Carrefour, Lidl, Aldi. Horarios: aprox. 8h-20h, domingos a menudo cerrados. Tarjetas de fidelidad gratuitas. Lleva bolsas reutilizables.", en: "Colruyt, Delhaize, Carrefour. Opening ~8am-8pm, many closed Sundays. Free loyalty cards. Bring reusable bags.", nl: "Colruyt, Delhaize, Carrefour. Meestal gesloten op zondag.", fr: "Colruyt, Delhaize, Carrefour. Souvent fermé le dimanche." } },
    { slug: "registro-extranjeros", category: "admin", order: 1, title: { es: "Registro como extranjero", en: "Registration as foreigner", nl: "Registratie als vreemdeling", fr: "Enregistrement des étrangers" }, content: { es: "Llega al ayuntamiento (gemeente/commune) en 8 días. Documentos: pasaporte, contrato de alquiler. Te dan número de registro. Necesario para empadronamiento, trabajo, etc.", en: "Go to town hall (gemeente/commune) within 8 days. Bring: passport, rental contract. You get a registration number.", nl: "Ga binnen 8 dagen naar het gemeentehuis. Paspoort en huurcontract mee.", fr: "Allez à la commune dans les 8 jours. Passeport et contrat de location." } },
  ];
  await Guide.insertMany(GUIDES);
  console.log(`✓ ${GUIDES.length} guías creadas`);
}

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("✓ MongoDB conectado");
    await seedChallenges();
    await seedGuides();
  } catch {
    if (MONGODB_URI.includes("localhost")) {
      console.log("MongoDB local no disponible. Usando base en memoria...");
      const mem = await MongoMemoryServer.create();
      await mongoose.connect(mem.getUri());
      console.log("✓ MongoDB (in-memory) conectado");
      await seedChallenges();
      await seedGuides();
    } else {
      console.error("MongoDB no disponible. Ejecuta: mongod");
      process.exit(1);
    }
  }

  app.listen(PORT, () => {
    console.log(`✓ Backend en http://localhost:${PORT}`);
  });
}

start().catch(console.error);
