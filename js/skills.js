// Six machined plates in an exploded stack, one per skill. The chosen one slides out and its engraving lights up.
import {THREE,V,ICE,TAU,damp,rnd,hdr,glow,metal,matte,box,slab,add,grp,dust,canvasTex,text,mark,flare} from './kit.js';
import {SKILLS} from './content.js';
const W=3.7,D=2.5,H=.1,GAP=.5,BASE=.42;
/* a different engraving for each plate: fine line work, drawn in the area right of the name */
const ART=[
  x=>{for(let i=1;i<9;i++){x.beginPath();x.arc(1010,420,i*46,0,TAU);x.stroke()}for(let i=0;i<24;i++){const a=i/24*TAU;x.beginPath();x.moveTo(1010+Math.cos(a)*46,420+Math.sin(a)*46);x.lineTo(1010+Math.cos(a)*368,420+Math.sin(a)*368);x.stroke()}for(const[a,r]of[[.6,184],[2.3,276],[4.1,138],[5.2,322]]){x.beginPath();x.arc(1010+Math.cos(a)*r,420+Math.sin(a)*r,13,0,TAU);x.fill()}},
  x=>{for(let i=0;i<5;i++){const y=90+i*140;x.strokeRect(700,y,640,104);for(let j=0;j<8;j++)if(j!==(i*3)%8)x.strokeRect(722+j*77,y+22,58,60);else x.fillRect(722+j*77,y+22,58,60)}},
  x=>{const L=[4,7,7,5,2],P=L.map((n,i)=>Array.from({length:n},(_,j)=>[720+i*152,420+(j-(n-1)/2)*98]));x.lineWidth=1.6;for(let i=0;i<4;i++)for(const a of P[i])for(const b of P[i+1]){x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}x.lineWidth=3;P.flat().forEach(p=>{x.beginPath();x.arc(...p,14,0,TAU);x.fill()})},
  x=>{const h=(a,b,r)=>{x.beginPath();for(let i=0;i<=6;i++)x.lineTo(a+Math.cos(i/6*TAU+.5236)*r,b+Math.sin(i/6*TAU+.5236)*r);x.stroke()};for(let j=0;j<4;j++)for(let i=0;i<5;i++){const a=720+i*142+(j%2)*71,b=130+j*190;if(a>1380)continue;h(a,b,62);h(a,b,40);if((i+j)%3===0){x.beginPath();x.arc(a,b,14,0,TAU);x.fill()}if(a+142<1380){x.beginPath();x.moveTo(a+62,b);x.lineTo(a+80,b);x.stroke()}}},
  x=>{let y=90;for(const[a,...w]of[[0,150,90],[1,220,60,140],[2,120,180],[2,260],[1,80,120],[0,60],[0,190,110],[1,140,240],[2,90,60,160],[1,70],[0,60]]){let q=700+a*56;for(const k of w){x.fillRect(q,y,k,20);q+=k+24}y+=62}},
  x=>{const n=(a,b,w,l)=>{if(l<4)for(const s of[-1,1]){const c=a+s*w,e=b+160;x.beginPath();x.moveTo(a,b);x.lineTo(c,e);x.stroke();n(c,e,w/2,l+1)}x.fillStyle=l===4?'#000':x.strokeStyle;x.beginPath();x.arc(a,b,l===4?11:18,0,TAU);x.fill();x.stroke()};n(1030,90,168,0)}];
