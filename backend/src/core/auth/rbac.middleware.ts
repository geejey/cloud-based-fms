import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Middleware to enforce permissions.
 * @param requiredPermissions - Array of permission strings
 */
export function requirePermissions(requiredPermissions: string[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user; // set by authMiddleware
      if (!user) return res.status(401).json({ error: "Unauthorized" });

      // get user with role + permissions
      const dbUser = await prisma.user.findUnique({
        where: { id: user.userId },
        include: {
          role: {
            include: { permissions: true },
          },
        },
      });

      if (!dbUser || !dbUser.role) {
        return res.status(403).json({ error: "No role assigned" });
      }

      const userPermissions = dbUser.role.permissions.map((p) => p.action);

      const hasPermission = requiredPermissions.every((perm) =>
        userPermissions.includes(perm)
      );

      if (!hasPermission) {
        return res.status(403).json({ error: "Forbidden: insufficient permissions" });
      }

      next();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
}
