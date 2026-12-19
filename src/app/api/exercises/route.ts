import {NextResponse} from "next/server";import {exercises} from "@/lib/exercises";export async function GET(){return NextResponse.json({exercises});}
