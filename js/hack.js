// The opening: scan a network, dive through its firewalls, crack the lock, and the name decrypts. All drawn in code.
// It runs in its own thread (see opening.js), so it stays smooth while the 3D site loads behind it.
const ICE='#7ff5dc',BLUE='#3b7bff',RED='#ff4d42',PALE='#eafffa',PI=Math.PI,TAU=PI*2,{sin,cos,min,max,abs,floor,hypot,pow}=Math;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},out=k=>1-pow(1-cl(k),4),rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-floor(v)};
const HEX='0123456789ABCDEF',hex=i=>HEX[floor(rnd(i)*16)],MONO='Consolas,Menlo,"DejaVu Sans Mono",monospace';

/* ---- when things happen, in seconds ---- */
export const T={dive:1.55,lock:3.1,crack:4.62,name:4.72,solid:5.62,hold:6.5,open:6.6,end:7.5};
const GATES=[[2.02,'FIREWALL'],[2.44,'AUTHENTICATION'],[2.86,'ENCRYPTION']],SNAPS=[3.42,3.72,4.02,4.32];

/* ---- the network: points, and links between neighbours ---- */
const N=Array.from({length:170},(_,i)=>{const a=rnd(i)*TAU,b=Math.acos(2*rnd(i+300)-1),r=1.1+3.6*pow(rnd(i+600),.7);return[sin(b)*cos(a)*r*1.25,cos(b)*r*.72,sin(b)*sin(a)*r]});N[0]=[0,0,0];
const LINK=[];N.forEach((p,i)=>{N.map((q,j)=>[hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),j]).sort((a,b)=>a[0]-b[0]).slice(1,i?4:9).forEach(([,j])=>{if(i<j||!i)LINK.push([i,j])})});
const TAGS=[[7,'22 ssh'],[23,'443 https'],[41,'53 dns'],[66,'8080 http'],[90,'5432 postgres'],[118,'25 smtp']];

