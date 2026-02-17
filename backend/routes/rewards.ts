import { Router, Request, Response } from "express";
import { User } from "../models/index.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

// Catálogo mock de recompensas ( puntos -> descripción )
const REWARDS: Record<number, string> = {
  50: "Descuento 5% transporte público",
  100: "Descuento 10% bicicletas compartidas",
  200: "Vale 5€ tienda sostenible",
  500: "Suscríbete 1 mes premium gratis",
};

/**
 * POST /rewards/redeem
 * Body: { rewardId: puntos requeridos }
 * Canjea puntos del usuario por una recompensa
 */
router.post("/redeem", authMiddleware, async (req: Request, res: Response) => {
  try {
    const user = (req as Request & { user?: { userId: string } }).user!;
    const { rewardId } = req.body;

    const pointsRequired = Number(rewardId);
    if (!Number.isInteger(pointsRequired) || pointsRequired <= 0) {
      res.status(400).json({ error: "rewardId debe ser un número de puntos válido" });
      return;
    }

    const rewardDescription = REWARDS[pointsRequired];
    if (!rewardDescription) {
      res
        .status(400)
        .json({ error: "Recompensa no disponible", availablePoints: Object.keys(REWARDS).map(Number) });
      return;
    }

    const userDoc = await User.findById(user.userId);
    if (!userDoc) {
      res.status(404).json({ error: "Usuario no encontrado" });
      return;
    }

    if (userDoc.points < pointsRequired) {
      res.status(400).json({
        error: "Puntos insuficientes",
        required: pointsRequired,
        current: userDoc.points,
      });
      return;
    }

    userDoc.points -= pointsRequired;
    await userDoc.save();

    res.json({
      success: true,
      reward: rewardDescription,
      pointsSpent: pointsRequired,
      remainingPoints: userDoc.points,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al canjear recompensa" });
  }
});

export default router;
