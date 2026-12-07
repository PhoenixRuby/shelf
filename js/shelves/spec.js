export const defaultRack=()=>({w:900,h:1800,d:400,gap:5,lip:true,sides:'hidden',layers:[{y:80,d:400},{y:490,d:400},{y:900,d:400},{y:1310,d:400}]});
export function spaces(r){return [...r.layers].sort((a,b)=>a.y-b.y).map((l,i,a)=>({...l,index:r.layers.indexOf(l),w:r.w-40,depth:Math.min(l.d,r.d)-12-(r.lip?12:0),height:(a[i+1]?.y??r.h)-l.y-18}))}
