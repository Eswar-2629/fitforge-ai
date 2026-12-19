import {NextResponse} from "next/server";import {currentUser} from "@/lib/auth";import {db} from "@/lib/db";
export async function GET(){const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});const workouts=await db.workout.findMany({where:{userId:u.id},orderBy:{createdAt:"desc"},take:50});return NextResponse.json({workouts});}
