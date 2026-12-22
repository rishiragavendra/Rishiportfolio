// The opening: two swordsmen, one last move, RISHI. Everything here is drawn in code, there are no image files.
// It runs in its own thread (see opening.js), so it stays smooth while the 3D site loads behind it.
const INK='#02060a',ICE='#7ff5dc',RED='#ff5a48',PALE='#e6fff9',PI=Math.PI,D=PI/180;
const {sin,cos,min,max,abs,hypot,atan2,pow}=Math;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const EASE={o:k=>1-pow(1-k,4),i:k=>k*k*k,s:k=>k*k*(3-2*k),l:k=>k};

/* ---- when things happen, in seconds ---- */
export const T={eyes:1.1,dash:2.02,clash:2.14,heavy:3.7,air:4.02,black:4.62,write:4.7,flip:5.62,hold:6.35,cut:6.42,open:6.56,end:7.5};

/* ---- poses. Fighter faces +x. hip, lean, head tilt, feet, sword hand from the shoulder, sword angle, two hands? ---- */
const pose=(hx,hy,lean,head,ax,ay,bx,by,px,py,sw,two=1)=>({hx,hy,lean,head,ax,ay,bx,by,px,py,sw,two});
const P={
  iai:pose(0,.7,26,-14,.5,0,-.5,0,.2,-.4,196,0),   iai2:pose(-.03,.64,33,-20,.52,0,-.56,0,.17,-.38,196,0),
  calm:pose(0,.89,2,0,.2,0,-.2,0,.2,-.5,-58,0),    calm2:pose(.02,.84,9,-4,.34,0,-.32,0,.3,-.42,-30,0),
  dash:pose(0,.6,62,-40,.52,.16,-.74,.12,-.2,-.34,196,0),dashR:pose(0,.62,56,-34,.5,.14,-.74,.12,-.3,-.18,170,0),
  lock:pose(-.02,.7,24,-12,.44,0,-.62,0,.36,.0,68),  lock2:pose(.04,.66,32,-16,.44,0,-.66,0,.36,.04,74),
  ready:pose(0,.76,10,-4,.38,0,-.42,0,.34,-.2,48),
  high:pose(-.05,.8,-12,8,.36,0,-.42,0,.06,.46,128), down:pose(.14,.6,42,-20,.62,0,-.56,0,.4,-.36,-38),
  duck:pose(-.06,.46,46,-34,.5,0,-.6,0,-.06,-.34,-150),up:pose(.08,.86,-4,-8,.4,0,-.46,.02,.3,.44,72),
  block:pose(-.08,.7,-10,6,.34,0,-.56,0,.36,.12,112), side:pose(.12,.66,28,-10,.6,0,-.52,0,.52,.0,-4),
  sideW:pose(-.04,.72,-4,0,.36,0,-.46,0,-.14,.12,188), wind:pose(-.12,.6,16,-22,.46,0,-.62,0,-.3,-.16,-168),
  heavy:pose(.2,.6,40,-26,.7,0,-.62,0,.5,.22,38),
  hit:pose(-.08,.84,-34,-26,.4,.3,-.1,.02,-.16,.44,152,0),fall:pose(0,.72,-62,-34,.5,.56,.28,.3,-.28,.46,170,0),fall2:pose(0,.7,-76,-38,.54,.66,.26,.38,-.36,.42,178,0),
  coil:pose(0,.44,44,-30,.36,0,-.44,0,-.2,-.3,-160), leap:pose(0,.78,4,-10,.34,.5,-.3,.02,.0,.5,140),
  leap2:pose(0,.78,-14,-2,.36,.52,-.34,.1,-.08,.5,162),
  land:pose(0,.36,46,10,.44,0,-.52,0,.36,-.34,-8,0),  sheathe:pose(0,.4,34,22,.42,0,-.5,0,.08,-.34,192,0)};
// [time, x, height above ground, pose, easing]
const HERO=[[0,-1.25,0,'iai'],[1.8,-1.25,0,'iai2','s'],[2.02,-1.2,0,'iai2'],[2.07,-1,0,'dash','o'],[2.14,-.43,0,'lock','l'],[2.5,-.37,0,'lock2','s'],[2.6,-.64,0,'ready','o'],[2.72,-.62,0,'ready'],[2.8,-.6,0,'duck','o'],[2.92,-.58,0,'duck'],[2.99,-.42,0,'up','o'],[3.12,-.44,0,'up'],[3.22,-.56,0,'block','o'],[3.36,-.62,0,'block'],[3.48,-.62,0,'wind','o'],[3.63,-.64,0,'wind'],[3.71,-.12,0,'heavy','o'],[3.88,-.08,0,'heavy'],[3.97,-.05,0,'coil','o'],[4.04,-.05,0,'coil'],[4.24,0,.98,'leap','o'],[4.62,.04,1.14,'leap2','s'],[9,.04,1.14,'leap2']];
const RIVAL=[[0,1.25,0,'calm'],[1.75,1.25,0,'calm2','s'],[2.02,1.2,0,'calm2'],[2.07,1,0,'dashR','o'],[2.14,.43,0,'lock','l'],[2.5,.47,0,'lock','s'],[2.6,.62,0,'ready','o'],[2.7,.62,0,'high','o'],[2.76,.62,0,'high'],[2.84,.42,0,'down','o'],[2.94,.46,0,'down'],[2.99,.56,0,'block','o'],[3.1,.62,0,'block'],[3.16,.6,0,'sideW','o'],[3.24,.46,0,'side','o'],[3.4,.52,0,'side'],[3.54,.6,0,'block','o'],[3.66,.6,0,'block'],[3.72,.72,.1,'hit','o'],[4.02,1,.75,'fall','o'],[4.62,1.12,.95,'fall2','s'],[9,1.12,.95,'fall2']];
const LAND=[[0,0,1.2,'leap'],[.12,0,0,'land','i'],[.36,0,0,'land'],[.62,0,0,'sheathe','s'],[99,0,0,'sheathe']];
// slashes: time, whose, radius, from angle, to angle, flatten
const CUTS=[[2.78,1,1.12,150,-50,1],[2.94,0,1.14,-110,95,.9],[3.18,1,1.16,190,-20,.42],[3.65,0,1.3,-150,62,.72]];
const CLASH=[[2.14,0,1.12,1],[2.99,.06,1.24,.6],[3.23,-.1,1.2,.6],[3.7,.42,1.12,1.4]];
function at(track,t,sx=1){let i=1;while(i<track.length-1&&track[i][0]<t)i++;const a=track[i-1],b=track[i],k=EASE[b[4]||'l'](cl((t-a[0])/(b[0]-a[0]))),p=P[a[3]],q=P[b[3]],o={x:mix(a[1],b[1],k)*sx,y:mix(a[2],b[2],k)};for(const n in p)o[n]=mix(p[n],q[n],k);return o}

/* ---- drawing helpers ---- */
const add=(p,a,smooth)=>{let s=0;for(let i=0;i<a.length;i++){const q=a[(i+1)%a.length];s+=a[i][0]*q[1]-q[0]*a[i][1]}if(s<0)a=a.slice().reverse();const n=a.length;if(!smooth){a.forEach((v,i)=>i?p.lineTo(v[0],v[1]):p.moveTo(v[0],v[1]));p.closePath();return}
  const m=(i)=>{const u=a[i%n],v=a[(i+1)%n];return[(u[0]+v[0])/2,(u[1]+v[1])/2]};let s0=m(n-1);p.moveTo(...s0);for(let i=0;i<n;i++)p.quadraticCurveTo(a[i][0],a[i][1],...m(i));p.closePath()};
