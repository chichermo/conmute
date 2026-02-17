import { Router, Request, Response } from "express";
import { Challenge, User } from "../models/index.js";
import { optionalAuth } from "../middleware/auth.js";

const router = Router();

/**
 * GET /challenges
 * Lista desafíos activos. Usuarios premium ven desafíos exclusivos.
 */
router.get("/", optionalAuth, async (req: Request, res: Response) => {
  try {
    const authUser = (req as Request & { user?: { userId: string } }).user;
    let isPremium = false;
    if (authUser) {
      const userDoc = await User.findById(authUser.userId);
      isPremium = userDoc?.premium ?? false;
    }

    const filter: Record<string, unknown> = { isActive: true };
    if (!isPremium) {
      filter.premiumOnly = false;
    }

    const challenges = await Challenge.find(filter).sort({ createdAt: -1 });

    res.json({ challenges });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al listar desafíos" });
  }
});

export default router;
