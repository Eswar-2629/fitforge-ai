import { PrismaClient } from "@prisma/client";
const db=new PrismaClient();
async function main(){console.log("FitForge database ready. Exercise catalogue is defined in src/lib/exercises.ts");}
main().finally(()=>db.$disconnect());
