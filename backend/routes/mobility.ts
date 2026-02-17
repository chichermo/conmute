import { Router, Request, Response } from "express";
import { BIKE_SHARING, PR_PARKINGS } from "../data/mobility.js";

const router = Router();

/** Bicis compartidas (Villo, Blue-bike, etc.) */
router.get("/bike-sharing", (_req: Request, res: Response) => {
  const region = _req.query.region as string;
  let list = BIKE_SHARING;
  if (region) {
    const r = region.toLowerCase();
    list = list.filter((s) => s.region.toLowerCase().includes(r) || s.coverage.some((c) => c.toLowerCase().includes(r)));
  }
  res.json({ services: list });
});

/** Aparcamientos P+R */
router.get("/parking", (req: Request, res: Response) => {
  const city = (req.query.city as string)?.toLowerCase();
  const region = req.query.region as string;
  let list = PR_PARKINGS;
  if (city) {
    list = list.filter((p) => p.city.toLowerCase().includes(city));
  }
  if (region) {
    list = list.filter((p) => p.region === region);
  }
  res.json({ parkings: list });
});

/** Resumen de servicios de movilidad */
router.get("/summary", (_req: Request, res: Response) => {
  res.json({
    bikeSharing: BIKE_SHARING.length,
    parkings: PR_PARKINGS.length,
    lastUpdated: new Date().toISOString().slice(0, 10),
  });
});

export default router;
