// The server hall. Shared by the intro and the projects globe.
import {THREE,V,ICE,BLUE,TAU,rnd,hdr,glow,metal,matte,rbox,box,cyl,slab,add,grp,inst,rod,shaft,flare,dust,canvasTex} from './kit.js';
export function buildHall(scene){
  const g=grp(scene),N=16,X=3.7,step=1.42,z0=5;
  const frame=metal('#14171c',.5,{rep:2}),blade=metal('#20242b',.42,{rep:1,brushed:true}),dark=matte('#050608',.6);
  const perf=canvasTex(512,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#000';for(let j=0;j<11;j++)for(let i=0;i<46;i++){x.beginPath();x.arc(8+i*11+(j%2)*5.5,9+j*11,3.6,0,7);x.fill()}},false);
  const grill=new THREE.MeshStandardMaterial({color:'#2a2f37',metalness:1,roughness:.45,map:perf,bumpMap:perf,bumpScale:.6});
  const S=[-1,1];
  inst(g,rbox(1.25,4.2,1.34,.03),frame,N*2,(d,i)=>d.position.set(S[i%2]*(X+.68),2.1,z0-(i>>1)*step));
  inst(g,box(.05,4,1.2),dark,N*2,(d,i)=>d.position.set(S[i%2]*(X+.05),2.1,z0-(i>>1)*step));
  const rows=19,nb=N*2*rows;
  inst(g,rbox(.1,.155,1.14,.012),blade,nb,(d,i)=>{const r=i%rows,k=(i/rows)|0;d.position.set(S[k%2]*(X-.01+rnd(-.012,.012)),.3+r*.2,z0-(k>>1)*step)});
  inst(g,new THREE.PlaneGeometry(.62,.105),grill,nb,(d,i)=>{const r=i%rows,k=(i/rows)|0,s=S[k%2];d.position.set(s*(X-.075),.3+r*.2,z0-(k>>1)*step-.2*s*-1);d.rotation.y=-s*Math.PI/2});
  inst(g,rbox(.05,.1,.03,.01),metal('#5a616c',.35),nb,(d,i)=>{const r=i%rows,k=(i/rows)|0;d.position.set(S[k%2]*(X-.08),.3+r*.2,z0-(k>>1)*step+.53)});
  // status lights, blinking in the shader
  const nl=nb*5,sd=new Float32Array(nl*2),lg=box(.012,.016,.03);for(let i=0;i<nl;i++){sd[i*2]=rnd();sd[i*2+1]=rnd()}lg.setAttribute('sd',new THREE.InstancedBufferAttribute(sd,2));
  const lm=new THREE.ShaderMaterial({uniforms:{t:{value:0},k:{value:1},a:{value:new THREE.Color(ICE)},b:{value:new THREE.Color(BLUE)}},vertexShader:`attribute vec2 sd;varying vec2 s;varying float d;void main(){s=sd;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);d=-q.z;gl_Position=projectionMatrix*q;}`,fragmentShader:`uniform float t,k;uniform vec3 a,b;varying vec2 s;varying float d;void main(){float on=step(.42,fract(sin(floor(t*(1.+s.x*7.)+s.y*90.)*12.9+s.x*78.)*437.5));on=s.y<.45?1.:on;vec3 c=mix(a,b,step(.7,s.x));gl_FragColor=vec4(c*(.12+on*2.4)*k*exp(-d*.055),1.);}`});
  inst(g,lg,lm,nl,(d,i)=>{const k5=i%5,b=(i/5)|0,r=b%rows,k=(b/rows)|0,s=S[k%2];d.position.set(s*(X-.068),.3+r*.2,z0-(k>>1)*step-s*(.28+k5*.045))});
  // slim vertical light in every third gap
  const strip=glow(ICE,1.5);inst(g,box(.02,3.9,.02),strip,12,(d,i)=>d.position.set(S[i%2]*(X-.03),2.1,z0-step/2-(i>>1)*step*3));
  // ceiling: trays, beams, cables, lamps
  add(g,box(12,.3,40),matte('#050608',.9),0,5.5,-10);inst(g,rbox(7.4,.22,.26,.02),frame,N,(d,i)=>d.position.set(0,4.95,z0-i*step));
  for(const s of S){inst(g,rbox(.05,.14,1.38,.01),metal('#3a4049',.4),N*2,(d,i)=>d.position.set(s*(1.7+(i%2)*.72),4.62,z0-(i>>1)*step));for(let c=0;c<7;c++){const p=[];for(let i=0;i<14;i++)p.push(V(s*(1.8+c*.09)+rnd(-.03,.03),4.62+rnd(.0,.07),z0+2-i*2));add(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),70,.03,6),matte(['#0b0d11','#12151b','#0a1a22'][c%3],.45))}}
  const lamp=glow('#d3f4ff',3.4);inst(g,box(1.5,.03,.09),lamp,8,(d,i)=>d.position.set(0,4.83,z0-1.4-i*step*2));inst(g,rbox(1.7,.09,.2,.02),frame,8,(d,i)=>d.position.set(0,4.9,z0-1.4-i*step*2));
  for(let i=0;i<4;i++)shaft(g,.7,2.2,4.8,'#8fd8ff',.028,0,2.42,z0-1.4-i*step*2-2);
  // floor channel lights and the far door
  for(const s of S){add(g,box(.03,.012,32),glow(ICE,.9),s*2.5,.008,-9);add(g,box(.24,.01,32),metal('#22262d',.5),s*2.5,.002,-9)}
  const e=grp(g,0,0,-18.6);add(e,box(11,6,.4),matte('#07090c',.8),0,2.8,-.3);for(let i=0;i<4;i++)add(e,new THREE.TorusGeometry(1.1+i*.36,.028+.02*(i%2),12,120),i==1?glow('#bfeeff',2.2):metal('#3b424c',.35),0,2.4,.02+i*.02);add(e,cyl(1,1,.1),metal('#1a1e25',.4,{brushed:true}),0,2.4,0,Math.PI/2);flare(e,'#6fd0ff',.5,7,0,2.4,.4);
  const du=dust(g,520,[-3.4,3.4,.2,4.6,-12,6]);
  return{g,lamp,strip,lm,tick(t){lm.uniforms.t.value=t;du.tick(t)},level(k){lamp.color.copy(hdr('#d3f4ff',3.4*k));strip.color.copy(hdr(ICE,1.5*k));lm.uniforms.k.value=.45+.55*k}};
}