/* ---- the name: slanted letters that match the /// logo ---- */
const LET={R:[[[0,0],[.5,0],[.63,.13],[.63,.45],[.53,.56],[.65,1],[.43,1],[.33,.61],[.21,.61],[.21,1],[0,1]],[[.21,.19],[.21,.43],[.42,.43],[.42,.19]]],I:[[[0,0],[.21,0],[.21,1],[0,1]]],S:[[[.13,0],[.63,0],[.63,.19],[.21,.19],[.21,.4],[.5,.4],[.63,.53],[.63,.87],[.5,1],[0,1],[0,.81],[.42,.81],[.42,.6],[.13,.6],[0,.47],[0,.13]]],H:[[[0,0],[.21,0],[.21,.4],[.42,.4],[.42,0],[.63,0],[.63,1],[.42,1],[.42,.6],[.21,.6],[.21,1],[0,1]]]};
const WORD=[];{let x=0;for(const c of'RISHI'){WORD.push([c,x]);x+=(c==='I'?.21:.63)+.13}}const WW=3.06,skew=(x,y)=>[x+(1-y)*.23,y];
const wordPath=()=>{const p=new Path2D();for(const[c,x]of WORD)for(const s of LET[c]){s.forEach((v,i)=>{const q=skew(v[0]+x,v[1]);i?p.lineTo(...q):p.moveTo(...q)});p.closePath()}return p};
const inside=(s,x,y)=>{let r=false;for(let i=0,j=s.length-1;i<s.length;j=i++){const a=s[i],b=s[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
const CS=.0525,CELLS=[];WORD.forEach(([c,x],li)=>{for(let i=0;i<13;i++)for(let j=0;j<19;j++){const u=(i+.5)*CS,v=(j+.5)/19;if(LET[c].reduce((r,s)=>r!==inside(s,u,v),false))CELLS.push([u+x,v,li,CELLS.length])}});

export class Hack{
  constructor(ctx){this.g=ctx;this.t=0;this.clock=0;this.go=false;this.word=wordPath();this.size(ctx.canvas.width,ctx.canvas.height)}
  size(w,h){this.W=w;this.H=h;this.port=w/h<1;this.u=min(h,w*(w/h<1?1.5:1))/100}
  // advance by real seconds. Waits on the finished name until the site behind it is ready.
  step(dt){dt=min(dt,.1);this.clock+=dt;const n=this.t+dt;this.t=!this.go&&n>T.hold?T.hold:n;return this.t}
  skip(){if(this.t<T.solid+.35)this.t=T.solid}
  shake(t){let s=0;for(const[a]of GATES)if(t>a)s+=1.5*pow(max(0,1-(t-a)/.3),2);for(const a of SNAPS)if(t>a)s+=.9*pow(max(0,1-(t-a)/.2),2);const j=floor(t*40);return[(rnd(j)-.5)*s*this.u*2,(rnd(j+7)-.5)*s*this.u*2]}
  text(s,x,y,px,col,al='left',w=400){const g=this.g;g.font=`${w} ${px}px ${MONO}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
  glow(x,y,r,col,a=1){const g=this.g,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1}
  base(k=1){const g=this.g,{W,H}=this,q=g.createRadialGradient(W/2,H/2,0,W/2,H/2,max(W,H)*.62);q.addColorStop(0,k?'#062a31':'#04161c');q.addColorStop(.5,'#02101a');q.addColorStop(1,'#010307');g.fillStyle=q;g.fillRect(0,0,W,H)}

  /* 1. the scan */
  net(t){const g=this.g,{W,H,u}=this,f=min(W*(this.port?1.25:.8),H*1.25),go=ss(1.12,1.62,t),dive=go*go,cz=mix(mix(-7.2,-5.6,ss(0,1.3,t)),-.12,dive),ry=.5-t*.34+dive*.2,rx=.22-.1*t,cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx);
    const P=N.map(([x,y,z])=>{const a=x*cy+z*sy,b=-x*sy+z*cy,c=y*cx-b*sx,d=y*sx+b*cx-cz;return d>.12?[W/2+a*f/d,H/2+c*f/d,d]:null}),wave=max(0,t-.28)*6.2,hot=i=>{const q=N[i],d=hypot(...q);return wave>d?max(.0,1-(wave-d)*.38):0};
    g.globalCompositeOperation='lighter';
    for(const[i,j]of LINK){const a=P[i],b=P[j];if(!a||!b)continue;const h=max(hot(i),hot(j)),red=!i&&t>.8,d=(a[2]+b[2])/2;g.strokeStyle=red?RED:h>.25?ICE:'#2b8f96';g.globalAlpha=cl((red?.75:.17+.7*h)*cl(5.5/d,.25,1.4))*ss(0,.5,t);g.lineWidth=max(.6,u*.55/d*(red?2:1));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
      const k=(t*(.6+rnd(i*7+j))+rnd(j))%1;if(rnd(i+j*3)>.55){g.fillStyle=red?'#ffb0a8':PALE;g.globalAlpha=.8*ss(.2,.6,t);const r=u*1.1/d;g.fillRect(mix(a[0],b[0],k)-r,mix(a[1],b[1],k)-r,r*2,r*2)}}
    N.forEach((q,i)=>{const p=P[i];if(!p)return;const h=hot(i),r=u*(i?2.1:4.2)/p[2],red=!i&&t>.8;g.globalAlpha=1;this.glow(p[0],p[1],r*(5+7*h),red?'#ff4d42':h>.3?'#7ff5dc':'#2b8f96',(red?.9:.35+.6*h)*ss(0,.4,t));g.fillStyle=red?'#ffd5d0':h>.2?'#ffffff':'#8fd8d4';g.globalAlpha=ss(0,.4,t);g.beginPath();g.arc(p[0],p[1],r,0,TAU);g.fill()});
    g.globalCompositeOperation='source-over';g.globalAlpha=1;const c=P[0];
    // the pulse itself, as a flat ring through the network
    if(c&&wave>0&&wave<6){g.strokeStyle=ICE;for(const[k,a]of[[0,.55],[.18,.2]]){const r=max(0,wave-k)*f/c[2];g.globalAlpha=a*(1-wave/6);g.lineWidth=u*.25;g.beginPath();g.ellipse(c[0],c[1],r,r*.3,0,0,TAU);g.stroke()}g.globalAlpha=1}
    for(const[i,s]of TAGS){const p=P[i],h=hot(i);if(!p||h<.05||dive>.1)continue;g.globalAlpha=cl(h*1.6);const x=p[0]+u*3,y=p[1]-u*3;g.strokeStyle=ICE;g.lineWidth=max(1,u*.12);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(x,y);g.lineTo(x+u*2,y);g.stroke();this.text(s,x+u*2.8,y,u*2.1,PALE)}g.globalAlpha=1;
    if(c&&t>.8){const k=out((t-.8)/.28),r=mix(u*42,u*7,k)*(1+dive*3),L=r*.42;g.strokeStyle=RED;g.lineWidth=u*.42;g.globalAlpha=k*(1-ss(.5,.9,dive));g.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(c[0]+a*r,c[1]+b*(r-L));g.lineTo(c[0]+a*r,c[1]+b*r);g.lineTo(c[0]+a*(r-L),c[1]+b*r)}g.stroke();if(t>1.02&&dive<.3){g.fillStyle=RED;const y=c[1]-r-u*4.2;g.fillRect(c[0]-u*9.4,y-u*2,u*18.8,u*4);this.text('TARGET FOUND',c[0],y+u*.1,u*2.3,'#120202','center',700)}g.globalAlpha=1}
    if(dive>.05)this.rush(dive,t)}
  rush(k,t){const g=this.g,{W,H,u}=this;g.globalCompositeOperation='lighter';for(let i=0;i<70;i++){const a=rnd(i)*TAU,p=(rnd(i+40)+t*2.6)%1,r=pow(p,2)*max(W,H)*.8,l=r*.35*k;g.strokeStyle=i%5?ICE:BLUE;g.globalAlpha=.5*k*p;g.lineWidth=u*.35*p+.4;g.beginPath();g.moveTo(W/2+cos(a)*r,H/2+sin(a)*r);g.lineTo(W/2+cos(a)*(r+l),H/2+sin(a)*(r+l));g.stroke()}g.globalCompositeOperation='source-over';g.globalAlpha=1}

  /* 2. the dive, through three walls */
  tunnel(t){const g=this.g,{W,H,u}=this,f=max(W,H)*.5,s=t-T.dive,z=x=>x*8.5+x*x*2.6,cz=z(s),cen=q=>[sin(q*.42)*.55,cos(q*.33)*.38],c0=cen(cz),aim=cen(cz+3),roll=sin(s*2.2)*.22,S=12,cr=cos(roll),sr=sin(roll),R=1.15;
    const pt=(a,r,q)=>{const d=q-cz;if(d<.06)return null;const c=cen(q),x=cos(a)*r+c[0]-c0[0]-(aim[0]-c0[0])*d*.24,y=sin(a)*r+c[1]-c0[1]-(aim[1]-c0[1])*d*.24;return[W/2+(x*cr-y*sr)*f/d,H/2+(x*sr+y*cr)*f/d,d]},ang=i=>(i+.5)/S*TAU,ST=.46,k0=floor(cz/ST)+1;
    g.globalCompositeOperation='lighter';
    for(let n=32;n>=0;n--){const k=k0+n,q=k*ST,fog=pow(1-n/33,1.7),d=q-cz;for(let i=0;i<S;i++){const a=pt(ang(i),R,q),b=pt(ang(i+1),R,q),c=pt(ang(i+1),R,q+ST),e=pt(ang(i),R,q+ST);if(!a||!b||!c||!e)continue;const v=rnd(k*12+i),near=cl((d-.1)/1.6),I=(p,q,m)=>[mix(p[0],q[0],m),mix(p[1],q[1],m)];
        if(v>.62){g.fillStyle=v>.93?RED:v>.8?BLUE:ICE;const on=.3+.7*rnd(k*3+i+floor(t*9));g.globalAlpha=fog*near*(v>.93?.5:.34)*on;if(v>.8){g.beginPath();for(const w of[I(a,c,.12),I(b,e,.12),I(c,a,.12),I(e,b,.12)])g.lineTo(w[0],w[1]);g.fill()}else{const m=3;for(let y=0;y<m;y++){const p0=I(a,e,(y+.3)/m),p1=I(b,c,(y+.3)/m),l=.15+.7*rnd(k*5+i*3+y),x=I(p0,p1,.12),z=I(p0,p1,.12+.76*l);g.strokeStyle=g.fillStyle;g.lineWidth=max(.8,u*.5/max(d,.5));g.beginPath();g.moveTo(x[0],x[1]);g.lineTo(z[0],z[1]);g.stroke()}}}
        g.strokeStyle=ICE;g.globalAlpha=fog*(k%4?.22:.85);g.lineWidth=max(.5,u*(k%4?.16:.42)/max(d,.4));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.globalAlpha=fog*.3;g.lineWidth=max(.5,u*.2/max(d,.4));g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(e[0],e[1]);g.stroke()}}
    // packets racing alongside
    for(let i=0;i<54;i++){const q=cz+((rnd(i)*16-t*(5+9*rnd(i+9)))%16+16)%16,a=rnd(i+20)*TAU,r=R*(.55+.4*rnd(i+50)),A=pt(a,r,q),B=pt(a,r,q+.55);if(!A||!B)continue;g.strokeStyle=i%6?PALE:RED;g.globalAlpha=cl(1.3-A[2]/14)*.85;g.lineWidth=max(.7,u*.4/A[2]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}
    const e=pt(0,0,cz+15);this.glow(e[0],e[1],u*26,'#7ff5dc',.5);g.globalCompositeOperation='source-over';
    for(let w=2;w>=0;w--){const[tg,name]=GATES[w],q=z(tg-T.dive)+.75,d=q-cz,k=t-tg;if(k<0){if(d>17)continue;const a=cl((17-d)/6);g.beginPath();for(let i=0;i<S;i++){const p=pt(ang(i),R*.99,q);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.closePath();g.fillStyle='#1c0304';g.globalAlpha=a*.86;g.fill();g.strokeStyle=RED;g.globalAlpha=a;g.lineWidth=max(1,u*.9/d);g.stroke();
          g.lineWidth=max(.6,u*.3/d);for(let r=1;r<5;r++){g.globalAlpha=a*.6;g.beginPath();for(let i=0;i<=S;i++){const p=pt(ang(i)+(r%2?1:-1)*t*.7,R*r/5,q);if(p)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
          for(let i=0;i<S;i++){const p=pt(ang(i),R*.2,q),o=pt(ang(i),R*.99,q);if(p&&o){g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(o[0],o[1]);g.stroke()}}
          const m=pt(0,0,q),px=min(u*16/d,W*.09);if(m&&px>5){g.globalAlpha=a;g.font=`700 ${px}px ${MONO}`;const tw=g.measureText(name).width;g.fillStyle=RED;g.fillRect(m[0]-tw/2-px*.5,m[1]-px*.8,tw+px,px*1.6);this.text(name,m[0],m[1]+px*.05,px,'#140203','center',700)}g.globalAlpha=1}
      else if(k<.42){const b=k/.42,m=[W/2,H/2];g.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const a=rnd(i+w*60)*TAU,r=(.12+.5*rnd(i+w*9))*min(W,H)*(1+out(b)*4.2*(.5+rnd(i+5))),x=m[0]+cos(a)*r,y=m[1]+sin(a)*r,sz=u*(2+7*rnd(i+8))*(1+b*1.6),ro=rnd(i)*6+b*5*(rnd(i+2)-.5);g.beginPath();for(let j=0;j<3;j++){const h=ro+j*2.1+rnd(i+j);g.lineTo(x+cos(h)*sz,y+sin(h)*sz*.7)}g.closePath();g.globalAlpha=(1-b)*.55;g.fillStyle=RED;g.fill();g.globalAlpha=1-b;g.strokeStyle='#ffc9c3';g.lineWidth=u*.15;g.stroke()}
        g.strokeStyle=PALE;g.globalAlpha=(1-b)*.8;g.lineWidth=u*1.6*(1-b);g.beginPath();g.arc(W/2,H/2,min(W,H)*(.1+.9*out(b)),0,TAU);g.stroke();this.glow(W/2,H/2,min(W,H)*.6,'#ffd5d0',(1-b)*.45);g.globalCompositeOperation='source-over';g.globalAlpha=1}}}

  /* 3. the lock */
  lock(t){const g=this.g,{W,H,u}=this,s=t-T.lock,inn=out(s/.35),bang=ss(4.42,T.crack,t),un=SNAPS.filter(a=>t>=a).length,cx=W/2,cy=H/2,R=u*(this.port?26:39)*mix(2.3,1,inn)*(1+.05*un+.03*s)*(1+bang*bang*2.6);
    // dim memory dump behind
    const px=u*2.3,rows=Math.ceil(H/(px*1.75)),cols=Math.ceil(W/(px*4.4));g.font=`400 ${px}px ${MONO}`;g.textAlign='left';g.textBaseline='middle';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=c*px*4.4+px,y=(r+.5)*px*1.75,d=hypot(x-cx,y-cy);if(d<R*1.08)continue;const v=rnd(r*31+c*7),k=r*99+c*13+floor(t*(v>.8?14:1.5)+v*9)*5,done=un/4>rnd(c*3+r*17);g.globalAlpha=(1-bang)*inn*(v>.8?.55:.2);g.fillStyle=done?ICE:'#c2564f';g.fillText(hex(k)+hex(k+1),x,y)}
    g.globalAlpha=1;this.glow(cx,cy,R*1.5,un>3?'#7ff5dc':'#8f2a26',.35);
    for(let i=0;i<4;i++){const at=SNAPS[i],open=t>=at,pr=i?SNAPS[i-1]:T.lock,r=R*(1-i*.19),wd=R*.125,col=open?ICE:RED,dir=i%2?-1:1,a0=dir*(2.2+i*.9),k=cl((t-pr)/(at-pr)),turn=open?0:t<pr?a0+dir*(pr-t)*1.6:a0*(1-pow(k,5))+dir*sin(k*PI)*2.4*(1-k),fl=open?max(0,1-(t-at)/.25):0,spin=turn+bang*dir*(1.2+i*.5);
      g.save();g.translate(cx,cy);g.rotate(spin);g.globalAlpha=inn*(1-bang*.85);
      // the ring, with its notch at twelve o'clock
      const gap=.13;g.strokeStyle=open?'#0c4a48':'#3a100e';g.lineWidth=wd;g.beginPath();g.arc(0,0,r-wd/2,-PI/2+gap,-PI/2-gap+TAU);g.stroke();g.strokeStyle=col;g.lineWidth=u*(.32+fl*.7);for(const q of[r,r-wd]){g.beginPath();g.arc(0,0,q,-PI/2+gap,-PI/2-gap+TAU);g.stroke()}g.beginPath();for(const m of[1,-1]){const a=-PI/2+gap*m;g.moveTo(cos(a)*r,sin(a)*r);g.lineTo(cos(a)*(r-wd),sin(a)*(r-wd))}g.stroke();
      const n=28-i*5;g.font=`700 ${wd*.56}px ${MONO}`;g.textAlign='center';g.textBaseline='middle';for(let j=0;j<n;j++){const a=-PI/2+gap*1.7+(j/(n-1))*(TAU-gap*3.4);g.save();g.rotate(a);g.translate(r-wd/2,0);g.rotate(PI/2);g.fillStyle=open?PALE:j%5?'#d8655c':'#ffd5d0';g.fillText(hex(j*7+i*50+(open?0:floor(t*12+j)*3)),0,wd*.04);g.restore()}
      g.restore();if(fl){g.strokeStyle=PALE;g.globalAlpha=fl*.9;g.lineWidth=u*.8*fl;g.beginPath();g.arc(cx,cy,r+(1-fl)*R*.35,0,TAU);g.stroke();g.globalAlpha=1}}
    // light comes down through each notch as it lines up
    if(un){const y1=cy-R*(1-(un-1)*.19)+R*(un===4?.43:.13),q=g.createLinearGradient(0,cy-R*1.5,0,y1);q.addColorStop(0,'#7ff5dc00');q.addColorStop(.4,ICE);q.addColorStop(1,'#fff');g.fillStyle=q;g.globalAlpha=.9*(1-bang);g.fillRect(cx-R*.035,cy-R*1.5,R*.07,y1-cy+R*1.5);g.globalAlpha=1}
    // the core
    const r=R*.27,full=un===4;g.globalAlpha=inn*(1-bang);g.beginPath();for(let i=0;i<6;i++)g.lineTo(cx+cos(i/6*TAU+PI/6)*r,cy+sin(i/6*TAU+PI/6)*r);g.closePath();g.fillStyle=full?ICE:'#120404';g.fill();g.strokeStyle=full?PALE:RED;g.lineWidth=u*.5;g.stroke();this.text(un+'/4',cx,cy+r*.04,r*.62,full?'#02110e':'#ffd5d0','center',700);g.globalAlpha=1;
    if(bang)this.glow(cx,cy,max(W,H)*(.2+.8*bang),'#eafffa',bang)}

  /* 4. the name decrypts */
  name(t){const g=this.g,{W,H,u,port}=this,s=min(W*(port?.86:.66)/WW,H*.42),x0=W/2-WW*s/2,y0=H*.46-s/2,k=(t-T.name)/(T.solid-T.name),solid=ss(T.solid-.12,T.solid+.06,t),hot=max(0,1-(t-T.solid)/.4);
    g.fillStyle='#010307';g.fillRect(-W,0,W*3,H);let q=g.createRadialGradient(W/2,H*.46,0,W/2,H*.46,max(W*.6,H*.7));q.addColorStop(0,'#0f4c4d');q.addColorStop(.5,'#051e25');q.addColorStop(1,'#01030700');g.fillStyle=q;g.fillRect(-W,0,W*3,H);
    // floor grid, running toward you
    g.strokeStyle=ICE;const hz=H*.72;for(let i=0;i<9;i++){const p=((i+this.clock*.7)%9)/9,y=hz+(H-hz)*p*p;g.globalAlpha=.3*p;g.lineWidth=max(1,u*.12);g.beginPath();g.moveTo(-W,y);g.lineTo(W*2,y);g.stroke()}for(let i=-14;i<=14;i++){g.globalAlpha=.13;g.beginPath();g.moveTo(W/2+i*W*.045,hz);g.lineTo(W/2+i*W*.2,H);g.stroke()}g.globalAlpha=1;
    if(solid<1){const px=s*CS*1.12;g.font=`700 ${px}px ${MONO}`;g.textAlign='center';g.textBaseline='middle';for(const[cx,cy,li,i]of CELLS){const st=li*.13+rnd(i)*.16,a=cl((k-st)/.28),fix=k>.3+li*.13+rnd(i+90)*.16;if(a<=0)continue;const e=out(a),v=skew(cx,cy),x=x0+v[0]*s+(1-e)*(rnd(i+4)-.5)*W*.7,y=y0+v[1]*s+(1-e)*(rnd(i+8)-.5)*H*1.1;g.globalAlpha=a*(1-solid);if(fix){g.fillStyle=PALE;const z=s*CS*.88;g.fillRect(x-z/2,y-z/2,z,z)}else{g.fillStyle=rnd(i+floor(t*18))>.75?RED:ICE;g.fillText(hex(i+floor(t*22)*3),x,y)}}g.globalAlpha=1}
    if(solid>0){const draw=(dx,dy,col,a)=>{g.save();g.translate(x0+dx,y0+dy);g.scale(s,s);g.globalAlpha=a*solid;g.fillStyle=col;g.fill(this.word,'evenodd');g.restore()},glitch=hot>0||(this.clock*1.0)%2.2<.09,j=floor(this.clock*24);
      g.save();g.translate(x0,y0);g.scale(s,s);g.strokeStyle=ICE;g.lineJoin='round';for(let i=12;i>0;i--){g.lineWidth=.026*i*(1+hot*.6);g.globalAlpha=.034*solid*(1+hot);g.stroke(this.word)}g.restore();
      const o=s*(.018+hot*.05);draw(o,o*.55,RED,.95);draw(-o*.7,-o*.3,BLUE,.8);draw(0,0,'#f4fffc',1);
      if(glitch)for(let i=0;i<5;i++){const h=s*(.04+.11*rnd(j+i)),y=y0+rnd(j*3+i)*(s-h),dx=(rnd(j*5+i)-.5)*s*.34*(hot||.5);g.save();g.beginPath();g.rect(0,y,W,h);g.clip();g.globalAlpha=1;g.fillStyle='#04181d';g.fillRect(x0-s*.1,y,WW*s+s*.35,h);draw(dx+o*1.6,0,RED,1);draw(dx,0,'#fff',1);g.restore()}
      const m=(t-T.solid-.3)/.4;if(m>0&&m<1){g.save();g.translate(x0,y0);g.scale(s,s);g.globalAlpha=1;const x=mix(-.4,WW+.4,m),z=g.createLinearGradient(x-.35,0,x+.35,.2);z.addColorStop(0,'#7ff5dc00');z.addColorStop(.5,'#7ff5dc');z.addColorStop(1,'#7ff5dc00');g.fillStyle=z;g.fill(this.word,'evenodd');g.restore()}
      const msg='access granted',n=floor(cl((t-T.solid-.1)/.4)*msg.length),px=max(u*3.1,13);g.globalAlpha=1;this.text(msg.slice(0,n)+(this.clock%1<.55?'_':' '),W/2-msg.length*px*.275,y0+s+px*2.6,px,ICE)}
    g.globalAlpha=1;const fl=max(0,1-(t-T.name+.1)/.3);if(fl){g.globalAlpha=fl*.85;g.fillStyle=PALE;g.fillRect(0,0,W,H);g.globalAlpha=1}}

  line(s,t,a,b){if(t<a||t>b)return;const{H,W,u}=this,px=max(u*3,13),n=floor((t-a)*46),x=max(W*.034,16),y=H-max(H*.075,34);this.g.globalAlpha=1-ss(b-.1,b,t);this.text('$ '+s.slice(0,n)+(n<s.length||t%.5<.28?'_':''),x,y,px,PALE);this.g.globalAlpha=1}
  draw(){const g=this.g,{W,H,t}=this;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    if(t<T.crack){const[a,b]=this.shake(t);this.base();g.save();g.translate(a,b);if(t<T.dive)this.net(t);else if(t<T.lock)this.tunnel(t);else this.lock(t);g.restore();
      const v=g.createRadialGradient(W/2,H/2,min(W,H)*.4,W/2,H/2,max(W,H)*.7);v.addColorStop(0,'#01030700');v.addColorStop(1,'#010307d8');g.fillStyle=v;g.fillRect(0,0,W,H);
      for(const[at,l]of[[T.dive,.13],[T.lock,.13]]){const k=1-abs(t-at)/l;if(k>0){g.globalAlpha=k*.5;g.fillStyle='#9ff5e4';g.fillRect(0,0,W,H);g.globalAlpha=1}}
      this.line('scan network',t,.12,1.35);this.line('bypass --layers 3',t,1.72,2.98);this.line('decrypt name',t,3.2,4.5);
      const f=1-ss(0,.35,t);if(f){g.globalAlpha=f;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}return}
    if(t<T.open){this.name(t);return}
    // the picture breaks into data bands and slides away
    g.clearRect(0,0,W,H);const n=this.port?18:13,k=(t-T.open)/(T.end-T.open);let y=0;for(let i=0;i<n;i++){const h=H/n*(.55+.9*rnd(i+3)),b=i===n-1?H-y:min(h,H-y);if(b<=0)break;const d=rnd(i+20)*.3,e=pow(cl((k-d)/.68),3),dir=i%2?1:-1,x=dir*(e*W*1.25+(k>0?min(k*6,1)*W*.012*rnd(i+7):0));g.save();g.beginPath();g.rect(x,y,W,b+.6);g.clip();g.translate(x,0);this.name(T.open);g.restore();if(e>0&&e<1){g.fillStyle=i%3?ICE:RED;g.fillRect(dir>0?x-W*.004:x+W,y,W*.004,b)}y+=b}}
}

/* ---- the thread ---- */
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){let f,cv,last=0,cut=false;const next=self.requestAnimationFrame?c=>requestAnimationFrame(c):c=>setTimeout(()=>c(performance.now()),16);
  const loop=n=>{const dt=last?(n-last)/1000:0;last=n;const t=f.step(dt);if(t>=T.open&&!cut){cut=true;postMessage('open')}if(t>=T.end){postMessage('end');return}f.draw();next(loop)};
  onmessage=({data:m})=>{if(m.canvas){cv=m.canvas;f=new Hack(cv.getContext('2d'));postMessage('start');next(loop)}else if(m.size){cv.width=m.size[0];cv.height=m.size[1];f.size(...m.size);f.draw()}else if(m==='go')f.go=true;else if(m==='skip')f.skip()}}
