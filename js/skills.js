// A round stage in the server hall with six objects, one per skill. The chosen one turns to the front.
import {THREE,V,ICE,TAU,ss,damp,rnd,hdr,glow,metal,rbox,box,cyl,lathe,add,grp,inst,rod,shaft,flare,dust} from './kit.js';
import {SKILLS} from './content.js';
export default function(scene,hall){
  const g=grp(scene),n=SKILLS.items.length,R=2.75,CZ=-1.9,Y=1.98,st=metal('#bcc7ce',.36,{rep:1.5,brushed:true}),dk=metal('#4c565e',.42,{rep:1.5}),ice=[];
  const lit=()=>{const m=glow(ICE,1);ice.push(m);return m};
  /* ---- the six objects, each about 1.5 across ---- */
  const OBJ=[
    // a shield with a keyhole
    (q,m)=>{const s=(k,h)=>{const a=new THREE.Shape();a.moveTo(0,.86*k);a.bezierCurveTo(.26*k,.7*k,.5*k,.62*k,.7*k,.6*k);a.bezierCurveTo(.72*k,-.02*k,.5*k,-.58*k,0,-.88*k);a.bezierCurveTo(-.5*k,-.58*k,-.72*k,-.02*k,-.7*k,.6*k);a.bezierCurveTo(-.5*k,.62*k,-.26*k,.7*k,0,.86*k);if(h)a.holes.push(new THREE.Path(h));return a},pts=k=>s(k).getPoints(24).reverse(),ex=(a,d,b=.02)=>new THREE.ExtrudeGeometry(a,{depth:d,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:24});
      add(q,ex(s(1,pts(.84)),.2),st,0,0,-.1);add(q,ex(s(.8),.1),dk,0,0,-.05);add(q,ex(s(.815,pts(.79)),.13,.004),m,0,0,-.065);for(const z of[.075,-.115]){add(q,cyl(.15,.15,.05,40),m,0,.12,z+.02,Math.PI/2);add(q,box(.12,.34,.05),m,0,-.1,z+.02)}},
    // a database: three drums with light between them
    (q,m)=>{for(let i=0;i<3;i++){const y=(i-1)*.54;add(q,lathe([[0,-.2],[.6,-.2],[.66,-.16],[.66,.16],[.6,.2],[0,.2]],96),i%2?dk:st,0,y,0);inst(q,box(.035,.1,.02),m,5,(d,j)=>{const a=(j-2)*.13+.25;d.position.set(Math.sin(a)*.665,y,Math.cos(a)*.665);d.rotation.y=a});if(i<2)add(q,cyl(.57,.57,.14,96),m,0,y+.27,0)}add(q,new THREE.TorusGeometry(.5,.012,8,96),m,0,.745,0,Math.PI/2)},
    // a small neural net: three layers, fully joined
    (q,m)=>{const P=[3,4,4,2].map((c,l)=>Array.from({length:c},(_,j)=>{const a=j/c*TAU+l*.6,r=l===3?.26:.5;return V((l-1.5)*.5,Math.cos(a)*r,Math.sin(a)*r)}));for(let l=0;l<3;l++)for(const a of P[l])for(const b of P[l+1])rod(q,a,b,.0085,l%2?dk:st,8);P.forEach((L,l)=>L.forEach((p,j)=>{add(q,new THREE.SphereGeometry(.105,32,24),(l+j)%2?st:dk,...p);add(q,new THREE.TorusGeometry(.122,.011,8,40),m,p.x,p.y,p.z,0,Math.PI/2)}))},
    // blocks, chained
    (q,m)=>{const C=[[-.62,.42,0],[0,0,0],[.62,-.42,0]];C.forEach(([x,y],i)=>{const c=grp(q,x,y,0),a=.27;c.rotation.set(.3,.5,0);for(const u of[-1,1])for(const v of[-1,1]){add(c,rbox(a*2+.07,.07,.07,.014),st,0,u*a,v*a);add(c,rbox(.07,a*2+.07,.07,.014),st,u*a,0,v*a);add(c,rbox(.07,.07,a*2+.07,.014),st,u*a,v*a,0)}add(c,rbox(.27,.27,.27,.03),i===1?m:dk);if(i!==1)add(c,rbox(.285,.02,.285,.008),m)});for(const i of[0,1])for(const z of[-.07,.07])rod(q,V(C[i][0]+.2,C[i][1]-.14,z),V(C[i+1][0]-.2,C[i+1][1]+.14,z),.022,m)},
    // code braces around the slashes of the logo
    (q,m)=>{for(const s of[-1,1]){const p=[[.34,.78],[.5,.76],[.57,.62],[.57,.26],[.63,.1],[.82,0],[.63,-.1],[.57,-.26],[.57,-.62],[.5,-.76],[.34,-.78]].map(([x,y])=>V(s*x,y,0)),c=new THREE.CatmullRomCurve3(p,false,'catmullrom',.35);add(q,new THREE.TubeGeometry(c,120,.075,20),st);for(const e of[p[0],p[10]])add(q,new THREE.SphereGeometry(.075,20,16),st,...e)}for(let i=0;i<3;i++){const b=add(q,rbox(.075,.62,.12,.012),i===1?dk:m,(i-1)*.19,0,0);b.rotation.z=-.36}},
    // a puzzle cube with one piece sliding home
    (q,m)=>{for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){if(!x&&!y&&!z)continue;const k=x===1&&y===1&&z===1,on=k||(x+y*2+z*3+9)%7===0,o=add(q,rbox(.36,.36,.36,.035),on?m:(x+y+z)%2?st:dk,x*.385,y*.385,z*.385);if(k)q.userData.key=o}}];
  // the stage
  const base=grp(g,0,0,CZ);add(base,lathe([[0,0],[4,0],[4,.12],[3.9,.19],[3.3,.2],[3.25,.3],[2.2,.31],[2.15,.25],[0,.25]],160),metal('#1a1e24',.36,{rep:3,brushed:true}));for(const[r,y,i]of[[3.95,.16,.9],[2.74,.312,.5]])add(base,new THREE.TorusGeometry(r,.011,8,200),glow(ICE,i),0,y,0,Math.PI/2);
  const car=grp(base),picks=[],pod=SKILLS.items.map((it,i)=>{const a=i/n*TAU,arm=grp(car);arm.rotation.y=a;const p=grp(arm,0,0,R),m=lit(),rm=lit();add(p,lathe([[0,.25],[.62,.25],[.62,.42],[.56,.48],[.4,.5],[0,.5]],80),dk);add(p,new THREE.TorusGeometry(.5,.012,8,100),rm,0,.497,0,Math.PI/2);const q=grp(p,0,Y,0);OBJ[i%OBJ.length](q,m);const sh=shaft(p,.5,.42,1.9,ICE,.12,0,1.42,0);const pk=add(p,box(1.5,2.5,1.5),new THREE.MeshBasicMaterial({visible:false}),0,1.5,0);picks.push([pk,i]);return{p,q,m,rm,sh,a,key:q.userData.key,sp:i*1.1}});
  flare(g,'#2b6f7a',.32,8,0,2.6,-6);const du=dust(g,170,[-5,5,.2,4.6,-6,3],.013);let rot=0,o=0;
  return{name:'skills',port:[1.62,3.5],root:g,floor:true,grid:1,fog:['#02070b',.05],picks,tags:false,anchor:i=>pod[i].q.getWorldPosition(V()),
    pose:{enter:[V(-2.2,3.6,9.6),V(0,1.9,-1)],view:[V(0,2.45,6.6),V(0,1.62,0)],exit:[V(0,2.2,4.2),V(0,2,-2)]},fov:35,shift:[0,.03],focus:()=>[V(0,2.45,6.6),V(0,1.62,0)],
    lights:{key:[[-3.6,6.4,5.6],[0,1.6,.4],'#f0f5f8',430,.55],rim:[[3.8,5,-4.4],[0,1.8,0],'#a4e6e6',190,.7],p:[[[0,.7,1.9],ICE,2.2,4],[[-3.4,2.4,3.4],'#c4d6e2',9,8],[[3.6,2.4,2.6],'#8fb0d8',9,8]]},
    enter(x){o=x.calm?1:0;hall.g.visible=true;hall.level(.55)},leave(){hall.g.visible=false},click:id=>id,
    tick(t,dt,x){hall.tick(t);du.tick(t);o=Math.min(1,o+dt/1.8);const s=Math.max(0,x.sel),T=-pod[s].a;rot=damp(rot,T+Math.round((rot-T)/TAU)*TAU,2.6,dt);car.rotation.y=rot+(1-ss(0,1,o))*-.7;
      pod.forEach((d,i)=>{const on=i===s,h=x.hit&&x.hit.id===i&&!on,k=d.k=damp(d.k??0,on?1:h?.55:.16,3.6,dt);d.sp+=dt*(x.calm?0:.16+k*.12);d.q.rotation.y=on?damp(d.q.rotation.y,Math.sin(d.sp)*.42+x.px*.35,3,dt):damp(d.q.rotation.y,Math.sin(d.sp)*.6,2,dt);d.q.position.y=Y-.32+k*.32+(x.calm?0:Math.sin(t*.9+i)*.03);d.q.scale.setScalar(.66+k*.36);d.m.color.copy(hdr(ICE,.12+k*1.25));d.rm.color.copy(hdr(ICE,.15+k*1.1));d.sh.material.uniforms.c.value.copy(hdr(ICE,k*k*.16));if(d.key){const e=.385+(x.calm?0:.2*Math.pow(.5+.5*Math.sin(t*1.2),3));d.key.position.set(e,e,e)}})}};
}
