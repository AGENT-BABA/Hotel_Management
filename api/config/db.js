import { PrismaClient } from '@prisma/client';
import prismaConfig from '../../prisma/prisma.config.js';

const globalForPrisma = globalThis;

const prisma = globalForPrisma.__prismaClient || new PrismaClient(prismaConfig);

if (process.env.NODE_ENV === 'development') {
  globalForPrisma.__prismaClient = prisma;
}

export const connectDB = async () => {
  // Ensure Prisma is connected and return the client
  await prisma.$connect();
  return prisma;
};

export default prisma;
