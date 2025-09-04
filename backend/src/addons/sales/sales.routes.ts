// src/addons/sales/sales.routes.ts
import { Router } from "express";
import { recordSale, getSalesReport } from "./sales.controller";

const router = Router();

router.post("/record", recordSale);
router.get("/report", getSalesReport);

export default router;
