import { Router, Request, Response } from "express";
import { Guide } from "../models/Guide.js";

const router = Router();

export const GUIDE_CATEGORIES = [
  { id: "transport", nameKey: "guides.category.transport", icon: "🚌" },
  { id: "health", nameKey: "guides.category.health", icon: "🏥" },
  { id: "shopping", nameKey: "guides.category.shopping", icon: "🛒" },
  { id: "admin", nameKey: "guides.category.admin", icon: "📋" },
  { id: "daily", nameKey: "guides.category.daily", icon: "⚡" },
] as const;

router.get("/categories", (_req: Request, res: Response) => {
  res.json({ categories: GUIDE_CATEGORIES });
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string;
    const filter = category ? { category, isActive: true } : { isActive: true };
    const guides = await Guide.find(filter).sort({ order: 1 });
    res.json({ guides });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener guías" });
  }
});

router.get("/:slug", async (req: Request, res: Response) => {
  try {
    const guide = await Guide.findOne({ slug: req.params.slug, isActive: true });
    if (!guide) {
      res.status(404).json({ error: "Guía no encontrada" });
      return;
    }
    res.json({ guide });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener guía" });
  }
});

export default router;
