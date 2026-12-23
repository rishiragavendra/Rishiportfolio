// A robot arm in the server hall. It keeps the certificates in a rack and holds up the one you choose.
import {THREE,V,ICE,BLUE,TAU,ss,lerp,damp,clamp,hdr,glow,metal,matte,rbox,box,cyl,lathe,add,grp,inst,dust,flare,loadTex,mergeGeometries} from './kit.js';
import {CERTS} from './content.js';
const GOLD='#ffb84d',HR=1.24,HD=2.25,ASP=1.44,X=V(1,0,0),Y=V(0,1,0),LEAN=-.1,COS=Math.cos(LEAN),SIN=Math.sin(LEAN);
// the rack: the next certificate stands in front, the one before it at the back
const F0=.95,GAP=.29,FRONT=F0+.14,ROOM=10;
// seconds: put one back, travel along the rack, lift the next
const PUT=.44,MOVE=.16,LIFT=.54;
export default function(scene,hall){
  const g=grp(scene),dk=metal('#1a1e24',.38,{rep:2}),base=metal('#1a1e24',.36,{rep:3,brushed:true}),st=metal('#6d7883',.3,{rep:2,brushed:true}),arm=metal('#a9b4bd',.34,{brushed:true}),frame=metal('#1b1f26',.34,{brushed:true}),mat=new THREE.MeshBasicMaterial({color:'#04090b'}),cable=matte('#0b0d11',.5),hide=new THREE.MeshBasicMaterial({visible:false});
  // everything that glows in the colour of the open group: teal for courses, gold for competitions
  const acc=new THREE.Color(ICE),TEAL=new THREE.Color(ICE),AMB=new THREE.Color(GOLD),lit=[],shine=i=>{const m=glow(ICE,i);lit.push([m,i]);return m};
  // platform
  const pf=grp(g,.75,0,.1);pf.scale.setScalar(.66);add(pf,lathe([[0,0],[3.1,0],[3.1,.1],[3,.16],[2.6,.17],[2.56,.25],[1.9,.27],[1.86,.21],[0,.21]],160),base);for(const[r,y,i]of[[3.05,.135,1],[2.22,.268,1.3]])add(pf,new THREE.TorusGeometry(r,.013,8,180),shine(i),0,y,0,Math.PI/2);inst(pf,rbox(.09,.05,.22,.01),st.clone(),48,(d,i)=>{const a=i/48*TAU;d.position.set(Math.cos(a)*2.78,.185,Math.sin(a)*2.78);d.rotation.y=-a+Math.PI/2});
  // rack
  const K=grp(g,3.55,0,-.7);K.rotation.y=-1.02;add(K,rbox(1.95,.55,3.1,.04),dk,0,.27,-.4);for(const e of[-1,1])add(K,box(.02,.02,3.05),shine(2),e*.975,.55,-.4);K.updateWorldMatrix(true,false);const KM=K.matrixWorld.clone(),KQ=K.quaternion.clone();
  /* ---- certificates. Built one unit tall and scaled: small in the rack, large in the arm ---- */
  const W=ASP,edge=mergeGeometries([[-1,0],[1,0],[0,-1],[0,1]].map(([a,b])=>box(a?.0065:W,a?1:.0065,.04).translate(a*W/2,b/2,-.022))),plate=rbox(W,1,.04,.012,3),pane=new THREE.PlaneGeometry(1,1),hit=box(W,1.35,.1).translate(0,-.17,0);
  const gs=[0,1].map(k=>CERTS.items.map((c,i)=>(c.group||0)===k?i:-1).filter(i=>i>=0)),picks=[];
  const cards=CERTS.items.map((c,i)=>{const gi=c.group||0,L=gs[gi],n=L.indexOf(i),q=grp(g);add(q,plate,frame,0,0,-.024);add(q,pane,mat,0,0,-.0025).scale.set(W*.97,.96,1);const m=new THREE.MeshBasicMaterial({color:'#0a1518'}),p=add(q,pane,m,0,0,.001),em=glow(ICE,1);p.scale.set(W*.95,.94,1);add(q,edge,em);const pk=add(q,hit,hide);picks.push([pk,i]);
    const o={i,gi,n,q,m,p,em,pk,z:F0,len:L.length,rise:0,up:0,b:.4,lo:null,hi:null,pos:V(),rot:new THREE.Quaternion(),s:HR};
    loadTex(c.src,560).then(([t,r])=>{o.lo=t;o.r=r;if(!m.map){m.map=t;m.needsUpdate=true}const w=Math.min(W*.95,.94*r);p.scale.set(w,w/r,1)}).catch(()=>{});return o});
  // the one in the arm gets a sharp picture; the last few are kept
  const sharp=[];const crisp=o=>{if(!o||o.hi||o.busy)return;o.busy=true;loadTex(CERTS.items[o.i].src,1400).then(([t])=>{o.hi=t;o.m.map=t;o.m.needsUpdate=true;sharp.push(o);if(sharp.length>5){const k=sharp.findIndex(z=>z.i!==want&&z.i!==held);const z=sharp.splice(k,1)[0];z.m.map=z.lo;z.hi.dispose();z.hi=null}}).catch(()=>{}).finally(()=>o.busy=false)};
  /* ---- the arm: ceiling mount, shoulder, elbow, wrist, grip ---- */
  const J0=V(2.75,4.95,-1.3),J1=V(2.5,3.9,-1),L1=1.6,L2=1;add(g,cyl(.42,.5,.25,48),base,J0.x,4.85,J0.z);
  const link=(r,m)=>add(g,cyl(r,r,1,24),m),set=(o,a,b)=>{o.position.copy(a).lerp(b,.5);t1.copy(b).sub(a);o.scale.set(1,t1.length(),1);o.quaternion.setFromUnitVectors(Y,t1.normalize())},t1=V(),t2=V(),t3=V();
  const l0=link(.17,arm),l1=link(.14,base),l1b=link(.1,arm),l2=link(.11,arm),l3=link(.05,st),c1=link(.022,cable),c2=link(.02,cable);
  const joint=(r)=>{const j=grp(g);add(j,cyl(r,r,.34,40),dk,0,0,0,Math.PI/2);for(const e of[-1,1])add(j,new THREE.TorusGeometry(r*.86,.012,8,60),shine(2.2),0,0,e*.18);return j},j1=joint(.2),j2=joint(.18),j3=joint(.14);j1.position.copy(J1);set(l0,J0,J1);
  const hand=grp(g),grip=grp(hand);add(grip,rbox(1.5,.09,.14,.02),st,0,.1,0);for(const e of[-1,1])add(grip,rbox(.12,.24,.2,.02),st,e*.66,.0,0);
  const elbow=V(),wrist=V(),reach=h=>{wrist.copy(h).add(t3.set(0,.32,0));t1.copy(wrist).sub(J1);const d=t1.length(),k=Math.max(1,d/(L1+L2)*1.015),a=L1*k,b=L2*k,m=(a*a-b*b+d*d)/(2*d),u=Math.sqrt(Math.max(0,a*a-m*m));t1.normalize();t2.set(-.12,1,.1).addScaledVector(t1,-t2.dot(t1)).normalize();elbow.copy(J1).addScaledVector(t1,m).addScaledVector(t2,u);elbow.y=Math.min(elbow.y,4.35);set(l1,J1,elbow);l1b.visible=false;set(l2,elbow,wrist);set(l3,wrist,t3.copy(h).add(t2.set(0,.08,0)));set(c1,t1.copy(J1).add(t3.set(.13,.06,.13)),t2.copy(elbow).add(t3.set(.1,.06,.1)));const e2=elbow.clone().add(t3.set(.1,.03,.1));set(c2,e2,t2.copy(wrist).add(t3.set(.08,.05,.08)));j2.position.copy(elbow);j3.position.copy(wrist)};
  /* ---- poses ---- */
  const lq=new THREE.Quaternion(),slot=(o,p,q)=>{const h=HR/2;p.set(0,.57+o.rise-(1-o.up)*1.5+COS*h,o.z+SIN*h).applyMatrix4(KM);q.copy(KQ).multiply(lq.setFromAxisAngle(X,LEAN))};
  const DP=V(.75,2.1,.42),DQ=new THREE.Quaternion(),sp=V(),sq=new THREE.Quaternion(),b1=V(),b2=V(),dp=V();
  // k: 0 in the rack, 1 held up
  const fly=(o,k)=>{slot(o,sp,sq);const a=1-k;b1.copy(sp).y+=1.35;b2.copy(dp).add(t1.set(.75,.55,-.1));o.pos.set(0,0,0).addScaledVector(sp,a*a*a).addScaledVector(b1,3*a*a*k).addScaledVector(b2,3*a*k*k).addScaledVector(dp,k*k*k);o.rot.copy(sq).slerp(DQ,ss(.18,.95,k));o.s=lerp(HR,HD,ss(.12,.95,k))};
  const gp=V(),gq=new THREE.Quaternion(),gf=V(),gfq=new THREE.Quaternion(),top=(o,p,q)=>{q.copy(o.rot);p.copy(Y).applyQuaternion(o.rot).multiplyScalar(o.s/2).add(o.pos)};
  flare(g,'#2b6f7a',.3,8,0,2.6,-6);const du=dust(g,120,[-5,5,.2,4.6,-6,3],.013);
  let want=0,held=-1,open=0,first=0,back=1,mode='rest',mt=0,hurry=1,tt=9,calm=false,wide=.6;
  const begin=m=>{mode=m;mt=0},H=()=>cards[held];
  const group=k=>{open=k};
  // where a certificate belongs in the rack, or null when it is out of sight below it
  const place=c=>{const S=Math.min(ROOM,c.len-1),r=(c.n-first+c.len)%c.len;if(c.i===held||!r&&c.i!==want)return mode!=='hold'&&!back?FRONT:F0-S*GAP;if(!r)return FRONT;const s=c.len-1<=ROOM||r<S?r-1:r===c.len-1?S-1:-1;return s>=0?F0-s*GAP:c.i===want?FRONT:null};
  return{name:'certifications',port:[1,4],root:g,floor:true,grid:1,fog:['#02070b',.046],picks,region:.34,drag:false,swipe:true,tags:false,uiAt:.7,outTime:.8,glide:.3,anchor:()=>V(),
    pose:{enter:[V(-2.6,4.2,10.8),V(0,1.7,-1)],view:[V(0,2.4,8),V(0,2.12,0)],exit:[V(0,2.4,3.6),V(0,2.2,-3)],phone:[V(1.05,2.45,12.4),V(1.05,2.35,0)]},fov:40,shift:[0,0],
    lights:{key:[[-3,5.4,5],[0,1.4,-.6],'#dcefff',170,.7],rim:[[3.4,4.6,-5],[0,1,-.6],'#a4efe6',110,.7],p:[[[1,.7,2.4],ICE,5,6],[[-3,1.2,1],ICE,8,7],[[3.4,1.4,1.5],ICE,9,7]]},
    show(i){if(cards[i]){want=i;crisp(cards[i])}},
    enter(x){calm=x.calm;hall.g.visible=true;hall.g.position.x=1.35;hall.level(.8);want=x.sel>=0?x.sel:0;held=-1;group(cards[want]?.gi||0);first=cards[want]?.n||0;acc.copy(open?AMB:TEAL);for(const c of cards){c.up=0;c.rise=0;c.z=place(c)??F0}crisp(cards[want]);tt=calm?9:0;begin('rest')},
    leave(){hall.g.visible=false;hall.g.position.x=0},
    click(i){return i===held&&i===want?{view:i}:i},
    tick(t,dt,x){hall.tick(t);du.tick(t);tt+=dt;mt+=dt*hurry;const n=cards.length;if(!n)return;
      dp.copy(DP);if(!calm)dp.y+=Math.sin(t*1.5)*.012;dp.y+=x.out*1.3;DQ.setFromEuler(eu.set(calm?0:-x.py*.035,calm?-.06:-.06+x.px*.06,0));
      // what the arm does next. It always goes for the newest choice, so fast scrolling never queues up swaps.
      if(calm&&held!==want){held=want;group(cards[want].gi);first=cards[want].n;begin('hold')}
      if(mode==='rest'&&tt>.55){gf.copy(gp);gfq.copy(gq);begin('move')}
      else if(mode==='hold'&&held!==want){hurry=1;const h=H(),c=cards[want];back=!(c.gi===h.gi&&c.len>2&&(c.n+1)%c.len===h.n);begin('put')}
      else if(mode==='put'&&mt>=PUT){top(H(),gf,gfq);held=-1;if(cards[want].gi!==open){group(cards[want].gi);first=cards[want].n}begin('move')}
      else if(mode==='move'){const c=cards[want];if(c.gi!==open){group(c.gi);first=c.n}if(mt>=MOVE&&c.up>.93){held=want;first=c.n;begin('lift')}}
      else if(mode==='lift'){hurry=held!==want?1.8:1;if(mt>=LIFT){hurry=1;begin('hold')}}
      const w=cards[want],k=mode==='hold'?1:mode==='lift'?ez(mt/LIFT):mode==='put'?1-ez(mt/PUT):0;
      acc.lerp(open?AMB:TEAL,calm?1:1-Math.exp(-6*dt));for(const[m,i]of lit)m.color.copy(acc).multiplyScalar(i);if(x.pts)for(const p of x.pts)p.color.copy(acc);
      for(const c of cards){const on=c.gi===open,h=x.hit&&x.hit.id===c.i&&c.i!==held;const z=on?place(c):null,far=z!==null&&Math.abs(z-c.z)>GAP*2.5;
        // short moves slide along the rack; long ones duck under it and come up in the new place
        if(c.i===held){if(mode!=='lift')c.z=z}else if(z!==null){if(far){if(c.up<.06||calm)c.z=z}else c.z=damp(c.z,z,calm?99:11,dt)}
        c.up=c.i===held?1:damp(c.up,z!==null&&!far&&tt>.15+(F0-z)*.12&&x.out<.05?1:0,calm?99:far?22:12,dt);c.pk.layers.set(on&&c.up>.5?0:1);
        c.rise=damp(c.rise,c.i===held||!on?0:c===w?.42:h?.36:0,calm?99:15,dt);
        if(c.i===held)fly(c,k);else{slot(c,c.pos,c.rot);c.s=HR}
        c.q.visible=c.up>.02||c.i===held;c.q.position.copy(c.pos);c.q.quaternion.copy(c.rot);c.q.scale.setScalar(c.s);
        const f=c.i===held?k:0;c.b=damp(c.b,f>.5?.86:h||c===w?.76:.56,7,dt);if(c.m.map)c.m.color.setScalar(c.b);c.em.color.copy(acc).multiplyScalar(lerp(h||c===w?1.8:1.05,2.5,f))}
      // the grip rides on the certificate, or glides along the rack between two of them
      if(held>=0){top(H(),gp,gq);wide=lerp(.6,1,ss(.12,.95,k))}
      else if(mode==='move'){top(w,sp,sq);const e=ez(clamp(mt/MOVE));gp.copy(gf).lerp(sp,e);gp.y+=Math.sin(e*Math.PI)*.18;gq.copy(gfq).slerp(sq,e);wide=.6}
      else{gp.set(1.6,3.3,.1);gq.identity();wide=.6}
      hand.position.copy(gp);hand.quaternion.copy(gq);grip.scale.set(wide,lerp(.75,1,(wide-.6)/.4),1);reach(gp)}};
}
const eu=new THREE.Euler(),ez=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
