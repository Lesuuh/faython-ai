import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const user = (
      req as typeof req & {
        user?: {
          id: string;
          email: string;
          name?: string | null;
        };
      }
    ).user;

    if (!user?.id || !user.email) {
      return res.status(401).json({
        message: "Invalid user identity",
      });
    }

    const profile = await prisma.profile.upsert({
      where: {
        authUserId: user.id,
      },

      create: {
        authUserId: user.id,
        email: user.email,
        name: user.name ?? null,
      },

      update: {
        email: user.email,
      },
    });

    return res.status(200).json({
      user: profile,
    });
  } catch (error) {
    next(error);
  }
});

export default router;