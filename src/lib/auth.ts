import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "crypto";
import { db } from "./db";
const COOKIE="fitforge_session";
function secret(){const s=process.env.AUTH_SECRET;if(!s||s.length<32) throw new Error("AUTH_SECRET must contain at least 32 characters");return new TextEncoder().encode(s);}
export async function createSession(userId:string){
 const token=randomBytes(32).toString("hex"), tokenHash=createHash("sha256").update(token).digest("hex");
 const expiresAt=new Date(Date.now()+1000*60*60*24*14);
 await db.session.create({data:{userId,tokenHash,expiresAt}});
 const jwt=await new SignJWT({sub:userId,tokenHash}).setProtectedHeader({alg:"HS256"}).setExpirationTime("14d").sign(secret());
 const jar=await cookies(); jar.set(COOKIE,jwt,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",expires:expiresAt});
}
export async function currentUser(){
 try{const jar=await cookies(),jwt=jar.get(COOKIE)?.value;if(!jwt)return null;
 const {payload}=await jwtVerify(jwt,secret());if(!payload.sub||!payload.tokenHash)return null;
 const session=await db.session.findUnique({where:{tokenHash:String(payload.tokenHash)},include:{user:true}});
 if(!session||session.expiresAt<new Date())return null;return session.user;
 }catch{return null;}
}
export async function destroySession(){
 const jar=await cookies(),jwt=jar.get(COOKIE)?.value;
 if(jwt){try{const {payload}=await jwtVerify(jwt,secret());if(payload.tokenHash)await db.session.deleteMany({where:{tokenHash:String(payload.tokenHash)}});}catch{}}
 jar.delete(COOKIE);
}
