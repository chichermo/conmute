import { Router, Request, Response } from "express";
import { getStations, searchConnections } from "../services/irailApi.js";

const router = Router();

router.get("/station-coords", async (req: Request, res: Response) => {
  try {
    const name = (req.query.name as string) || "";
    if (!name) {
      res.status(400).json({ error: "name requerido" });
      return;
    }
    const stations = await getStations("en");
    const q = name.toLowerCase();
    const station = stations.find(
      (s) =>
        s.name?.toLowerCase().includes(q) ||
        s.standardname?.toLowerCase().includes(q)
    );
    if (!station) return res.json({ lat: null, lng: null });
    res.json({
      lat: station.locationY,
      lng: station.locationX,
      name: station.name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error" });
  }
});

router.get("/stations", async (req: Request, res: Response) => {
  try {
    const lang = (req.query.lang as string) || "en";
    const q = ((req.query.q as string) || "").toLowerCase();
    const stations = await getStations(lang);
    const filtered = q
      ? stations.filter(
          (s) =>
            s.name?.toLowerCase().includes(q) ||
            s.standardname?.toLowerCase().includes(q)
        ).slice(0, 20)
      : stations.slice(0, 100);
    res.json({ stations: filtered });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener estaciones" });
  }
});

router.get("/connections", async (req: Request, res: Response) => {
  try {
    const from = req.query.from as string;
    const to = req.query.to as string;
    const lang = (req.query.lang as string) || "en";
    const date = req.query.date as string;
    const time = req.query.time as string;

    if (!from || !to) {
      res.status(400).json({ error: "from y to son requeridos" });
      return;
    }

    const connections = await searchConnections(from, to, lang, date, time);
    res.json({ connections });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al buscar conexiones" });
  }
});

export default router;
