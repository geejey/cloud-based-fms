import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 1. Define roles + permissions
  const rolePermissions: Record<string, string[]> = {
    Owner: ["users:create", "users:view", "sales:view", "inventory:view", "stations:manage"],
    Manager: ["sales:view", "sales:create", "inventory:manage", "users:view"],
    Attendant: ["sales:create", "sales:view"],
    Auditor: ["sales:view", "inventory:view", "users:view"],
  };

  // 2. Seed roles + permissions
  for (const [roleName, permissions] of Object.entries(rolePermissions)) {
    const role = await prisma.role.upsert({
      where: { name: roleName },
      update: {},
      create: { name: roleName },
    });

    for (const perm of permissions) {
      await prisma.permission.upsert({
        where: { action_roleId: { action: perm, roleId: role.id } },
        update: {},
        create: { action: perm, roleId: role.id },
      });
    }
  }

  // 3. Seed a default station
  const station = await prisma.station.upsert({
    where: { name: "Main Station" },
    update: {},
    create: { name: "Main Station", location: "HQ" },
  });

  // 4. Seed a default Owner user (admin)
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const ownerRole = await prisma.role.findUnique({ where: { name: "Owner" } });

  if (ownerRole) {
    await prisma.user.upsert({
      where: { email: "admin@demo.com" },
      update: {},
      create: {
        name: "Admin User",
        email: "admin@demo.com",
        password: hashedPassword,
        roleId: ownerRole.id,
        stationId: station.id,
      },
    });
  }

  console.log("✅ Roles, permissions, station, and admin user seeded");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
