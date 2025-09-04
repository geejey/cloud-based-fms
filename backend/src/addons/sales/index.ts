import { Router } from "express";
import salesRoutes from "./sales.routes";

const router = Router();

// Mount all sales-related routes
router.use("/", salesRoutes);

export default router;
