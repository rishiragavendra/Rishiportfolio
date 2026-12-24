// A ring of screens turning round a light core in the server hall. Each skill fills the ring with its projects.
import {THREE,V,ICE,BLUE,TAU,ss,lerp,damp,hdr,glow,metal,rbox,box,cyl,lathe,add,grp,inst,shaft,flare,dust,canvasTex,text,fit,mark,loadTex} from './kit.js';
import {keyboard} from './keys.js';
import {SKILLS,PROJECTS,PROFILES} from './content.js';
const MAX=9,R=2.75,W=1.86,H=W*.625,CZ=-1.7,Y=2.2,find=n=>PROJECTS.items.find(p=>p.name===n)||PROFILES.find(p=>p.name===n);
export default function(scene,hall){
  const g=grp(scene),st=metal('#6d7883',.3,{rep:2,brushed:true}),dk=metal('#1a1e24',.38,{rep:2}),base=metal('#1a1e24',.36,{rep:3,brushed:true}),frame=metal('#1b1f26',.34,{brushed:true});
  // the platform
  const pf=grp(g,0,0,CZ);pf.scale.setScalar(1.1);add(pf,lathe([[0,0],[3.1,0],[3.1,.1],[3,.16],[2.6,.17],[2.56,.25],[1.9,.27],[1.86,.21],[0,.21]],160),base);const pl=[[3.05,.135,.9],[2.22,.268,1.3]].map(([r,y,i])=>{const m=glow(ICE,i);add(pf,new THREE.TorusGeometry(r,.011,8,180),m,0,y,0,Math.PI/2);return[m,i]});inst(pf,rbox(.09,.05,.22,.01),st,48,(d,i)=>{const a=i/48*TAU;d.position.set(Math.cos(a)*2.78,.185,Math.sin(a)*2.78);d.rotation.y=-a+Math.PI/2});
  // the core and the two rails the screens hang between
  const core=grp(g,0,0,CZ);add(core,cyl(.2,.26,3.9,48),dk,0,2.1,0);const hoops=Array.from({length:9},(_,i)=>{const m=glow(i%2?'#cfefff':ICE,1.8);add(core,new THREE.TorusGeometry(.27,.012,8,64),m,0,.6+i*.38,0,Math.PI/2);return m});shaft(core,1.2,1.7,4.4,ICE,.04,0,2.3,0);
  const rig=grp(g,0,0,CZ),ring=grp(rig);for(const y of[Y-1.04,Y+1.04]){add(rig,new THREE.TorusGeometry(R,.03,10,160),st,0,y,0,Math.PI/2);add(rig,new THREE.TorusGeometry(R+.05,.008,6,160),glow(ICE,1.3),0,y,0,Math.PI/2)}
  // pictures: a screenshot, a cover, or the name drawn on teal when a project has neither
  const blank=canvasTex(4,4,x=>{x.fillStyle='#04100f';x.fillRect(0,0,4,4)}),T={},pic=n=>{if(T[n])return T[n];const p=find(n),t=T[n]={t:blank},u=p&&(p.shot||p.cover);const draw=()=>{t.t=canvasTex(1024,640,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h);q.addColorStop(0,'#1f5e5a');q.addColorStop(1,'#0d2a2e');x.fillStyle=q;x.fillRect(0,0,w,h);mark(x,64,64,60,'#7ff5dc');text(x,n,64,h/2+50,fit(x,n,w-128,130),'#fff')})};if(u)loadTex(u,1280).then(([a])=>{t.t=a}).catch(draw);else draw();return t};SKILLS.items.forEach(s=>s.used.forEach(pic));
  const picks=[],scr=Array.from({length:MAX},(_,i)=>{const arm=grp(ring),q=grp(arm,0,Y,R),s=grp(q);add(s,rbox(W+.09,H+.09,.07,.018,3),frame,0,0,-.04);const m=new THREE.MeshBasicMaterial({map:blank}),em=glow(ICE,1);add(s,new THREE.PlaneGeometry(W,H),m,0,0,.001);for(const e of[-1,1]){add(s,box(.011,H+.09,.026),em,e*(W/2+.046),0,-.016);add(s,box(W+.1,.011,.026),em,0,e*(H/2+.046),-.016)}const pk=add(s,box(W,H,.12),new THREE.MeshBasicMaterial({visible:false}));picks.push([pk,i]);return{arm,q,s,m,em,f:0,b:.3}});
  flare(g,'#2b6f7a',.3,8,0,2.6,-6);const du=dust(g,110,[-5,5,.2,4.6,-6,.2],.013);
  // used: this skill's projects. n: how many. M: how many screens, repeating projects so the ring is never half empty
  let kb=false,lift=0,auto=false,idle=0,used=[],n=1,M=6,front=0,rot=0,to=0,tt=9,sw=9,next=null,held=false,calm=false,wh=0;
  const keys=keyboard(g),slots=()=>{M=n>=6?Math.min(n,MAX):n*Math.max(1,Math.floor(MAX/n));scr.forEach((s,i)=>{s.arm.visible=i<M;s.arm.rotation.y=i/M*TAU})},load=i=>{kb=!!SKILLS.items[i].keys;if(kb){keys.open(calm);return}used=SKILLS.items[i].used.filter(find);auto=used.every(u=>PROFILES.some(p=>p.name===u));idle=0;n=Math.max(1,used.length);slots()};load(0);
  const face=k=>{front=((k%M)+M)%M;const a=-front/M*TAU;to=a+Math.round((rot-a)/TAU)*TAU},near=(r=rot)=>((Math.round(-r/TAU*M)%M)+M)%M;
  const api={name:'skills',port:[1.5,4],root:g,floor:true,grid:1,fog:['#02070b',.046],get picks(){return kb?keys.picks:picks},region:.36,drag:true,tags:false,uiAt:.7,outTime:.8,glide:.3,anchor:()=>V(),
    pose:{enter:[V(-2.8,4.6,10.5),V(0,1.6,-1)],view:[V(-.3,3,7.5),V(0,2,-.3)],exit:[V(0,2.4,3.4),V(0,2.2,-3)]},fov:37,shift:[.16,0],focus:i=>SKILLS.items[i]?.keys?[V(-.3,4,6.6),V(0,1.55,-.5)]:[V(-.3,3,7.5),V(0,2,-.3)],
    lights:{key:[[-3,5.4,5],[0,1.4,-.6],'#dcefff',170,.7],rim:[[3.4,4.6,-5],[0,1,-.6],'#a4efe6',110,.7],p:[[[0,.7,1.6],ICE,3,4],[[-3,1.2,1.4],BLUE,12,8],[[3,1,1.4],BLUE,10,8]]},
    onturn:null,
    // show another skill: the screens switch off, the ring spins, the new projects switch on
    show(i,quick){if(quick||calm){load(i);rot=0;if(!kb)face(0);lift=kb?1:0;sw=9;return}next=i;sw=0;if(kb)keys.close();to=rot-TAU*.3},
    // bring project j to the front, whichever way round is shorter
    turn(j){idle=-6;if(kb){keys.pick(j);return}let best=0,d=9;for(let k=j;k<M;k+=n){const a=-k/M*TAU,e=Math.abs(a+Math.round((rot-a)/TAU)*TAU-rot);if(e<d){d=e;best=k}}face(best)},
    // d is wheel travel: 100 is one notch, which is one screen
    spin(d){if(next!==null)return;if(kb){keys.spin(d,j=>api.onturn?.(j));return}idle=-6;to-=d/100*TAU/M;wh=.2;const k=near(to);if(k!==front){front=k;api.onturn?.(k%n)}},
    enter(x){wh=0;calm=x.calm;hall.g.visible=true;hall.level(.8);load(Math.max(0,x.sel));lift=kb?1:0;front=0;to=0;rot=calm?0:2.6;tt=calm?9:0;sw=9},leave(){hall.g.visible=false},
    click(i){if(kb){keys.press(i);return{turn:i}}const p=PROFILES.find(p=>p.name===used[i%n]);return i===front?p?{link:p.live}:{open:used[i%n]}:{turn:i%n}},
    tick(t,dt,x){hall.tick(t);du.tick(t);tt+=dt;sw+=dt;
      if(next!==null&&sw>.52){load(next);next=null;if(!kb){rot=1.5;face(0)}}
      // for the keyboard the ring goes up into the ceiling and the hall dims
      const up=next!==null?!!SKILLS.items[next].keys:kb;lift=calm?+up:damp(lift,+up,up?5:4,dt);keys.tick(t,dt,x,lift);core.position.y=lift*5.4;core.visible=rig.visible=lift<.98;hall.level(.8-.45*lift);x.pts.forEach((p,i)=>i&&(p.intensity=(i===1?12:10)*(1-.88*lift)));
      // a skill with only profiles turns by itself, until someone takes over or points at the front screen
      if(auto&&!kb&&!calm&&next===null&&tt>3){if(x.drag||x.hit&&x.hit.id===front)idle=Math.min(idle,0);else if((idle+=dt)>4.5){idle=0;face(front+1);api.onturn?.(front%n,true)}}
      if(kb){}else if(x.drag&&next===null){rot+=x.dx*.0052;to=rot;held=true;front=near()}else if(held){held=false;idle=-6;const k=near();face(k);api.onturn?.(k%n)}
      if(wh>0&&!x.drag&&(wh-=dt)<=0&&next===null)face(near(to));
      rot=damp(rot,to,tt<2.4?2:3,dt);ring.rotation.y=rot;
      // the rig comes down from the ceiling when you arrive and lifts as you leave
      const e=1-Math.pow(1-ss(0,1.5,tt),2),o=ss(0,1,x.out);rig.position.y=(1-e)*2.6+o*1.1+lift*5.4;pl.forEach(([m,i],k)=>m.color.copy(hdr(ICE,i*ss(.1+k*.25,.7+k*.25,tt))));hoops.forEach((m,i)=>m.color.copy(hdr(i%2?'#cfefff':ICE,(calm?1.5:1.1+.8*Math.max(0,Math.sin(t*2.2-i*.7)))*ss(i*.06,.4+i*.06,tt))));
      if(!kb)for(let i=0;i<M;i++){const s=scr[i],on=i===front,h=x.hit&&x.hit.id===i&&!on,a=((i-front)%M+M)%M,ord=Math.min(a,M-a),p=ss(.75+ord*.13,1.05+ord*.13,tt)*(next!==null?1-ss(ord*.04,.26+ord*.04,sw):sw<3?ss(.58+ord*.08,.86+ord*.08,sw):1)*(1-ss(.0,.6,x.out));
        s.f=damp(s.f,on?1:0,4,dt);s.b=damp(s.b,on?.86:h?.74:.5,5,dt);s.q.position.z=R+s.f*.42+(h?.06:0);const z=(M>8?.93:M<7?1.08:1)*(1-s.f)+s.f*1.24;s.s.scale.set(z,z*Math.max(.012,p),1);s.s.rotation.set(on?-x.py*.04:0,on?x.px*.07:0,0);
        const tx=(T[used[i%n]]||{t:blank}).t;if(s.m.map!==tx)s.m.map=tx;s.m.color.setScalar(s.b*p+(p>.02&&p<.9?.25*(1-p):0));s.em.color.copy(hdr(ICE,.12+(.45+s.f*1.6+(h?.6:0))*p))}}};
  return api;
}
