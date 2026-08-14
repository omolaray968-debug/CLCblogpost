let prisma = null;
try {
  const { PrismaClient } = require("@prisma/client");
  prisma = new PrismaClient();
} catch (error) {
  console.warn("Prisma client load failed:", error.message);
}

module.exports = prisma;