import {THREE,V,ICE,BLUE,TAU,ss,lerp,clamp,damp,rnd,hdr,glow,metal,matte,rbox,box,cyl,slab,add,grp,inst,canvasTex,text,mark,mergeGeometries,NOISE,fit} from './kit.js';
import {ME} from './content.js';
export default function(scene,hall){
  const g=grp(scene),ti=metal('#1b1e24',.4,{rep:1}),ti2=metal('#2a2e36',.34,{rep:1.5}),dk=matte('#040506',.55);
  // plinth
  add(g,slab(4.3,3.1,.82,.05,.02),metal('#15181d',.46,{rep:.5}),0,.41,0);add(g,slab(4.34,3.14,.012,.05,.004),glow(ICE,1.5),0,.1,0);add(g,slab(4.1,2.9,.05,.05,.01),metal('#0d0f13',.3,{rep:.4}),0,.845,0);
  const L0=grp(g,0,.885,.1),L=grp(L0),W=3.05,D=2.06;
  add(L,slab(W,D,.085,.1,.014),ti,0,.045,0);add(L,slab(W-.14,.02,.012,.008,.003),dk,0,.045,D/2+.004);
  for(const s of[-1,1])for(let i=0;i<3;i++)add(L,rbox(.012,.026,[.16,.1,.1][i],.005),dk,s*(W/2-.002),.045,-.62+i*.2);
  // keyboard
  const well=add(L,slab(2.74,1.06,.012,.03,.003),dk,0,.0885,-.32),u=.178,rows=[[['Esc',1.15],...'F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12'.split(' ').map(k=>[k,1.05]),['Del',1.25]],[...'` 1 2 3 4 5 6 7 8 9 0 - ='.split(' ').map(k=>[k,1]),['Backspace',2]],[['Tab',1.5],...'Q W E R T Y U I O P [ ]'.split(' ').map(k=>[k,1]),['\\',1.5]],[['Caps',1.8],...'A S D F G H J K L ; \''.split(' ').map(k=>[k,1]),['Enter',2.2]],[['Shift',2.3],...'Z X C V B N M , . /'.split(' ').map(k=>[k,1]),['Shift',2.7]],[['Ctrl',1.3],['Fn',1],['Super',1.1],['Alt',1.3],['',5.6],['Alt',1.3],['Ctrl',1.1],['‹',.77],['ˆ',.76],['›',.77]]];
  const keys=[],leg=[];rows.forEach((r,j)=>{let x=-7.5;const h=j==0?.62:1,z=-.32-.53+.09+(j==0?-.0:.145+(j-1)*u);r.forEach(([k,w])=>{const c=(x+w/2)*u,b=rbox(w*u-.022,.026,h*u-.022,.012,2);b.translate(c,.104,z+(j==0?.0:0));keys.push(b);leg.push([k,c,z]);x+=w})});
  add(L,mergeGeometries(keys),matte('#0d0f13',.62));
  const lw=2.74,lh=1.06,lt=canvasTex(2048,792,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.textBaseline='middle';for(const[k,a,b]of leg)text(x,k,(a/lw+.5)*w,((b+.32)/lh+.5)*h,k.length>2?25:40,'#fff','center',600,'normal')});
  const ku={m:{value:lt},p:{value:new THREE.Vector2(9,9)},t:{value:0},w:{value:-9},c:{value:new THREE.Color(ICE)},on:{value:0}};
  const kp=add(L,new THREE.PlaneGeometry(lw,lh),new THREE.ShaderMaterial({uniforms:ku,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D m;uniform vec2 p;uniform float t,w,on;uniform vec3 c;varying vec2 u;void main(){vec2 q=(u-.5)*vec2(2.74,1.06);float d=length(q-p),l=texture2D(m,u).r;float ring=exp(-pow((d-(t-w)*2.6)*5.,2.))*exp(-(t-w)*1.6)*step(w,t);float edge=smoothstep(on*1.7,on*1.7-.3,length(q-vec2(0.,.0)));float k=.55+2.6*exp(-d*d*9.)+3.*ring;gl_FragColor=vec4(c*(l*k*edge*1.3+(exp(-d*d*9.)*.07+ring*.12)),1.);}`}),0,.1185,-.32,-Math.PI/2);
  add(L,slab(1.18,.7,.006,.03,.002),metal('#23272e',.3,{rep:.6}),0,.0885,.62);
  add(L,cyl(.045,.045,2.5,32),dk,0,.075,-D/2+.02,0,0,Math.PI/2);
  // lid
  const lid=grp(L,0,.092,-D/2+.02);const lc=grp(lid,0,.028,D/2);add(lc,slab(W,D,.05,.1,.012),ti,0,0,0);
  const lm=canvasTex(256,256,(x)=>{x.clearRect(0,0,256,256);mark(x,42,70,116,'#fff')});add(lc,new THREE.PlaneGeometry(.42,.42),new THREE.MeshBasicMaterial({map:lm,transparent:true,color:hdr(ICE,1.8)}),0,.0262,0,-Math.PI/2,0,Math.PI);
  add(lc,slab(W-.05,D-.05,.006,.085,.002),matte('#020303',.25),0,-.0265,0);
  const sw=W-.17,sh=D-.2,st=canvasTex(2048,1306,(x,w,h)=>{x.clearRect(0,0,w,h);mark(x,w/2-118,h/2-150,190,'#fff');text(x,'Click to enter',w/2,h/2+148,84,ICE,'center',700,'normal')});
  const su={m:{value:st},t:{value:0},on:{value:0},c:{value:new THREE.Color(ICE)},b:{value:new THREE.Color(BLUE)}};
  const screen=add(lc,new THREE.PlaneGeometry(sw,sh),new THREE.ShaderMaterial({uniforms:su,vertexShader:`varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
   fragmentShader:`uniform sampler2D m;uniform float t,on;uniform vec3 c,b;varying vec2 u;varying vec3 n,w;void main(){vec2 p=(u-.5)*vec2(1.55,1.);float r=length(p),a=atan(p.y,p.x);vec3 col=vec3(.004,.012,.018)+b*.05*exp(-r*r*7.);
   float L=0.;for(int i=0;i<26;i++){float f=float(i)/26.*3.14159+t*.05;vec2 q=mat2(cos(f),-sin(f),sin(f),cos(f))*p;float e=length(q*vec2(1.,1.9+.35*sin(t*.23)))-.43;L+=smoothstep(.0034,.0006,abs(e))*(.35+.65*float(i)/26.);}
   col+=mix(c,b,smoothstep(.2,.62,r))*L*.42*(1.-.92*smoothstep(.28,.12,abs(p.y))*smoothstep(.62,.4,abs(p.x)));vec4 x=texture2D(m,u);float rev=smoothstep(u.x-.08,u.x+.02,on*1.4-.3);col=mix(col,x.rgb/max(x.a,.01)*1.05,x.a*rev);col*=smoothstep(0.,.35,on)*(.93+.07*sin(u.y*1500.));vec3 e=normalize(cameraPosition-w);col+=vec3(.05,.08,.1)*pow(1.-max(dot(e,normalize(n)),0.),4.);gl_FragColor=vec4(col,1.);}`}),0,-.0302,.01,Math.PI/2);
  // hidden inside the chassis: logic board, battery and base plate. They separate when you go in.
  const bd=grp(L0,0,.045,0),bp=canvasTex(1536,1024,(x,w,h)=>{x.fillStyle='#04090c';x.fillRect(0,0,w,h);x.lineWidth=3;for(let i=0;i<260;i++){let a=rnd(w),b=rnd(h);x.strokeStyle=rnd()<.25?'#3f7dff':rnd()<.5?'#7ff5dc':'#16323a';x.globalAlpha=rnd(.25,.9);x.beginPath();x.moveTo(a,b);for(let k=0;k<4;k++){const q=Math.floor(rnd(8))*Math.PI/4,l=rnd(20,150);a+=Math.cos(q)*l;b+=Math.sin(q)*l;x.lineTo(a,b)}x.stroke()}x.globalAlpha=1});
  add(bd,slab(W-.12,D*.5,.018,.05,.003),matte('#071014',.5),0,0,-.46);const be=new THREE.MeshBasicMaterial({map:bp,color:'#000'});add(bd,new THREE.PlaneGeometry(W-.14,D*.5-.04),be,0,.0098,-.46,-Math.PI/2);for(const[a,b,s,z]of[[0,-.5,.34,.36],[-.62,-.3,.2,.2],[.56,-.64,.22,.16],[.62,-.28,.16,.2]]){add(bd,rbox(s,.03,z,.008),metal('#aeb7c2',.28,{brushed:true}),a,.024,b)}
  const fan=[-1,1].map(s=>{const f=grp(bd,s*1.12,.022,-.5);add(f,cyl(.25,.25,.024,48),ti2);add(f,new THREE.TorusGeometry(.25,.008,8,60),glow(ICE,1.4),0,.013,0,Math.PI/2);const r=grp(f,0,.016,0);for(let i=0;i<16;i++)add(r,box(.16,.012,.012),dk,Math.cos(i/16*TAU)*.13,0,Math.sin(i/16*TAU)*.13,0,-i/16*TAU+.5);return r});for(const s of[-.98,0,.98])add(bd,slab(.92,.72,.024,.04,.006),metal('#1c2027',.42,{rep:.6}),s,0,.52);
  add(L0,slab(W-.02,D-.02,.02,.1,.006),ti2,0,.011,0);let ex=0;
  let open=0;const inv=new THREE.Matrix4(),q=V();
  return{name:'intro',outTime:.95,port:[1.75,6],root:g,floor:true,fog:['#02060a',.052],grid:1,
    pose:{enter:[V(-2.6,2.9,7.4),V(0,1.1,0)],view:[V(-1.5,2.32,5.35),V(0,1.5,-.25)],exit:[V(.1,1.62,1.15),V(0,1.36,-.5)]},fov:36,shift:[.17,.02],
    lights:{key:[[-2.6,4.7,3],[0,.9,0],'#dcefff',150,.5],rim:[[3.4,4.3,-3.6],[.2,.9,0],'#a9f3ea',62,.6],p:[[[-3,1.5,-2.2],BLUE,16,9],[[0,1.7,.4],'#6fe8dc',1.6,4],[[2.6,.6,2.8],'#2a62ff',5,7]]},
    picks:[[screen,'go'],[kp,'keys']],
    enter(){open=0;ex=0;ku.w.value=-9;hall.g.visible=true;hall.level(.55)},leave(){hall.g.visible=false},
    click(id,hit){if(id=='keys'){ku.w.value=ku.t.value;return}return'skills'},
    tick(t,dt,x){hall.tick(t);open=Math.min(1,open+dt/2.1);const o=x.calm?1:1-Math.pow(1-ss(.08,1,open),2);lid.rotation.x=-1.92*o;su.t.value=t;su.on.value=ss(.55,1,open)*1;ku.on.value=ss(.5,1,open);ku.t.value=t;ex=x.out>0?Math.max(ex,.12*ss(0,.8,x.out)):x.tease?damp(ex,.12,5,dt):damp(ex,0,5,dt);L.position.y=ex*1.05;L.rotation.z=ex*.05;bd.position.y=.045+ex*.44;be.color.copy(hdr('#fff',ex*2.1));fan.forEach(f=>f.rotation.y+=dt*(4+ex*22));L0.rotation.y=damp(L0.rotation.y,.16+x.px*.16-ex*.2,3,dt);if(x.hit&&x.hit.id=='keys'){q.copy(x.hit.point);kp.worldToLocal(q);ku.p.value.lerp(q,.25)}else ku.p.value.lerp(q.set(ku.p.value.x,-3,0),.03)}};
}
