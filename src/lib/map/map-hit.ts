/** Pick the visually closest offset street side and snap its location onto its centreline. */
export interface HitLine {id:string;side:'left'|'right';coordinates:readonly number[][]}
type Point={x:number;y:number};
export function sideOffset(zoom:number):number {
 const stops=[[14,2],[16,6],[18,22],[20,64],[22,96]];
 for(let i=1;i<stops.length;i++)if(zoom<=stops[i][0]){const [z,a]=stops[i-1],[end,b]=stops[i];const t=Math.max(0,(Math.pow(2,zoom-z)-1)/(Math.pow(2,end-z)-1));return a+(b-a)*t;}
 return 96;
}
export function nearestStreetHit(lines:readonly HitLine[],point:Point,zoom:number,project:(coordinate:[number,number])=>Point):{id:string;coordinate:[number,number];distance:number}|null {
 let best:{id:string;coordinate:[number,number];distance:number}|null=null;
 for(const line of lines)for(let i=1;i<line.coordinates.length;i++){
  const a=line.coordinates[i-1],b=line.coordinates[i];if(a.length<2||b.length<2)continue;
  const p=project([a[0],a[1]]),q=project([b[0],b[1]]),dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);if(!len)continue;
  const offset=sideOffset(zoom)*(line.side==='left'?-1:1);
  const ax=p.x-dy/len*offset,ay=p.y+dx/len*offset;
  const t=Math.max(0,Math.min(1,((point.x-ax)*dx+(point.y-ay)*dy)/(len*len)));
  const distance=Math.hypot(point.x-(ax+t*dx),point.y-(ay+t*dy));
  if(!best||distance<best.distance)best={id:line.id,coordinate:[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])],distance};
 }
 return best;
}
