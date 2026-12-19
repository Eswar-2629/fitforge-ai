export type Exercise={id:string;name:string;muscle:string;equipment:string[];level:string;description:string;sets:number;reps:string;restSec:number;cue:string;};
export const exercises:Exercise[]=[
{id:"squat",name:"Bodyweight squat",muscle:"Legs",equipment:["none"],level:"beginner",description:"A controlled lower-body movement.",sets:3,reps:"8–12",restSec:60,cue:"Keep the movement comfortable; knees track in line with toes."},
{id:"pushup",name:"Incline push-up",muscle:"Chest",equipment:["bench","wall","none"],level:"beginner",description:"A scalable upper-body pushing movement.",sets:3,reps:"6–10",restSec:60,cue:"Keep your body in one line and use a stable surface."},
{id:"glutebridge",name:"Glute bridge",muscle:"Glutes",equipment:["mat","none"],level:"beginner",description:"A floor-based hip extension exercise.",sets:3,reps:"10–12",restSec:45,cue:"Lift only as high as comfortable; avoid arching your lower back."},
{id:"bird-dog",name:"Bird dog",muscle:"Core",equipment:["mat","none"],level:"beginner",description:"A controlled stability exercise.",sets:2,reps:"8 each side",restSec:45,cue:"Move slowly and keep hips level."},
{id:"lunge",name:"Supported reverse lunge",muscle:"Legs",equipment:["none"],level:"intermediate",description:"A unilateral lower-body movement.",sets:2,reps:"8 each side",restSec:60,cue:"Hold a stable support if needed; use a comfortable range."},
{id:"row",name:"Resistance-band row",muscle:"Back",equipment:["band"],level:"beginner",description:"A pulling movement for upper-back strength.",sets:3,reps:"10–12",restSec:60,cue:"Anchor the band safely and draw elbows back without shrugging."},
{id:"plank",name:"Knee plank",muscle:"Core",equipment:["mat","none"],level:"beginner",description:"A scalable trunk stability hold.",sets:2,reps:"15–25 sec",restSec:45,cue:"Breathe steadily; stop if you feel pain or strain."},
{id:"march",name:"Standing march",muscle:"Cardio",equipment:["none"],level:"beginner",description:"A low-impact way to raise activity.",sets:3,reps:"45 sec",restSec:30,cue:"Use a steady pace and keep a stable posture."}
];