const bone=(p,a,b,wa,wb,bulge=0)=>{const d=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,m=[mix(a[0],b[0],.4),mix(a[1],b[1],.4)],wm=mix(wa,wb,.4)+bulge;add(p,[[a[0]+nx*wa,a[1]+ny*wa],[m[0]+nx*wm,m[1]+ny*wm],[b[0]+nx*wb,b[1]+ny*wb],[b[0]-nx*wb,b[1]-ny*wb],[m[0]-nx*wm,m[1]-ny*wm],[a[0]-nx*wa,a[1]-ny*wa]]);dot(p,a,wa);dot(p,b,wb)};
const dot=(p,a,r)=>{p.moveTo(a[0]+r,a[1]);p.arc(a[0],a[1],r,0,PI*2);p.closePath()};
const ribbon=(p,c,w)=>{const L=[],R=[];c.forEach((v,i)=>{const a=c[max(0,i-1)],b=c[min(c.length-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,q=w(i/(c.length-1));L.push([v[0]-(b[1]-a[1])/d*q,v[1]+(b[0]-a[0])/d*q]);R.unshift([v[0]+(b[1]-a[1])/d*q,v[1]-(b[0]-a[0])/d*q])});add(p,[...L,...R])};
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy)||1e-4;const m=min(d,(l1+l2)*.999);const k=(l1*l1-l2*l2+m*m)/(2*m),h=Math.sqrt(max(0,l1*l1-k*k))*s;dx/=d;dy/=d;return{j:[a[0]+dx*k-dy*h,a[1]+dy*k+dx*h],e:[a[0]+dx*m,a[1]+dy*m]}}

