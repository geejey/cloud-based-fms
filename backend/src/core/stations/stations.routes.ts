import { Router } from "express";
import { authMiddleware } from "../auth/auth.middleware";
import { requirePermissions } from "../auth/rbac.middleware";

const router = Router();

router.get(
  "/",
  authMiddleware,
  requirePermissions(["stations:manage"]),
  (req, res) => {
    res.json({ message: "List of stations (only Owners can see this)" });
  }
);

export default router;
