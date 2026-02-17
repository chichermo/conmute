import { Router, Request, Response } from "express";
import { Route } from "../models/index.js";
import { optimizeRoute } from "../services/routeOptimizer.js";
import { authMiddleware, optionalAuth } from "../middleware/auth.js";
import { AIRPORT_BUSES } from "../data/airportBuses.js";

const router = Router();

router.get("/airport-buses", (_req: Request, res: Response) => {
  res.json({ routes: AIRPORT_BUSES });
});

/**
 * POST /routes/optimize
 * Body: { origin, destination, distanceKm }
 * Retorna opciones de ruta optimizadas por modo
 */
router.post(
  "/optimize",
  optionalAuth,
  async (req: Request, res: Response) => {
    try {
      const { origin, destination, distanceKm } = req.body;
      const user = (req as Request & { user?: { userId: string } }).user;

      if (!origin || !destination || typeof distanceKm !== "number") {
        res.status(400).json({
          error: "origin, destination y distanceKm (número) son requeridos",
        });
        return;
      }

      const options = optimizeRoute(origin, destination, distanceKm);

      // Ordenar por CO2 (menor primero)
      options.sort((a, b) => a.co2Kg - b.co2Kg);

      if (user) {
        await Route.create({
          origin,
          destination,
          mode: options[0].mode,
          distance: distanceKm,
          co2Estimated: options[0].co2Kg,
          duration: options[0].durationMinutes,
          cost: options[0].costEur,
          userId: user.userId,
        });
      }

      res.json({
        origin,
        destination,
        distanceKm,
        options,
        bestOption: options[0],
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al optimizar ruta" });
    }
  }
);

export default router;
