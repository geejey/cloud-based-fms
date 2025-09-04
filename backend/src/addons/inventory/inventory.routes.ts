import { Router } from "express";
import { addOrUpdateInventory, getInventory } from "./inventory.controller";

const router = Router();

router.post("/add", addOrUpdateInventory);  // Add or update inventory
router.get("/", getInventory);              // Get all inventory

export default router;
