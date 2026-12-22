import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
export {THREE, mergeGeometries, mergeVertices};
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
export const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}, damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
let seed=9;export const rnd=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
export const ICE='#7ff5dc', BLUE='#3f7dff';
export const hdr=(c,i)=>new THREE.Color(c).multiplyScalar(i), glow=(c=ICE,i=2)=>new THREE.MeshBasicMaterial({color:hdr(c,i)});

/* ---- surface textures: smudges, scratches and brushing make metal read as metal ---- */
export function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const wrap=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t};
const smudge=canvasTex(1024,1024,(x,w,h)=>{x.fillStyle='#909090';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){const r=rnd(20,150),a=rnd(w),b=rnd(h),v=rnd()<.5?255:0,g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${v},${v},${v},${rnd(.05,.17)})`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}for(let i=0;i<260;i++){x.strokeStyle=`rgba(${rnd()<.6?255:30},255,255,${rnd(.04,.16)})`;x.lineWidth=rnd(.4,1.3);const a=rnd(w),b=rnd(h),q=rnd(TAU),l=rnd(20,190);x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(q)*l,b+Math.sin(q)*l);x.stroke()}for(let i=0;i<22000;i++){const v=rnd()<.5?0:255;x.fillStyle=`rgba(${v},${v},${v},.07)`;x.fillRect(rnd(w),rnd(h),1.5,1.5)}},false);
const brush=canvasTex(512,1024,(x,w,h)=>{x.fillStyle='#8a8a8a';x.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=rnd()<.5?0:255;x.fillStyle=`rgba(${v},${v},${v},${rnd(.03,.14)})`;x.fillRect(rnd(-200,w),rnd(h),rnd(60,520),rnd(.5,1.6))}},false);
export const metal=(c='#23262c',r=.5,o={})=>{const{rep=1,brushed,...m}=o,t=wrap((brushed?brush:smudge).clone(),rep,rep);t.needsUpdate=true;return new THREE.MeshStandardMaterial({color:c,metalness:1,roughness:r*1.7,roughnessMap:t,bumpMap:t,bumpScale:brushed?.15:.08,...m})};
export const matte=(c='#0c0e12',r=.8,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.1,...o});

/* ---- geometry helpers ---- */
export const rbox=(w,h,d,r=.02,s=2)=>new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01)), box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), cyl=(a,b,h,n=64,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o);
export function slab(w,d,h,r,bev=.012,seg=10){const s=new THREE.Shape(),x=w/2-bev,y=d/2-bev;r=Math.min(r,x,y);s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);const g=new THREE.ExtrudeGeometry(s,{depth:h-bev*2,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:seg});g.translate(0,0,-h/2+bev);g.rotateX(-Math.PI/2);return g}
export const lathe=(p,n=128)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
export function add(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);const lit=!m.isMeshBasicMaterial&&!m.isShaderMaterial;o.castShadow=lit;o.receiveShadow=lit;p.add(o);return o}
export const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
export function inst(p,g,m,n,f){const o=new THREE.InstancedMesh(g,m,n),d=new THREE.Object3D();for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);f(d,i,o);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.castShadow=o.receiveShadow=!m.isMeshBasicMaterial&&!m.isShaderMaterial;p.add(o);return o}
export function rod(p,a,b,r,m,n=12){const o=add(p,cyl(r,r,a.distanceTo(b),n),m);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}

export const NOISE=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;

/* ---- light shaft: additive cone that fades at its edges ---- */
export function shaft(p,top,bot,h,c,i,x,y,z){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:hdr(c,i)}},vertexShader:`varying vec3 n,w;varying float k;void main(){k=uv.y;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 n,w;varying float k;uniform vec3 c;void main(){vec3 e=normalize(cameraPosition-w);float f=pow(abs(dot(normalize(n),e)),2.4);gl_FragColor=vec4(c*f*k*k,1.);}`});return add(p,cyl(top,bot,h,64,true),m,x,y,z)}
/* ---- soft round glow ---- */
const soft=canvasTex(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffff70');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});
export function flare(p,c,i,s,x,y,z){const o=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:hdr(c,i),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));o.position.set(x,y,z);o.scale.setScalar(s);p.add(o);return o}
/* ---- drifting dust ---- */
export function dust(p,n,b,size=.02,c='#a8d8e8'){const a=[],s=[];for(let i=0;i<n;i++){a.push(rnd(b[0],b[1]),rnd(b[2],b[3]),rnd(b[4],b[5]));s.push(rnd())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('s',new THREE.Float32BufferAttribute(s,1));const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},c:{value:hdr(c,.5)},z:{value:size}},vertexShader:`attribute float s;uniform float t,z;varying float a;void main(){vec3 p=position+vec3(sin(t*.2+s*40.)*.3,sin(t*.13+s*70.)*.3,cos(t*.17+s*90.)*.3);vec4 q=modelViewMatrix*vec4(p,1.);a=(.3+.7*s)*smoothstep(.2,1.4,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=clamp(z*(.4+s)*900./-q.z,1.,14.);}`,fragmentShader:`uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*smoothstep(.5,.0,d),1.);}`});const o=new THREE.Points(g,m);o.frustumCulled=false;p.add(o);o.tick=t=>m.uniforms.t.value=t;return o}

/* ---- polished floor: a blurred real reflection broken up by wear ---- */
export function floor(scene,fogC){const f=new Reflector(new THREE.PlaneGeometry(90,90),{textureWidth:1024,textureHeight:576,clipBias:.002,multisample:0,shader:{name:'floor',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uS:{value:smudge.clone()},uFog:{value:fogC},uD:{value:.03},uK:{value:.85},uGrid:{value:1}},
 vertexShader:`uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D tDiffuse,uS;uniform vec3 uFog;uniform float uD,uK,uGrid;varying vec4 q;varying vec3 w;float r2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
 void main(){vec2 uv=q.xy/q.w;float s=texture2D(uS,w.xz*.11).g,s2=texture2D(uS,w.xz*.53).g;float rough=mix(.004,.03,smoothstep(.35,.75,s));vec2 g=abs(fract(w.xz/2.4)-.5);float seam=smoothstep(.494,.4985,max(g.x,g.y))*uGrid;uv+=(s2-.55)*.006;
 vec3 c=vec3(0.);float j=r2(gl_FragCoord.xy);for(int i=0;i<10;i++){float a=(float(i)+j)*2.4,r=sqrt((float(i)+j)/10.);c+=min(texture2D(tDiffuse,uv+vec2(cos(a)*.6,sin(a)*1.9)*r*rough).rgb,vec3(5.));}c/=10.;
 vec3 e=normalize(cameraPosition-w);float fr=.16+.84*pow(1.-max(e.y,0.),3.);vec3 col=c*fr*uK*(1.-.35*smoothstep(.45,.8,s))*(1.-seam*.8)+vec3(.004,.006,.009)*(1.-seam);float d=length(cameraPosition-w);float fg=1.-exp(-uD*uD*d*d);gl_FragColor=vec4(mix(col,uFog,fg),1.);}`}});f.rotation.x=-Math.PI/2;f.material.uniforms.uS.value.wrapS=f.material.uniforms.uS.value.wrapT=THREE.RepeatWrapping;f.material.uniforms.uS.value.needsUpdate=true;scene.add(f);return f}

export const font=(px,w=800,st='extra-condensed')=>x=>{x.font=`${w} ${st} ${px}px Archivo, "Arial Narrow", sans-serif`};
export function text(x,s,a,b,px,c='#fff',al='left',w=800,st){font(px,w,st)(x);x.textAlign=al;x.fillStyle=c;x.fillText(s,a,b)}
export function fit(x,s,max,px,w=800,st){font(px,w,st)(x);const m=x.measureText(s).width;return m>max?px*max/m:px}
export const mark=(x,a,b,h,c)=>{x.fillStyle=c;for(let i=0;i<3;i++){const o=a+i*h*.42;x.beginPath();x.moveTo(o,b+h);x.lineTo(o+h*.4,b);x.lineTo(o+h*.66,b);x.lineTo(o+h*.26,b+h);x.fill()}};
/* ---- pictures load off the main thread, three at a time, sized for the GPU ---- */
let busy=0;const wait=[];const next=()=>{busy--;wait.shift()?.()};
export async function loadTex(url,max=1024){if(busy>=3)await new Promise(r=>wait.push(r));busy++;try{const b=await(await fetch(url)).blob();let i=await createImageBitmap(b);const i0=i.width,a=i.width/i.height,k=Math.min(1,max/Math.max(i.width,i.height));i.close();i=await createImageBitmap(b,{imageOrientation:'flipY',resizeWidth:Math.max(1,Math.round(k*i0)),resizeQuality:'high'});const t=new THREE.Texture(i);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return[t,a]}finally{next()}}