export default function(scene){
  const g=grp(scene),st=grp(g),plates=[],picks=[],n=SKILLS.items.length;
  SKILLS.items.forEach((it,i)=>{const p=grp(st),y=BASE+(n-1-i)*GAP,CW=1480,CH=1000;
    // name along the front edge, engraving behind it
    const draw=(c,a,bg)=>canvasTex(CW,CH,x=>{x.fillStyle=bg;x.fillRect(0,0,CW,CH);if(bg!=='#000')for(let k=0;k<2600;k++){x.fillStyle=`rgba(${rnd()<.5?'255,255,255':'0,0,0'},.03)`;x.fillRect(rnd(-100,CW),rnd(CH),rnd(200,800),1.3)}
      x.strokeStyle=x.fillStyle=a;x.lineWidth=3;x.save();x.translate(0,-10);ART[i](x);x.restore();text(x,it.name,74,CH-84,112,c,'left',700,'semi-condensed');mark(x,CW-150,CH-150,62,a)});
    const map=draw('#ffffff','#a9b6bc','#59646b'),em=draw('#ffffff','#2f6a63','#000');
    const top=metal('#ffffff',.44,{map,brushed:true,emissive:'#ffffff',emissiveMap:em,emissiveIntensity:0});
    add(p,slab(W,D,H,.12,.014),metal('#a2adb4',.3,{brushed:true}),0,0,0);const f=add(p,new THREE.PlaneGeometry(W-.1,D-.1),top,0,H/2+.0015,0,-Math.PI/2);f.castShadow=false;
    const line=glow(ICE,0);add(p,slab(W+.012,D+.012,.012,.12,.003),line,0,-.012,0);
    const hit=add(p,box(W,GAP*.8,D),new THREE.MeshBasicMaterial({visible:false}),0,0,0);picks.push([hit,i]);p.position.y=y;plates.push({p,y,top,line,k:0})});
  // four thin guide rods hold the stack together
  for(const[a,b]of[[-1,-1],[1,-1]])add(g,new THREE.CylinderGeometry(.016,.016,n*GAP+.1,20),metal('#8f9aa2',.2),a*(W/2+.12),(n*GAP+.1)/2,b*(D/2-.2));
  add(g,slab(W+.7,D+.5,.07,.16,.015),metal('#20262b',.4,{brushed:true}),0,.035,0);
  const du=dust(g,60,[-4,4,.3,4,-3,3],.011),shift=[.13,-.01];flare(g,'#4a6a75',.3,7,.6,3.9,-5);let r=0;
  const mid=BASE+(n-1)*GAP/2;
  return{name:'skills',port:[1.95,3.5],root:g,floor:true,grid:0,fog:['#04080a',.045],picks,tags:false,anchor:i=>V(-W/2,plates[i].y,D/2),
    pose:{enter:[V(-3.6,4.3,8.6),V(0,mid,0)],view:[V(-2.7,4.05,7.5),V(0,mid-.02,0)],exit:[V(-1.8,3.6,6.4),V(0,mid,0)]},fov:33,shift,
    lights:{key:[[-5.4,6.6,6.4],[0,1.5,0],'#f3f7f9',450,.5],rim:[[3.4,6.4,-6.4],[0,1.4,0],'#c3dde2',70,.6],p:[[[-4.6,2,2.5],'#a9c3d2',8,8],[[4.8,3.4,5.4],'#dfe9ee',9,10],[[0,2.4,-4.4],'#5b8a92',9,8]]},
    focus:i=>[V(-3.15,4.55+(n-1-i)*.08,9.5),V(.12,mid+(plates[i].y-mid)*.16,.1)],
    enter(){},leave(){},click:id=>id,
    tick(t,dt,x){du.tick(t);const s=x.sel,h=x.hit&&typeof x.hit.id==='number'?x.hit.id:x.hov??-1;r=damp(r,x.calm?0:Math.sin(t*.22)*.055+x.px*.05,1.6,dt);st.rotation.y=r;
      // the scene sits right of the list, and moves left when the project panel opens
      shift[0]=s>=0?-.012:.13;
      plates.forEach((o,i)=>{const on=i===s,hv=i===h&&!on;o.k=damp(o.k,on?1:hv?.28:0,4.2,dt);const lift=s<0?0:i<s?.2:i>s?-.05:0;o.p.position.y=damp(o.p.position.y,o.y+lift+(x.calm?0:Math.sin(t*.5+i*.7)*.008),3.4,dt);o.p.position.z=damp(o.p.position.z,on?.8:hv?.12:0,3.2,dt);o.p.position.x=damp(o.p.position.x,on?-.1:0,3.2,dt);o.top.emissiveIntensity=(.42+o.k*.7)*o.dim;o.line.color.copy(hdr(ICE,.05+o.k*1.25));o.dim=damp(o.dim??1,s>=0&&!on?.6:1,3,dt);o.top.color.setScalar(o.dim)})}};
}
