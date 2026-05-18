import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultPlans = [
  {
    name: "1 Hour Basic",
    description: "Affordable 1-hour hotspot access for quick browsing.",
    price: 2,
    durationHours: 1,
    speedLimit: "2M/2M",
    dataLimit: null,
    mikrotikProfile: "1h-basic",
  },
  {
    name: "24 Hour Standard",
    description: "Full-day access with balanced speed for everyday use.",
    price: 5,
    durationHours: 24,
    speedLimit: "5M/5M",
    dataLimit: null,
    mikrotikProfile: "24h-standard",
  },
  {
    name: "Weekly Plus",
    description: "Seven days of access with higher speeds.",
    price: 25,
    durationHours: 168,
    speedLimit: "10M/10M",
    dataLimit: null,
    mikrotikProfile: "weekly-plus",
  },
  {
    name: "Monthly Pro",
    description: "Thirty days of premium access for power users.",
    price: 80,
    durationHours: 720,
    speedLimit: "20M/20M",
    dataLimit: null,
    mikrotikProfile: "monthly-pro",
  },
] as const;

async function main() {
  console.log("Seeding default internet plans...");

  for (const plan of defaultPlans) {
    const result = await prisma.plan.upsert({
      where: { name: plan.name },
      create: {
        name: plan.name,
        description: plan.description,
        price: plan.price,
        durationHours: plan.durationHours,
        speedLimit: plan.speedLimit,
        dataLimit: plan.dataLimit,
        mikrotikProfile: plan.mikrotikProfile,
        isActive: true,
      },
      update: {
        description: plan.description,
        price: plan.price,
        durationHours: plan.durationHours,
        speedLimit: plan.speedLimit,
        dataLimit: plan.dataLimit,
        mikrotikProfile: plan.mikrotikProfile,
        isActive: true,
      },
    });

    console.log(`  ✓ ${result.name} (GHS ${result.price})`);
  }

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
