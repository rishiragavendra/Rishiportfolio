// A quiet studio: his portrait in front of a wall of brushed metal fins that turn slowly and catch the light.
import {THREE,V,ss,damp,hdr,metal,matte,rbox,add,grp,dust,flare} from './kit.js';
export default function(scene){
  const g=grp(scene),N=84,R=9.5,CZ=3.6,ARC=2.5;
  // the wall behind the fins, and the fins themselves on a gentle curve
  add(g,new THREE.CylinderGeometry(R+.55,R+.55,12,96,1,true,Math.PI-1.5,3),matte('#0b1013',.95,{side:THREE.BackSide}),0,2.6,CZ);
  const fin=new THREE.InstancedMesh(rbox(.3,9.6,.035,.012),metal('#5b666d',.5,{brushed:true}),N),d=new THREE.Object3D(),turn=new Float32Array(N);fin.castShadow=fin.receiveShadow=true;fin.frustumCulled=false;g.add(fin);
  const place=(t,px,calm)=>{for(let i=0;i<N;i++){const u=i/(N-1)-.5,a=Math.PI+u*ARC,w=calm?.35:Math.sin(t*.34-i*.13)*.42+Math.sin(t*.19+i*.05)*.2,near=Math.exp(-Math.pow((u-px*.3)*7,2))*.5;turn[i]=.62+w+near;d.position.set(-Math.sin(a)*R,2.6,CZ+Math.cos(a)*R);d.rotation.set(0,-u*ARC+turn[i],0);d.updateMatrix();fin.setMatrixAt(i,d.matrix)}fin.instanceMatrix.needsUpdate=true};place(0,0,false);
  flare(g,'#5d7681',.4,10,.2,2.5,-3.2);
  // the portrait: a still, clean photo. Nothing animates on it or passes in front of it.
  const HH=4.05,WW=HH*.8,fu={m:{value:null},on:{value:0}};
  const face=add(g,new THREE.PlaneGeometry(WW,HH),new THREE.ShaderMaterial({uniforms:fu,transparent:true,depthWrite:false,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D m;uniform float on;varying vec2 u;void main(){vec4 x=texture2D(m,u);gl_FragColor=vec4(pow(x.rgb,vec3(1.95))*.92,x.a*on*smoothstep(0.,.05,u.y));}`}),0,1.62,0);face.renderOrder=5;
  const img=new Image();img.onload=()=>{const tx=new THREE.Texture(img);tx.anisotropy=8;tx.needsUpdate=true;fu.m.value=tx;fu.on.value=1};img.src='assets/rishi-cutout.png';
  const du=dust(g,70,[-5,5,.4,5,-4,.5],.012);let mx=0;
  return{name:'about',root:g,floor:false,fog:['#04080a',.035],port:[1.42,3.5],picks:[],tags:false,
    pose:{enter:[V(-1.1,2.35,7.4),V(0,2.05,0)],view:[V(.25,2.12,6.1),V(0,2.02,0)],exit:[V(.9,2.2,5),V(.2,2.05,0)]},fov:35,shift:[-.235,0],
    lights:{key:[[6.4,3.4,3.4],[-1.4,2.2,-5],'#f2f5f7',170,.85],rim:[[-6.6,2.6,2.4],[1.5,2.4,-5.4],'#a8c9d2',130,.85],p:[[[0,2.2,-2.4],'#b8cdd4',10,8],[[-4,1.6,-2.2],'#c9dbe4',7,7],[[5,.8,-2],'#5f8fb0',8,8]]},
    enter(){},leave(){},click:()=>null,
    tick(t,dt,x){du.tick(t);mx=damp(mx,x.calm?0:x.px,1.6,dt);place(t,mx,x.calm)}};
}