/* ---- a fighter: joints from a pose, cloth and hair that follow ---- */
class Fighter{
  constructor(hero){this.hero=hero;this.f=hero?1:-1;this.ch=(hero?[['scarf',11,.105],['scarf',10,.095],['tail',7,.1],['tail',7,.105],['tail',7,.1]]:[['hair',9,.085],['hair',8,.08],['sash',8,.075],['sash',7,.07],['sleeve',5,.07],['haori',5,.09],['haori',5,.09]]).map(([k,n,l])=>({k,n,l,p:null}))}
  set(o){const f=this.f,w=(x,y)=>[o.x+f*x,o.y+y],L=o.lean*D,J=this.J={o};this.s=o;
    J.hip=w(o.hx,o.hy);const u=[f*sin(L),cos(L)],n=[f*cos(L),-sin(L)];J.u=u;J.n=n;const up=(k,q=0)=>[J.hip[0]+u[0]*k+n[0]*q,J.hip[1]+u[1]*k+n[1]*q];J.up=up;J.ch=up(.47);
    const hl=L*.7+o.head*D,hu=[f*sin(hl),cos(hl)],hn=[f*cos(hl),-sin(hl)];J.neck=up(.53,.01);J.head=(x,y)=>[J.neck[0]+hu[0]*(y+.1)+hn[0]*x,J.neck[1]+hu[1]*(y+.1)+hn[1]*x];
    const la=ik(up(-.02,.05),w(o.ax,o.ay+.07),.45,.45,f),lb=ik(up(-.02,-.05),w(o.bx,o.by+.07),.45,.45,f);J.la=[up(-.02,.05),la.j,la.e];J.lb=[up(-.02,-.05),lb.j,lb.e];
    const s1=up(.44,.06),s2=up(.44,-.09),a1=ik(s1,[s1[0]+f*o.px,s1[1]+o.py],.29,.29,-f);J.a1=[s1,a1.j,a1.e];const sa=o.sw*D,sd=[f*cos(sa),sin(sa)];J.sd=sd;
    const off=up(.1,.2),grip=[a1.e[0]-sd[0]*.12,a1.e[1]-sd[1]*.12],t2=o.two>.5?grip:[mix(off[0]-f*.55*(this.hero?0:1)*.4,grip[0],o.two),mix(off[1],grip[1],o.two)],a2=ik(s2,t2,.29,.29,-f);J.a2=[s2,a2.j,a2.e];
    J.anc=this.hero?[up(.52,-.06),up(.5,-.05),up(.02,-.12),up(0,-.02),up(.0,.1)]:[J.head(-.1,.06),J.head(-.09,.02),up(.06,-.11),up(.05,-.1),a1.e,up(.12,-.13),up(.1,.1)]}
  cloth(dt,t,wind){this.ch.forEach((c,ci)=>{const a=this.J.anc[ci];if(!c.p){c.p=[];for(let i=0;i<c.n;i++)c.p.push([a[0]-(c.k==='tail'||c.k==='haori'||c.k==='sleeve'?.02:.09)*i,a[1]-c.l*i*.8,0,0])}
    const p=c.p;let dx=a[0]-p[0][0],dy=a[1]-p[0][1];if(hypot(dx,dy)>.75)for(const q of p){q[0]+=dx;q[1]+=dy}const heavy=c.k==='tail'||c.k==='haori'||c.k==='sleeve',g=heavy?-7:-2.4,wx=wind*(heavy?5:14);
    for(let i=1;i<c.n;i++){const q=p[i],fl=sin(t*(heavy?5:8)-i*.75+ci*1.4);const dr=.9;q[2]=q[2]*dr+(wx*(1+.35*fl))*dt*dt;q[3]=q[3]*dr+(g+fl*(heavy?2.2:6))*dt*dt;const m=hypot(q[2],q[3]);if(m>.13){q[2]*=.13/m;q[3]*=.13/m}q[4]=q[0];q[5]=q[1];q[0]+=q[2];q[1]+=q[3]}
    p[0][0]=a[0];p[0][1]=a[1];let pa=heavy?-PI/2:this.f>0?-PI*.94:-PI*.1;for(let i=1;i<c.n;i++){const A=p[i-1],B=p[i];let an=atan2(B[1]-A[1],B[0]-A[0]);let q=an-pa;q=atan2(sin(q),cos(q));const m=heavy?(i===1?1.15:.3):i===1?.8:.32;an=pa+cl(q*(heavy?1:.94),-m,m);B[0]=A[0]+cos(an)*c.l;B[1]=A[1]+sin(an)*c.l;pa=an}
    for(let i=1;i<c.n;i++){const q=p[i];if(q[1]<.03)q[1]=.03;q[2]=q[0]-q[4];q[3]=q[1]-q[5]}})}
  // body = one black shape, extra = the coloured parts
  shapes(){const J=this.J,h=this.hero,f=this.f,B=new Path2D(),C=new Path2D(),R=[new Path2D(),new Path2D()],F=new Path2D(),U=J.up,c=this.ch;
    const foot=(a,k)=>{const d=[a[0]-k[0],a[1]-k[1]],m=hypot(...d)||1,flat=a[1]<.12,dx=flat?f:(d[0]*0+ -d[1]*f*1)/m*1,dy=flat?0:(d[0]*f)/m;add(B,[[a[0]-dx*.075-dy*.045,a[1]-dy*.075-.07+(flat?0:.03)],[a[0]-dx*.06,a[1]+.05],[a[0]+dx*.05,a[1]+dy*.05+.045],[a[0]+dx*.2,a[1]+dy*.2-.04],[a[0]+dx*.21,a[1]+dy*.21-.07]])};
    if(h){for(const l of[J.lb,J.la]){bone(B,l[0],l[1],.098,.066,.012);bone(B,l[1],l[2],.066,.042,.018);foot(l[2],l[1])}
      add(B,[...c[2].p.map(q=>[q[0],q[1]]),...c[3].p.slice().reverse().map(q=>[q[0],q[1]])]);add(B,[...c[3].p.map(q=>[q[0]+f*.03,q[1]]),...c[4].p.slice(0,6).reverse().map(q=>[q[0],q[1]])]);
      add(B,[U(-.08,-.13),U(.1,-.095),U(.3,-.155),U(.45,-.17),U(.52,-.07),U(.52,.05),U(.44,.14),U(.3,.13),U(.1,.085),U(-.08,.12)],1);dot(B,J.a1[0],.07);dot(B,J.a2[0],.075)}
    else{for(const l of[J.lb,J.la]){const k=l[1],a=l[2],d=hypot(a[0]-k[0],a[1]-k[1])||1,nx=-(a[1]-k[1])/d,ny=(a[0]-k[0])/d,e=[mix(k[0],a[0],.84),mix(k[1],a[1],.84)];bone(B,l[0],k,.13,.13,.02);add(B,[[k[0]+nx*.125,k[1]+ny*.125],[e[0]+nx*.19,e[1]+ny*.19],[e[0]+nx*.05,e[1]+ny*.05-.02],[e[0]-nx*.19,e[1]-ny*.19],[k[0]-nx*.125,k[1]-ny*.125]]);bone(B,e,a,.04,.035);foot(a,k)}
      add(B,[...c[5].p.map(q=>[q[0],q[1]]),...c[6].p.slice().reverse().map(q=>[q[0],q[1]])]);
      add(B,[U(-.1,-.16),U(.1,-.12),U(.3,-.18),U(.46,-.2),U(.52,-.08),U(.52,.06),U(.45,.17),U(.3,.16),U(.1,.12),U(-.1,.15)],1);dot(B,J.a1[0],.09);dot(B,J.a2[0],.09)}
    const w=h?[.064,.046,.036]:[.085,.075,.032];for(const a of[J.a2,J.a1]){bone(B,a[0],a[1],w[0],w[1],.008);bone(B,a[1],a[2],w[1],w[2],.008);dot(B,a[2],.043)}
    if(!h){const a=J.a1,s=c[4].p,m=[mix(a[1][0],a[2][0],.1),mix(a[1][1],a[2][1],.1)];add(B,[m,[a[2][0],a[2][1]],...s.slice(1,5).map(q=>[q[0],q[1]]),[mix(m[0],s[4][0],.6),mix(m[1],s[4][1],.6)]])}
    const H=(a,s)=>add(B,a.map(v=>J.head(...v)),s);bone(B,U(.48),J.head(-.01,-.03),.055,.05);
    H([[.07,.1],[.098,.055],[.098,.03],[.122,.0],[.1,-.012],[.1,-.04],[.088,-.05],[.075,-.085],[.04,-.09],[-.03,-.05],[-.09,.0],[-.1,.07],[-.05,.13],[.02,.14]]);
    if(h){const v=cl(-this.vx*.02,-.05,.05)*f,sp=[[.1,.06,.02,.17,.135,.01],[.09,.09,.0,.17,.17,.1],[.07,.13,-.03,.16,.13,.23],[.03,.15,-.07,.14,.03,.28],[-.01,.16,-.1,.1,-.09,.27],[-.05,.14,-.11,.05,-.19,.2],[-.07,.1,-.1,.0,-.24,.11],[-.07,.05,-.08,-.04,-.23,.02],[-.05,.02,-.05,-.07,-.18,-.07]];
      sp.forEach((q,i)=>{const s=sin(this.t*6+i*1.3)*.008;add(B,[J.head(q[0],q[1]),J.head(mix(q[0],q[4],.55)+.012,mix(q[1],q[5],.55)+.022),J.head(q[4]+v*(1+i*.2)+s,q[5]+s),J.head(mix(q[2],q[4],.4),mix(q[3],q[5],.35)-.015),J.head(q[2],q[3])])})}
    else{H([[.36,.02],[.2,.1],[.06,.2],[.0,.225],[-.06,.2],[-.2,.1],[-.36,.02],[-.2,.055],[0,.065],[.2,.055]]);ribbon(B,c[0].p,u=>.045*pow(1-u,.6)*(1+u)+.002);ribbon(B,c[1].p,u=>.04*pow(1-u,.6)*(1+u)+.002)}
    if(h){ribbon(R[1],c[0].p,u=>.045+.045*sin(u*PI*.8));ribbon(R[0],c[1].p,u=>.04+.04*sin(u*PI*.8));add(C,[U(.47,-.12),U(.56,-.1),U(.6,.0),U(.56,.1),U(.47,.11),U(.45,0)],1)}
    else{add(C,[U(.03,-.125),U(.03,.125),U(.09,.12),U(.09,-.12)]);ribbon(R[1],c[2].p,u=>.026+.018*u);ribbon(R[0],c[3].p,u=>.022+.016*u);add(C,[J.head(.33,.028),J.head(.2,.062),J.head(0,.072),J.head(-.2,.062),J.head(-.33,.028),J.head(-.2,.05),J.head(0,.056),J.head(.2,.05)])}
    // folds, lapel and a jaw line: just enough light inside the black
    if(h){F.moveTo(...U(.45,.06));F.lineTo(...U(.24,.05));F.lineTo(...U(.0,.02));const q=c[3].p;for(let i=1;i<6;i++)F.lineTo(q[i][0]+f*.015,q[i][1]);F.moveTo(...U(.08,-.09));F.lineTo(...U(.08,.08));F.moveTo(...J.head(.098,.03));F.lineTo(...J.head(.12,0));F.lineTo(...J.head(.1,-.012));F.lineTo(...J.head(.076,-.084));F.lineTo(...J.head(.03,-.088))}
    else{F.moveTo(...U(.5,.05));F.lineTo(...U(.3,.0));F.lineTo(...U(.1,.03));for(const l of[J.la,J.lb]){F.moveTo(mix(l[0][0],l[1][0],.3),mix(l[0][1],l[1][1],.3));F.lineTo(...l[1]);F.lineTo(mix(l[1][0],l[2][0],.8),mix(l[1][1],l[2][1],.8))}}
    return{B,C,F,R}}
  blade(g,flat,on=1){const J=this.J,e=J.a1[2],d=J.sd,n=[-d[1]*this.f,d[0]*this.f],q=(a,b)=>[e[0]+d[0]*a+n[0]*b,e[1]+d[1]*a+n[1]*b],sheath=this.hero&&this.s.sw>190;
    const h=new Path2D();add(h,[q(-.2,.016),q(.05,.016),q(.05,-.016),q(-.2,-.016)]);if(!sheath)add(h,[q(.045,.045),q(.065,.045),q(.065,-.045),q(.045,-.045)]);g.fillStyle=flat||'#071014';g.fill(h);
    if(this.hero){const s=J.up(.04,.05),L=sheath?d:[-this.f*cos(18*D),-sin(18*D)*1],b=sheath?e:s,m=[-L[1],L[0]],z=(a,c)=>[b[0]+L[0]*a+m[0]*c,b[1]+L[1]*a+m[1]*c],v=new Path2D();add(v,[z(0,.022),z(.5,.016+.03),z(.92,.012+.09),z(.92,-.012+.09),z(.5,-.02+.03),z(0,-.022)]);g.fillStyle=flat||'#071317';g.fill(v);if(!flat){g.strokeStyle=ICE+'88';g.lineWidth=.007;g.stroke(v)}if(sheath)return}
    const b=new Path2D(),bow=.05;b.moveTo(...q(.06,.017));b.quadraticCurveTo(...q(.55,.017+bow),...q(1.03,0));b.quadraticCurveTo(...q(.55,-.02+bow),...q(.06,-.017));b.closePath();g.fillStyle=flat||'#f4fffc';g.fill(b);if(!flat){g.strokeStyle=(this.hero?ICE:RED)+'55';g.lineWidth=.035;g.stroke(b)}}
  draw(g,mode,rimK=1){const{B,C,F,R}=this.shapes(),col=this.hero?ICE:RED;g.lineJoin='round';
    if(mode==='flat'){this.blade(g,INK);g.fillStyle=INK;g.fill(B);g.fill(C);for(const q of R)g.fill(q);return}
    g.fillStyle=this.hero?'#2c8f86':'#92271d';g.fill(R[0]);g.fillStyle=col;g.fill(R[1]);
    this.blade(g);g.strokeStyle=col;g.globalAlpha=.85*rimK;g.lineWidth=.022;g.stroke(B);g.globalAlpha=1;g.fillStyle='#030a0e';g.fill(B);
    g.save();g.clip(B);g.strokeStyle=col;g.globalAlpha=.34*rimK;g.lineWidth=.011;g.stroke(F);g.restore();
    g.fillStyle=col;g.fill(C);g.save();g.clip(C);g.strokeStyle=INK;g.globalAlpha=.35;g.lineWidth=.03;g.translate(-.012,-.018);g.stroke(C);g.restore();
    const e=this.J.head(.082,this.hero?.03:.026),e2=this.J.head(.035,this.hero?.036:.03);g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=.014;g.beginPath();g.moveTo(...e);g.lineTo(...e2);g.stroke();g.lineCap='butt'}
}

