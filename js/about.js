// The scan chamber: his portrait assembles out of light inside a ring scanner, with code falling behind.
import {THREE,V,ICE,BLUE,TAU,ss,damp,rnd,hdr,glow,metal,matte,rbox,box,cyl,lathe,add,grp,inst,shaft,flare,dust,canvasTex} from './kit.js';
export default function(scene){
  const g=grp(scene),dk=metal('#13161b',.46,{rep:2}),st=metal('#3a414b',.3,{rep:4,brushed:true}),st2=metal('#77818d',.26,{rep:3});
  const b=grp(g);add(b,lathe([[0,0],[2.2,0],[2.2,.1],[2.1,.17],[1.8,.18],[1.76,.26],[1.45,.28],[1.4,.4],[.9,.42],[.86,.37],[0,.37]]),metal('#1a1e24',.36,{rep:3,brushed:true}));for(const[r,y,i]of[[2.14,.14,1.1],[1.6,.272,1.6],[1.12,.415,2.6]])add(b,new THREE.TorusGeometry(r,.011,8,160),glow(ICE,i),0,y,0,Math.PI/2);shaft(b,1.7,1.05,2.6,ICE,.07,0,1.7,0);
  // machined arches down the chamber
  for(let i=0;i<6;i++){const a=grp(g,0,0,-1.6-i*1.9);inst(a,rbox(.34,.5,.7,.03),i%2?dk:st,26,(d,j)=>{const q=-.32+j/25*(Math.PI+.64);d.position.set(Math.cos(q)*4.5,1.3+Math.sin(q)*3.7,0);d.rotation.z=q});add(a,new THREE.TorusGeometry(4.2,.014,6,120,Math.PI+.4),glow(i%2?'#cfefff':ICE,i?1:1.5),0,1.3,.36,0,0,-.2).scale.y=.86}
  // falling code
  const G=16,atlas=canvasTex(1024,1024,x=>{x.fillStyle='#000';x.fillRect(0,0,1024,1024);x.font='700 50px Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';const s='0123456789ABCDEF<>{}[]()/\\|;:=+*&^%$#@!?root0x7fELFsudonmapflag';for(let i=0;i<256;i++)x.fillText(s[i%s.length],(i%G)*64+32,(i/G|0)*64+34)},false);
  const cu={t:{value:0},m:{value:atlas},c:{value:new THREE.Color(ICE)},b:{value:new THREE.Color(BLUE)}};const cm=new THREE.ShaderMaterial({uniforms:cu,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D m;uniform float t;uniform vec3 c,b;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){vec2 n=vec2(92.,44.),p=u*n,id=floor(p),f=fract(p);float s=h(vec2(id.x,3.)),v=.12+.32*h(vec2(id.x,9.));float y=fract(s+u.y+t*v*.35);float tr=pow(1.-fract(y*(1.+floor(s*2.))),7.);float k=floor(h(id+floor(t*(.4+s*2.5)))*256.);vec2 a=(vec2(mod(k,16.),15.-floor(k/16.))+vec2(1.-f.x,f.y))/16.;float g=texture2D(m,a).r;float e=smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x)*smoothstep(0.,.12,u.y)*smoothstep(1.,.8,u.y)*mix(.05,.62,smoothstep(.07,.27,abs(u.x-.5)));gl_FragColor=vec4(mix(b,c,step(.35,s))*g*(tr*1.5+.035)*e,1.);}`});
  add(g,new THREE.CylinderGeometry(7.4,7.4,7,64,1,true,Math.PI-1.25,2.5),cm,0,3.2,1.5);
  // a soft dark backdrop, so nothing bright sits right behind him
  const back=add(g,new THREE.PlaneGeometry(6.4,5.4),new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;void main(){float d=length((u-.5)*vec2(2.,2.));float a=smoothstep(1.,.25,d);gl_FragColor=vec4(mix(vec3(.002,.008,.011),vec3(.004,.021,.025),smoothstep(.75,.1,d)),a*.9);}`}),0,2,-1.1);back.renderOrder=4;
  // the portrait: a still, clean photo. Nothing animates on it or passes in front of it.
  const P=grp(g,0,.42,0),HH=2.75,WW=HH*.8,fu={m:{value:null},on:{value:0}};
  const face=add(P,new THREE.PlaneGeometry(WW,HH),new THREE.ShaderMaterial({uniforms:fu,transparent:true,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D m;uniform float on;varying vec2 u;void main(){vec4 x=texture2D(m,u);gl_FragColor=vec4(pow(x.rgb,vec3(1.9))*.92,x.a*on*smoothstep(0.,.12,u.y));}`}),0,HH/2,0);face.renderOrder=5;
  const img=new Image();img.onload=()=>{const tx=new THREE.Texture(img);tx.anisotropy=8;tx.needsUpdate=true;fu.m.value=tx;fu.on.value=1};img.src='assets/rishi-cutout.png';
  // scanner rings
  const rings=[0,1,2].map(i=>{const r=grp(g,0,1.8,0),R=1.95+i*.2;add(r,new THREE.TorusGeometry(R,.035-.008*i,12,200),i%2?st:st2,0,0,0,Math.PI/2);add(r,new THREE.TorusGeometry(R-.05,.008,6,200),glow(i?'#cfefff':ICE,2.4),0,0,0,Math.PI/2);inst(r,rbox(.1,.09,.22,.015),dk,14+i*4,(d,j,o)=>{const a=j/(14+i*4)*TAU;d.position.set(Math.cos(a)*R,0,Math.sin(a)*R);d.rotation.y=-a});return r});
  const du=dust(g,300,[-4,4,.2,4.5,-6,4]);
  return{name:'about',root:g,floor:true,fog:['#02070a',.05],grid:1,port:[1.22,4],picks:[],
    pose:{enter:[V(1.6,2.6,9),V(0,2,0)],view:[V(-.35,2.1,5.5),V(0,1.98,0)],exit:[V(0,2.2,.7),V(0,2.3,-5)]},fov:38,shift:[.17,0],focus:()=>[V(.2,2.15,5.1),V(0,2,0)],
    lights:{key:[[-3.4,5.6,5],[0,1.4,0],'#dcefff',190,.6],rim:[[3.6,4.6,-4],[0,1.5,0],'#a4efe6',150,.75],p:[[[0,.9,.6],ICE,3,4],[[-3.4,1.4,1.5],BLUE,13,8],[[3.2,1,-3],'#2f6bff',15,9]]},
    enter(){},leave(){},click:()=>null,
    // one ring stays at his waist, two hover above his head, so the face is always clear
    tick(t,dt,x){cu.t.value=t;du.tick(t);const v=x.calm?0:t;rings.forEach((r,i)=>{r.position.y=[.5,3.72,4.06][i]+Math.sin(v*.5+i*2.1)*.07;r.rotation.y=v*(i%2?-.22:.16);r.rotation.x=Math.sin(v*.3+i)*.02})}};
}
