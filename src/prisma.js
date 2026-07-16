import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config"
import { PrismaClient } from "@prisma/client/extension";

const databaseUr1 = process.env.DATABASE_URL;

if (!databaseUr1) {
    throw new Error ("La url de la base de datos no esta disponible");

}
const adapter = new PrismaPg(databaseUr1);
const prisma = new PrismaClient({ adapter});

export default prisma;