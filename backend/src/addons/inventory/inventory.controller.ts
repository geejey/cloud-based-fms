// src/addons/inventory/inventory.controller.ts
import { Request, Response } from "express";
import { prisma } from "../../core/db";

// Add new inventory or update existing
export const addOrUpdateInventory = async (req: Request, res: Response) => {
  try {
    const { product, quantity, price } = req.body;

    if (!product || !quantity || !price) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Check if product already exists in inventory
    const existingProduct = await prisma.inventory.findFirst({
      where: { product },
    });

    if (existingProduct) {
      // Update inventory quantity and price
      const updatedProduct = await prisma.inventory.update({
        where: { id: existingProduct.id },
        data: {
          quantity: existingProduct.quantity + quantity,
          price,
        },
      });

      return res.json(updatedProduct);
    } else {
      // Create new inventory entry
      const newProduct = await prisma.inventory.create({
        data: {
          product,
          quantity,
          price,
        },
      });

      return res.json(newProduct);
    }
  } catch (error) {
    console.error("Error adding/updating inventory:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


// Get all inventory items
export const getInventory = async (_req: Request, res: Response) => {
  try {
    const inventory = await prisma.inventory.findMany({
      orderBy: { createdAt: "desc" },
    });

    res.json(inventory);
  } catch (error) {
    console.error("Error fetching inventory:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
