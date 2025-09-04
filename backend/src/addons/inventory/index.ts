import { Router } from "express";
import inventoryRoutes from "./inventory.routes";

const router = Router();

router.use("/", inventoryRoutes);

export default router;