/* ---- RISHI, written as sword cuts. Every stroke: letter offset, then a curve ---- */
const L4=(a,b,c,d,e,f)=>[a,b,mix(a,e,.33)+(c-(a+e)/2)*.9,mix(b,f,.33)+(d-(b+f)/2)*.9,mix(a,e,.67)+(c-(a+e)/2)*.9,mix(b,f,.67)+(d-(b+f)/2)*.9,e,f];
const STROKES=[[0,L4(.15,-.14,.11,.5,.02,1.16),.2],[0,[-.16,.1,.86,-.22,.98,.5,.12,.56],.18],[0,L4(.2,.5,.52,.72,.92,1.2),.2],
 [1.04,L4(.13,-.12,.1,.5,.0,1.12),.2],
 [1.36,[.76,.12,.12,-.2,-.16,.38,.36,.5],.19],[1.36,[.24,.44,.98,.58,.66,1.16,-.1,.93],.2],
 [2.37,L4(.13,-.1,.1,.5,.0,1.14),.2],[2.37,L4(.75,-.16,.72,.5,.6,1.1),.2],[2.37,L4(-.14,.6,.4,.5,.98,.4),.14],
 [3.4,L4(.15,-.2,.12,.5,-.04,1.34),.22]];
const bez=(c,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,d=3*u*t*t,e=t*t*t;return[a*c[0]+b*c[2]+d*c[4]+e*c[6],a*c[1]+b*c[3]+d*c[5]+e*c[7]]};
const skew=(o,v)=>[o+v[0]+(1-v[1])*.2,v[1]];
function stroke(s,k,seed){const[o,c,w]=s,N=34,A=[],B=[],n=max(2,Math.ceil(N*k));for(let i=0;i<=n;i++){const u=min(k,i/N),v=skew(o,bez(c,u)),q=skew(o,bez(c,min(1,u+.01))),r=skew(o,bez(c,max(0,u-.01))),dx=q[0]-r[0],dy=q[1]-r[1],d=hypot(dx,dy)||1,e=k<1?cl((k-u)/.12):1,W=w*pow(u,.42)*pow(max(0,1-u),.5)*.86*e,j=1+(rnd(seed*50+i)-.5)*.1;A.push([v[0]-dy/d*W*j,v[1]+dx/d*W*j]);B.unshift([v[0]+dy/d*W*.72,v[1]-dx/d*W*.72])}return[...A,...B]}
const wordBox={x:-.12,y:-.3,w:4.05,h:1.72};
function word(g,t,col,edge){STROKES.forEach((s,i)=>{const k=cl((t-i*.086)/.1);if(k<=0)return;const p=new Path2D();add(p,stroke(s,EASE.o(k),i));if(edge){g.strokeStyle=edge;for(const[w,a]of[[.16,.07],[.08,.13],[.03,.5]]){g.globalAlpha=a;g.lineWidth=w;g.stroke(p)}g.globalAlpha=1}g.fillStyle=col;g.fill(p);
    // dry bristle marks thrown past the end of each cut
    const e=skew(s[0],bez(s[1],1)),q=skew(s[0],bez(s[1],.9)),d=hypot(e[0]-q[0],e[1]-q[1]),dx=(e[0]-q[0])/d,dy=(e[1]-q[1])/d,b=new Path2D();for(let j=0;j<5;j++){const o=(rnd(i*9+j)-.5)*s[2]*1.1,l=(.1+.3*rnd(i*7+j+3))*EASE.o(k),a=-.12-.1*rnd(i+j);add(b,[[e[0]+dx*a-dy*o,e[1]+dy*a+dx*o],[e[0]+dx*(a+l*.4)-dy*(o+.007),e[1]+dy*(a+l*.4)+dx*(o+.007)],[e[0]+dx*(a+l)-dy*o,e[1]+dy*(a+l)+dx*o],[e[0]+dx*(a+l*.4)-dy*(o-.007),e[1]+dy*(a+l*.4)+dx*(o-.007)]])}g.fill(b)})}

