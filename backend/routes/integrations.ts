import { Router, Request, Response } from "express";
import { TRANSPORT_APPS, MUNICIPALITIES, COMMUNITY_LINKS } from "../data/integrations.js";
import { CITY_DETAILS, TRANSPORT_OPERATORS } from "../data/cities.js";

const router = Router();

router.get("/transport-apps", (_req: Request, res: Response) => {
  res.json({ apps: TRANSPORT_APPS });
});

router.get("/municipalities", (req: Request, res: Response) => {
  const q = ((req.query.q as string) || "").toLowerCase();
  const region = req.query.region as string;
  let list = MUNICIPALITIES;
  if (q) {
    list = list.filter(
      (m) =>
        m.nameEn.toLowerCase().includes(q) ||
        m.nameNl.toLowerCase().includes(q) ||
        m.nameFr.toLowerCase().includes(q) ||
        m.postalCodes.some((p) => p.startsWith(q))
    );
  }
  if (region) {
    list = list.filter((m) => m.region === region);
  }
  res.json({ municipalities: list });
});

router.get("/communities", (_req: Request, res: Response) => {
  res.json({ communities: COMMUNITY_LINKS });
});

/** Lista de ciudades con información detallada */
router.get("/cities", (req: Request, res: Response) => {
  const q = ((req.query.q as string) || "").toLowerCase();
  const region = req.query.region as string;
  let list = CITY_DETAILS;
  if (q) {
    list = list.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameNl.toLowerCase().includes(q) ||
        c.nameFr.toLowerCase().includes(q)
    );
  }
  if (region) {
    list = list.filter((c) => c.region === region);
  }
  res.json({ cities: list });
});

/** Detalle de una ciudad: transportes, apps, enlaces útiles */
router.get("/cities/:id", (req: Request, res: Response) => {
  const city = CITY_DETAILS.find((c) => c.id === req.params.id);
  if (!city) {
    res.status(404).json({ error: "City not found" });
    return;
  }
  const operators = city.transportOperators
    .map((id) => TRANSPORT_OPERATORS.find((o) => o.id === id))
    .filter(Boolean);
  res.json({
    city,
    operators,
  });
});

/** Operadores de transporte (para referencia) */
router.get("/transport-operators", (_req: Request, res: Response) => {
  res.json({ operators: TRANSPORT_OPERATORS });
});

export default router;
