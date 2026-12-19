import { exercises, Exercise } from "./exercises";
export type WorkoutInput={age:number;goal:string;experience:string;location:string;equipment:string[];duration:number;days:number;preferences:string;limitations:string;intensity:string};
export function fallbackPlan(input:WorkoutInput){
 const pool=exercises.filter(e=>e.level==="beginner"||input.experience!=="beginner").filter(e=>e.equipment.some(x=>x==="none"||input.equipment.includes(x)||input.location==="gym"));
 const count=Math.max(3,Math.min(6,Math.floor(input.duration/8)));
 const chosen=[...pool].sort((a,b)=>a.muscle.localeCompare(b.muscle)).slice(0,count);
 return {title:"Your FitForge training session",goal:input.goal,durationMin:input.duration,disclaimer:"This is a general fitness template, not medical advice. Adjust effort to a comfortable level and stop if you feel pain, dizziness or unusual symptoms.",warmup:["3–5 minutes of easy walking or marching","Gentle shoulder and hip mobility"],cooldown:["2–3 minutes of easy movement","Gentle, pain-free stretches"],daysPerWeek:input.days,exercises:chosen.map((e:Exercise)=>({...e,sets:input.intensity==="easy"?2:e.sets}))};
}
export async function generatePlan(input:WorkoutInput){
 if(process.env.OPENAI_API_KEY){
  try{
   const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${process.env.OPENAI_API_KEY}`},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",response_format:{type:"json_object"},messages:[{role:"system",content:"Create a conservative general fitness workout. Never prescribe through pain or claim medical treatment. Respect limitations; if limitations are present, recommend professional clearance and avoid affected movements. Return JSON with title,goal,durationMin,disclaimer,warmup,cooldown,daysPerWeek,exercises. Exercises must use only these IDs: squat,pushup,glutebridge,bird-dog,lunge,row,plank,march. Include id,name,muscle,sets,reps,restSec,cue. Keep the plan age-appropriate and beginner-safe."},{role:"user",content:JSON.stringify(input)}]})});
   if(!response.ok)throw new Error("AI provider error");
   const data=await response.json();const parsed=JSON.parse(data.choices[0].message.content);
   if(!Array.isArray(parsed.exercises)||!parsed.exercises.length)throw new Error("Invalid AI plan");
   const allowed=new Set(exercises.map(e=>e.id));parsed.exercises=parsed.exercises.filter((e:any)=>allowed.has(e.id));
   if(!parsed.exercises.length)throw new Error("No valid exercises");return parsed;
  }catch(error){console.warn("AI generation fallback:",error);}
 }
 return fallbackPlan(input);
}