/* ---- the film ---- */
export class Fight{
  constructor(ctx){this.g=ctx;this.t=0;this.clock=0;this.go=false;this.a=new Fighter(true);this.b=new Fighter(false);this.l=new Fighter(true);this.acc=0;this.sparks=[];this.fired=new Set();this.size(ctx.canvas.width,ctx.canvas.height);this.move(0,1/60)}
  size(w,h){this.W=w;this.H=h;this.port=w/h<1;this.k=cl(w/h/1.5,.6,1)}
  move(t,dt){this.clock+=dt;const slow=t>4.24&&t<T.black?.3:1,spread=t<2.05?this.k:mix(this.k,1,ss(2.05,2.14,t)),d=dt*slow;for(const[f,tr]of[[this.a,HERO],[this.b,RIVAL]]){const o=at(tr,t,spread);f.vx=f.s?(o.x-f.s.x)/dt:0;f.t=this.clock;f.set(o);f.cloth(d,this.clock,-f.f)}
    if(t>T.flip-.1){const l=this.l,o=at(LAND,t-T.flip);l.vx=0;l.t=this.clock;l.set(o);l.cloth(dt,this.clock,-1)}
    for(const[i,c]of CLASH.entries())if(t>=c[0]&&!this.fired.has(i)){this.fired.add(i);for(let j=0;j<46*c[3];j++){const a=rnd(j+i*77)*PI*2,s=(1+5*rnd(j*3+i))*c[3];this.sparks.push([c[1],c[2],cos(a)*s,sin(a)*s+1.4,.25+.5*rnd(j*5),0,j%3])}}
    if(t>2.2&&t<2.5&&this.sparks.length<160)for(let j=0;j<2;j++){const a=PI*(.2+.6*Math.random()),s=1+3*Math.random();this.sparks.push([0,1.12,cos(a)*s,sin(a)*s,.2+.3*Math.random(),0,j])}
    this.sparks=this.sparks.filter(p=>{p[5]+=d;p[3]-=7*d;p[0]+=p[2]*d;p[1]+=p[3]*d;if(p[1]<0){p[1]=0;p[3]*=-.4}return p[5]<p[4]})}
  // advance by real seconds. Waits on the finished name until the site behind it is ready.
  step(dt){this.acc+=min(dt,.1);while(this.acc>=1/60){this.acc-=1/60;const n=this.t+1/60;this.t=!this.go&&n>T.hold?T.hold:n;this.move(this.t,1/60)}return this.t}
  skip(){if(this.t<T.flip+.62){this.t=T.flip+.3;this.move(this.t,1/60)}}
  cam(t){const p=this.port,sh=(t0,a,d)=>t>t0&&t<t0+d?a*pow(1-(t-t0)/d,2):0,s=sh(2.14,.07,.3)+sh(2.99,.035,.2)+sh(3.23,.035,.2)+sh(3.7,.11,.35)+(t>2.2&&t<2.5?.008:0),j=Math.floor(t*30);let c;
    if(t<2.03){const k=ss(0,2,t);c=[0,mix(1.12,1,k),mix(4.7,3.9,k)*mix(1,this.k,1),mix(2.75,2.3,k),mix(0,-.015,k)]}
    else if(t<2.62){const k=ss(2.03,2.14,t);c=[0,.96,mix(p?2.4:3.9,2.1,k),mix(2.3,1.66,k),mix(-.015,.07,k)]}
    else if(t<3.44){const k=ss(2.62,3.44,t);c=[.0,.92,2.7,1.9,mix(.03,-.05,k)]}
    else if(t<3.98){const k=EASE.o(cl((t-3.7)/.3));c=[mix(-.05,.25,k),mix(.86,1.0,k),mix(p?2.3:2.5,3,k),mix(1.75,2.2,k),mix(-.07,.04,k)]}
    else{const k=EASE.o(cl((t-3.98)/.35)),z=ss(4.2,4.62,t);c=[mix(.2,p?.5:.36,k),mix(1,2.12,k),mix(3,p?3.5:3,k)-z*.2,mix(2.2,2.95,k)-z*.2,mix(.04,-.09,k)]}
    if(t<3.98){c[1]-=.1;c[2]*=1.05;c[3]*=1.07}c[0]+=(rnd(j)-.5)*s*2;c[1]+=(rnd(j+9)-.5)*s*2;return c}
  world(g,c){const s=min(this.W/c[2],this.H/c[3]);g.translate(this.W/2,this.H*.52);g.rotate(c[4]);g.scale(s,-s);g.translate(-c[0],-c[1]);return s}
  stage(t){const g=this.g,{W,H}=this,c=this.cam(t);
    const hit=CLASH.find(q=>q[3]>=1&&t>=q[0]&&t<q[0]+.1);g.save();
    if(hit){g.fillStyle=PALE;g.fillRect(0,0,W,H);this.world(g,c);this.burst(g,hit[1],hit[2],INK,7+Math.floor(t*24),.42,54);this.b.draw(g,'flat');this.a.draw(g,'flat');g.restore();return}
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#01040a');bg.addColorStop(.6,'#052028');bg.addColorStop(1,'#02080c');g.fillStyle=bg;g.fillRect(0,0,W,H);
    const s=this.world(g,c),px=c[0]*.55,sy=1.62+c[1]*.12+(t>3.98?.25*EASE.o(cl((t-3.98)/.35)):0),R=t>3.98?1.28:1.2;
    let r=g.createRadialGradient(px,sy,R*.6,px,sy,R*3);r.addColorStop(0,'#5fe0cc66');r.addColorStop(.35,'#1f7f7c40');r.addColorStop(1,'#02060a00');g.fillStyle=r;g.fillRect(px-6,sy-6,12,12);
    r=g.createLinearGradient(0,sy+R,0,sy-R);r.addColorStop(0,'#eafffa');r.addColorStop(.5,'#8ff0de');r.addColorStop(1,'#1d6f70');g.fillStyle=r;g.beginPath();g.arc(px,sy,R,0,7);g.fill();
    g.fillStyle='#02222a';for(let i=0;i<5;i++){const y=sy-R*.28-i*R*.15;g.globalAlpha=.16+.09*i;g.fillRect(px-R*1.05,y,R*2.1,.018+.014*i)}g.globalAlpha=1;
    g.strokeStyle=ICE;for(let i=0;i<3;i++){g.globalAlpha=.26-.06*i;g.lineWidth=.008+.01*(i===1);const q=R*(1.14+i*.13),a=t*(.12+.07*i)*(i%2?-1:1)+i*2;for(let j=0;j<3;j++){g.beginPath();g.arc(px,sy,q,a+j*2.1,a+j*2.1+1.1+.4*rnd(i*3+j));g.stroke()}}g.globalAlpha=1;
    // far city, then the near roofs
    for(const[d,col,hh,seed]of[[.4,'#0a343a',.62,3],[.2,'#051c22',.36,40]]){g.fillStyle=col;const o=c[0]*d,p=new Path2D();for(let i=-15;i<15;i++){const w=.34,h=hh*(.35+.8*rnd(seed+i)),x=i*w*.95+o;p.rect(x,-.02,w,h);if(rnd(seed+i*3)>.6)p.rect(x+w*.4,h,.014,.22)}g.fill(p)}
    const mist=g.createLinearGradient(0,.55,0,0);mist.addColorStop(0,'#2fa79c00');mist.addColorStop(1,'#48c9b955');g.fillStyle=mist;g.fillRect(-8,0,16,.55);
    const fl=g.createLinearGradient(0,0,0,-1);fl.addColorStop(0,'#0b3c40');fl.addColorStop(.25,'#04161b');fl.addColorStop(1,'#010407');g.fillStyle=fl;g.fillRect(-8,-3,16,3);
    // wet ground: the sun breaking up in it, then the fighters upside down
    g.fillStyle='#8ff0de';for(let i=0;i<26;i++){const y=-.03-pow(i/26,1.6)*.95,w=(.95-.55*i/26)*(.4+.6*rnd(i+Math.floor(t*8)*.0));g.globalAlpha=.3*(1-i/26);g.fillRect(px-w+sin(t*2+i)*.05,y,w*2,.012)}g.globalAlpha=1;
    g.save();g.beginPath();g.rect(-8,-3,16,3);g.clip();g.scale(1,-.8);g.globalAlpha=.42;for(const f of[this.b,this.a]){const q=f.shapes();g.fillStyle='#010507';g.fill(q.B);g.fillStyle=f.hero?'#2f8f83':'#8f3028';g.fill(q.C);g.fill(q.R[0]);g.fill(q.R[1])}g.restore();g.globalAlpha=1;
    // dash streaks
    for(const f of[this.b,this.a])if(abs(f.vx)>5||(f.s.y>.1&&t<4.2&&f.hero)){const v=abs(f.vx)>5?[-Math.sign(f.vx),0]:[0,-1];g.fillStyle=f.hero?ICE:RED;const q=new Path2D();for(let i=0;i<13;i++){const o=.12+1.35*rnd(i),l=.5+1.3*rnd(i+5),x=v[0]?f.s.x:f.s.x+(o-.75)*.5,y=v[0]?o:f.s.y+.3+rnd(i)*.5,h=.004+.013*rnd(i+2);add(q,v[0]?[[x,y+h],[x+v[0]*l,y],[x,y-h]]:[[x-h,y],[x,y-l],[x+h,y]])}g.globalAlpha=.75;g.fill(q);g.globalAlpha=1}
    this.b.draw(g);this.a.draw(g);
    for(const q of CUTS)this.arc(g,t,q);
    for(const q of CLASH){const k=(t-q[0]-.1)/.34;if(k>0&&k<1){g.strokeStyle=PALE;g.globalAlpha=1-k;g.lineWidth=.05*(1-k);g.beginPath();g.ellipse(q[1],q[2],.15+1.5*EASE.o(k)*q[3],(.15+1.5*EASE.o(k)*q[3])*.32,.5,0,7);g.stroke();g.globalAlpha=1}
      const z=(t-q[0])/.16;if(z>0&&z<1)this.star(g,q[1],q[2],.55*q[3]*(1-z))}
    if(t>2.2&&t<2.5)this.star(g,.0,1.13,.2+.16*rnd(Math.floor(t*30)));
    for(const p of this.sparks){const k=1-p[5]/p[4];g.strokeStyle=p[6]===2?RED:p[6]?ICE:'#fff';g.globalAlpha=k;g.lineWidth=.014*k+.003;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]-p[2]*.03,p[1]-p[3]*.03);g.stroke()}g.globalAlpha=1;
    for(let i=0;i<34;i++){const u=(rnd(i)+t*(.05+.09*rnd(i+3)))%1,x=c[0]+3-u*6,y=.1+2.6*rnd(i+8)+.12*sin(t*2+i),z=.008+.013*rnd(i+4);g.fillStyle=i%4?ICE:RED;g.globalAlpha=.7*sin(u*PI);g.beginPath();g.ellipse(x,y,z*2,z,t*2+i,0,7);g.fill()}g.globalAlpha=1;
    if(t>4.36&&t<T.black){const f=this.a,e=f.J.a1[2],d=f.J.sd,k=(t-4.36)/.26;this.star(g,e[0]+d[0]*mix(.2,1,k),e[1]+d[1]*mix(.2,1,k),.62*sin(cl(k)*PI*.9+.1))}
    g.restore();const v=g.createRadialGradient(W/2,H/2,min(W,H)*.35,W/2,H/2,max(W,H)*.72);v.addColorStop(0,'#01030600');v.addColorStop(1,'#010306d0');g.fillStyle=v;g.fillRect(0,0,W,H);
    if(t>3.72&&t<3.98||t>4.45&&t<T.black){g.save();this.world(g,c);const f=t<4?[.4,1.1]:[this.a.s.x,this.a.s.y+1];this.burst(g,...f,t<4?PALE:'#010507',Math.floor(t*24),t<4?1.25:1.15,40,.8);g.restore()}
    // letterbox closes in for the last move
    const b=H*.075*(ss(0,.5,t));g.fillStyle='#000';g.fillRect(0,0,W,b);g.fillRect(0,H-b,W,b)}
  star(g,x,y,r){if(r<=0)return;g.fillStyle='#fff';const p=new Path2D();for(const[a,l,w]of[[.5,1,.045],[.5+PI/2,.55,.04],[1.28,.4,.03],[1.28+PI/2,.4,.03]]){const c=cos(a),s=sin(a);add(p,[[x+c*r*l,y+s*r*l],[x-s*r*w,y+c*r*w],[x-c*r*l,y-s*r*l],[x+s*r*w,y-c*r*w]])}g.fill(p);const q=g.createRadialGradient(x,y,0,x,y,r*.8);q.addColorStop(0,'#c9fff3cc');q.addColorStop(1,'#7ff5dc00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
  burst(g,x,y,col,seed,r0,n,a=1){const p=new Path2D();for(let i=0;i<n;i++){const an=(i+rnd(i+seed*13))/n*PI*2,w=.012+.035*rnd(i*3+seed),q=r0*(.75+.7*rnd(i*7+seed));add(p,[[x+cos(an)*q,y+sin(an)*q],[x+cos(an-w)*7,y+sin(an-w)*7],[x+cos(an+w)*7,y+sin(an+w)*7]])}g.globalAlpha=a;g.fillStyle=col;g.fill(p);g.globalAlpha=1}
  arc(g,t,[t0,who,r,a0,a1,fl]){const k=(t-t0)/.24;if(k<=0||k>=1)return;const f=who?this.b:this.a,[x,y]=f.J.a1[0],hd=EASE.o(cl(k/.4)),tl=EASE.s(cl((k-.2)/.8)),A=[],B=[],C=[];for(let i=0;i<=26;i++){const u=i/26,a=mix(a0,a1,mix(tl,hd,u))*D,w=.34*pow(u,1.5)*(1-pow(u,14))*(1-tl*.7);const q=(z)=>[x+f.f*cos(a)*z,y+sin(a)*z*fl];A.push(q(r));B.unshift(q(r-w));C.unshift(q(r-w*1.7))}const p=new Path2D(),h=new Path2D();add(p,[...A,...B]);add(h,[...A,...C]);g.fillStyle=who?RED:ICE;g.globalAlpha=.55;g.fill(h);g.globalAlpha=1;g.fillStyle='#fff';g.fill(p)}

  /* close-ups */
  eyes(t){if(t<T.eyes||t>2.03)return;const g=this.g,{W,H}=this,h=H*(this.port?.24:.31),sl=h*.16;[[0,T.eyes,H*(this.port?.25:.165)],[1,T.eyes+.24,H*(this.port?.52:.53)]].forEach(([w,t0,y])=>{const k=(t-t0)/.16;if(k<=0)return;const o=(1-EASE.o(cl(k)))*(w?W:-W)*1.1,out=EASE.i(cl((t-1.9)/.12)),hh=h*(1-out),dr=(t-t0)*W*.02*(w?-1:1);g.save();g.translate(o,y+h*out/2);const p=new Path2D();p.moveTo(-9,sl);p.lineTo(W+9,0);p.lineTo(W+9,hh);p.lineTo(-9,hh+sl);p.closePath();g.save();g.clip(p);g.fillStyle=w?'#1c0504':'#062a2e';g.fillRect(0,0,W,h+sl);
      const q=new Path2D();for(let i=0;i<26;i++){const yy=rnd(i+w*50)*(h+sl),x=((rnd(i*3+w)*W*2+(w?1:-1)*t*W*2.4)%(W*2)+W*2)%(W*2)-W*.5,l=W*(.2+.5*rnd(i+4)),z=h*(.004+.02*rnd(i+7));add(q,[[x,yy],[x+l/2,yy-z],[x+l,yy],[x+l/2,yy+z]])}g.fillStyle=w?'#a32a20':'#2f9f97';g.globalAlpha=.55;g.fill(q);g.globalAlpha=1;
      const s=min(h*1.15,W/(this.port?1.75:2.2))*(1+.05*(t-t0));g.translate(W*(w?(this.port?.5:.6):(this.port?.5:.4))+dr,h*.5+sl*.5);g.scale(s,s);w?this.faceB(g,t):this.faceA(g,t);g.restore();g.strokeStyle=w?RED:ICE;g.lineWidth=max(2,H*.005);g.stroke(p);g.restore()})}
  eye(g,x,y,w,h,s,iris,skin){const X=v=>x+v*w*s,Y=v=>y+v*h,o=[X(-1),Y(-.32)],n=[X(.95),Y(.5)];const ball=new Path2D();ball.moveTo(...o);ball.bezierCurveTo(X(-.55),Y(-1.05),X(.35),Y(-.72),...n);ball.bezierCurveTo(X(.4),Y(.95),X(-.6),Y(.85),...o);g.fillStyle='#f6fffd';g.fill(ball);g.save();g.clip(ball);
    const ix=X(.12),iy=Y(-.02),r=h*.86;let q=g.createLinearGradient(0,iy-r,0,iy+r);q.addColorStop(0,iris[0]);q.addColorStop(1,iris[1]);g.fillStyle=INK;g.beginPath();g.ellipse(ix,iy,r*.9,r*1.06,0,0,7);g.fill();g.fillStyle=q;g.beginPath();g.ellipse(ix,iy,r*.78,r*.94,0,0,7);g.fill();g.strokeStyle=iris[2];g.lineWidth=h*.05;g.beginPath();g.ellipse(ix,iy,r*.52,r*.64,0,0,7);g.stroke();g.fillStyle=INK;g.beginPath();g.ellipse(ix,iy,r*.2,r*.46,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(ix-r*.32,iy-r*.3,r*.2,r*.26,.4,0,7);g.fill();g.beginPath();g.ellipse(ix+r*.3,iy+r*.42,r*.09,r*.1,0,0,7);g.fill();
    g.fillStyle='#02101466';g.beginPath();g.moveTo(X(-1.1),Y(-1.4));g.lineTo(X(1.1),Y(-1.4));g.lineTo(X(1.1),Y(.62));g.bezierCurveTo(X(.35),Y(-.4),X(-.5),Y(-.66),X(-1.1),Y(.0));g.fill();g.restore();
    g.fillStyle=INK;g.beginPath();g.moveTo(X(-1.34),Y(-.62));g.bezierCurveTo(X(-.7),Y(-1.5),X(.4),Y(-1.02),X(1.06),Y(.66));g.bezierCurveTo(X(.5),Y(-.42),X(-.45),Y(-.86),X(-.98),Y(-.1));g.lineTo(X(-1.2),Y(-.02));g.lineTo(X(-1.12),Y(-.3));g.closePath();g.fill();
    g.strokeStyle=INK;g.lineWidth=h*.08;g.beginPath();g.moveTo(X(-.72),Y(.62));g.bezierCurveTo(X(-.3),Y(.95),X(.2),Y(.92),X(.6),Y(.72));g.stroke();g.lineWidth=h*.05;g.beginPath();g.moveTo(X(-.9),Y(-1.3));g.quadraticCurveTo(X(0),Y(-1.62),X(.75),Y(-.55));g.stroke()}
  brow(g,x,y,w,h,s){g.fillStyle=INK;g.beginPath();g.moveTo(x-w*1.3*s,y-h*.7);g.quadraticCurveTo(x-w*.1*s,y-h*1.05,x+w*1.1*s,y+h*.75);g.lineTo(x+w*1.02*s,y+h*1.25);g.quadraticCurveTo(x-w*.1*s,y-h*.1,x-w*1.3*s,y-h*.7);g.fill()}
  poly(g,c,a){const p=new Path2D();add(p,a);g.fillStyle=c;g.fill(p)}
  faceA(g){const p=(c,a)=>this.poly(g,c,a);p('#c4f4ea',[[-.66,-.7],[.62,-.7],[.6,.1],[.44,.62],[.1,1],[-.2,1],[-.56,.55]]);p('#63aaa6',[[-.66,-.7],[-.4,-.7],[-.47,0],[-.36,.4],[-.12,1],[-.3,1],[-.62,.5]]);p('#63aaa6',[[.02,-.02],[.09,.2],[.02,.27],[-.05,.25],[.03,.18]]);
    p('#63aaa6',[[-.6,-.42],[-.42,-.12],[-.3,-.34],[-.14,-.1],[-.04,-.36],[.1,-.12],[.22,-.38],[.36,-.12],[.56,-.4],[.56,-.7],[-.6,-.7]]);
    this.eye(g,-.29,.04,.2,.115,1,['#0e6f6b','#8dffe8','#d6fff6']);this.eye(g,.33,.04,.17,.112,-1,['#0e6f6b','#8dffe8','#d6fff6']);this.brow(g,-.28,-.13,.2,.06,1);this.brow(g,.33,-.13,.17,.06,-1);
    p(INK,[[-1.1,-.8],[1.05,-.8],[1.0,-.1],[.78,.34],[.76,.02],[.66,.5],[.62,-.08],[.56,-.36],[.46,-.02],[.38,-.4],[.24,-.2],[.16,-.44],[.07,.1],[-.02,-.38],[-.2,-.14],[-.24,-.42],[-.46,-.02],[-.48,-.36],[-.6,-.06],[-.63,.52],[-.76,.06],[-.82,.4],[-1,-.1]]);
    p('#2f9f97',[[-.7,-.5],[-.3,-.52],[.0,-.5],[.0,-.47],[-.3,-.46],[-.68,-.42]]);p('#2f9f97',[[.2,-.5],[.7,-.46],[.66,-.4],[.2,-.46]]);p(ICE,[[-1,.62],[-.4,.52],[.2,.6],[.9,.5],[1.1,1],[-1.1,1]]);p('#2f9f97',[[-.7,.7],[.1,.72],[.8,.62],[.3,.8],[-.5,.79]])}
  faceB(g,t){const p=(c,a)=>this.poly(g,c,a);p('#c9443a',[[-.62,-.7],[.64,-.7],[.6,.12],[.4,.7],[.1,1],[-.16,1],[-.46,.66],[-.6,.1]]);p('#5e130e',[[-.62,-.7],[.64,-.7],[.62,.02],[.3,.17],[.0,.1],[-.3,.17],[-.62,.04]]);p('#5e130e',[[.64,-.1],[.6,.14],[.4,.7],[.1,1],[.3,.5],[.44,.1]]);p('#7d1c15',[[-.02,.0],[-.09,.24],[-.02,.3],[.05,.27],[-.03,.2]]);
    const gl=g.createRadialGradient(-.3,.05,0,-.3,.05,.5);gl.addColorStop(0,'#ff5a4888');gl.addColorStop(1,'#ff5a4800');g.fillStyle=gl;g.fillRect(-.9,-.5,1.2,1.1);
    this.eye(g,-.3,.05,.2,.1,1,['#8f0d05','#ffb14a','#ffe2b8']);this.eye(g,.32,.05,.18,.098,-1,['#8f0d05','#ffb14a','#ffe2b8']);this.brow(g,-.3,-.09,.2,.05,1);this.brow(g,.32,-.09,.18,.05,-1);
    p('#ffb9a8',[[-.42,-.2],[-.385,-.2],[-.2,.42],[-.225,.43]]);
    p(INK,[[.7,-.7],[.72,.2],[.62,.85],[.56,.3],[.5,-.2],[.42,.36],[.34,-.3]]);p(INK,[[-.72,-.7],[-.76,.2],[-.68,.9],[-.6,.2],[-.56,-.4]]);
    p('#0a0202',[[-2.4,.02],[-1.6,-.1],[-.8,-.19],[0,-.22],[.8,-.19],[1.6,-.1],[2.4,.02],[1.5,-.9],[-1.5,-.9]]);g.strokeStyle=RED;g.lineWidth=.012;g.beginPath();g.moveTo(-2.4,.02);g.quadraticCurveTo(-1.5,-.21,0,-.215);g.quadraticCurveTo(1.5,-.21,2.4,.02);g.stroke();g.lineWidth=.006;g.globalAlpha=.5;for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(i*.15,-.215+abs(i)*.007);g.lineTo(i*.1,-.8);g.stroke()}g.globalAlpha=1}

  /* the name */
  name(t){const g=this.g,{W,H}=this,p=this.port,s=min(W*(p?.9:.74)/wordBox.w,H*(p?.3:.54)/wordBox.h),wx=W/2-(wordBox.x+wordBox.w/2)*s,wy=H*(p?.38:.36)-(wordBox.y+wordBox.h/2)*s,dark=t>=T.flip;
    if(!dark){g.fillStyle=PALE;g.fillRect(0,0,W,H);const k=t-T.black;g.save();g.translate(W/2,H/2);g.scale(H/2.4,H/2.4);if(k<.09)this.burst(g,0,0,INK,3,.25,60);g.restore();
      // his silhouette flickers past with every cut
      const i=Math.floor((t-T.write)/.086),u=(t-T.write)/.086-i;if(i>=0&&i<STROKES.length){const e=skew(STROKES[i][0],bez(STROKES[i][1],EASE.o(cl(u))));g.save();g.globalAlpha=.9;const a=atan2(bez(STROKES[i][1],1)[1]-STROKES[i][1][1],bez(STROKES[i][1],1)[0]-STROKES[i][1][0]);g.translate(wx+e[0]*s,wy+e[1]*s);g.rotate(a);g.fillStyle=INK;const q=new Path2D();for(let j=0;j<6;j++){const o=(rnd(i*5+j)-.5)*s*.5,l=W*(.15+.4*rnd(i+j*3));add(q,[[W*.12*rnd(j),o],[-l*.4,o-s*.008],[-l,o],[-l*.4,o+s*.008]])}g.fill(q);g.restore()}
      g.save();g.translate(wx+(rnd(i)-.5)*s*.04,wy+(rnd(i+3)-.5)*s*.04);g.scale(s,s);word(g,t-T.write,INK);g.restore();return}
    g.fillStyle='#010408';g.fillRect(-W,-H,W*3,H*3);const pop=1+.09*pow(1-cl((t-T.flip)/.25),3)+.012*ss(T.flip,T.hold,t),fl=pow(1-cl((t-T.flip)/.35),2),cy=H*(p?.4:.42);
    let r=g.createRadialGradient(W/2,cy,0,W/2,cy,max(W*.55,H*.6));r.addColorStop(0,'#15605e');r.addColorStop(.5,'#062329');r.addColorStop(1,'#01040800');g.fillStyle=r;g.fillRect(-W,-H,W*3,H*3);
    g.save();g.translate(W/2,cy);g.scale(pop,pop);g.translate(wx-W/2,wy-cy);g.scale(s,s);g.save();g.translate(.035,.045);word(g,9,RED);g.restore();word(g,9,'#f3fffc',ICE);
    // light runs along the word when the sword goes home
    const m=(t-T.flip-.5)/.3;if(m>0&&m<1){g.save();g.globalCompositeOperation='lighter';const x=mix(-.5,4.4,m),q=g.createLinearGradient(x-.5,0,x+.5,.3);q.addColorStop(0,'#7ff5dc00');q.addColorStop(.5,'#7ff5dc');q.addColorStop(1,'#7ff5dc00');word(g,9,q);g.restore()}g.restore();
    // him, landing under it
    const z=H*(p?.125:.2),gy=H*(p?.74:.93);g.save();g.translate(W/2,gy);r=g.createRadialGradient(0,0,0,0,0,W*.34);r.addColorStop(0,'#7ff5dc88');r.addColorStop(.3,'#7ff5dc30');r.addColorStop(1,'#7ff5dc00');g.fillStyle=r;g.save();g.scale(1,.12);g.beginPath();g.arc(0,0,W*.34,0,7);g.fill();g.restore();g.scale(z,-z);
    const im=(t-T.flip-.12)/.4;if(im>0&&im<1){g.strokeStyle=ICE;g.globalAlpha=1-im;g.lineWidth=.04*(1-im);g.beginPath();g.ellipse(0,.02,3.4*EASE.o(im),.32*EASE.o(im),0,0,7);g.stroke();g.globalAlpha=1}
    this.l.draw(g);const ck=(t-T.flip-.6)/.2;if(ck>0&&ck<1)this.star(g,...this.l.J.a1[2],1.1*(1-ck));g.restore();
    for(let i=0;i<40;i++){const u=(rnd(i)+this.clock*(.05+.1*rnd(i+2)))%1;g.fillStyle=i%4?ICE:RED;g.globalAlpha=.75*sin(u*PI);const q=H*(.0015+.0025*rnd(i+6));g.beginPath();g.ellipse(W*(1.05-u*1.1),H*rnd(i+4)+sin(this.clock+i)*H*.02,q*2,q,i+this.clock*2,0,7);g.fill()}
    if(fl>0){g.globalAlpha=fl*.55;g.fillStyle=PALE;g.fillRect(0,0,W,H)}g.globalAlpha=1}
  draw(){const g=this.g,{W,H,t}=this;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
    if(t<T.black){this.stage(t);this.eyes(t);const f=1-ss(0,.45,t);if(f){g.globalAlpha=f;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}return}
    if(t<T.cut){this.name(t);return}
    // the last cut opens the screen
    const a=-13*D,d=[cos(a),sin(a)],n=[-d[1],d[0]],R=W+H,cx=W/2,cy=H*(this.port?.4:.44),k=EASE.i(cl((t-T.open)/(T.end-T.open)*1.02)),gap=k*(H*.75+W*.2),sl=k*W*.12+EASE.o(cl((t-T.cut)/.14))*H*.006;g.clearRect(0,0,W,H);
    for(const s of[-1,1]){g.save();g.translate(n[0]*gap*s+d[0]*sl*s,n[1]*gap*s+d[1]*sl*s);const p=new Path2D();p.moveTo(cx-d[0]*R,cy-d[1]*R);p.lineTo(cx+d[0]*R,cy+d[1]*R);p.lineTo(cx+d[0]*R+n[0]*R*2*s,cy+d[1]*R+n[1]*R*2*s);p.lineTo(cx-d[0]*R+n[0]*R*2*s,cy-d[1]*R+n[1]*R*2*s);p.closePath();g.save();g.clip(p);this.name(min(t,T.cut));g.restore();g.strokeStyle='#fff';g.lineWidth=H*.004;g.beginPath();g.moveTo(cx-d[0]*R,cy-d[1]*R);g.lineTo(cx+d[0]*R,cy+d[1]*R);g.stroke();g.strokeStyle=ICE;g.globalAlpha=.3;g.lineWidth=H*.022;g.stroke();g.restore()}
    const c=(t-T.cut)/.2;if(c<1){const e=EASE.o(cl(c*2)),w=H*.02*(1-c),x0=cx-d[0]*R*.6,y0=cy-d[1]*R*.6,L=R*1.2*e,p=new Path2D();add(p,[[x0,y0],[x0+d[0]*L*.6+n[0]*w,y0+d[1]*L*.6+n[1]*w],[x0+d[0]*L,y0+d[1]*L],[x0+d[0]*L*.6-n[0]*w,y0+d[1]*L*.6-n[1]*w]]);g.fillStyle='#fff';g.fill(p)}}
}

/* ---- the thread ---- */
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){let f,cv,last=0,cut=false;const next=self.requestAnimationFrame?c=>requestAnimationFrame(c):c=>setTimeout(()=>c(performance.now()),16);
  const loop=n=>{const dt=last?(n-last)/1000:0;last=n;const t=f.step(dt);if(t>=T.open&&!cut){cut=true;postMessage('open')}if(t>=T.end){postMessage('end');return}f.draw();next(loop)};
  onmessage=({data:m})=>{if(m.canvas){cv=m.canvas;f=new Fight(cv.getContext('2d'));postMessage('start');next(loop)}else if(m.size){cv.width=m.size[0];cv.height=m.size[1];f.size(...m.size);f.draw()}else if(m==='go')f.go=true;else if(m==='skip')f.skip()}}
