// src/addons/sales/sales.controller.ts
import { Request, Response } from "express";
import { prisma } from "../../core/db";
import { startOfDay, endOfDay } from "date-fns";

// Existing recordSale function here...

export const recordSale = async (req: Request, res: Response) => {
  try {
    // 👇 Debug log
    console.log("Incoming request body:", req.body);

    const { product, quantity, price } = req.body;

    if (!product || !quantity || !price) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const total = quantity * price;

    const sale = await prisma.sale.create({
      data: {
        product,
        quantity,
        price,
        total,
      },
    });

    res.json(sale);
  } catch (error) {
    console.error("Error recording sale:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSalesReport = async (req: Request, res: Response) => {
  try {
    const date = req.query.date ? new Date(req.query.date as string) : new Date();

    const start = startOfDay(date);
    const end = endOfDay(date);

    // Fetch all sales for the day
    const sales = await prisma.sale.findMany({
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    // Aggregate totals
    const totalLitres = sales.reduce((sum, s) => sum + s.quantity, 0);
    const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);

    res.json({
      date: date.toDateString(),
      totalSales: sales.length,
      totalLitres,
      totalRevenue,
      sales,
    });
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
