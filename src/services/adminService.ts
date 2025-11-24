import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAdminById = async (id: number) => {
  return prisma.admin.findUnique({
    where: { id: id },
  });
};