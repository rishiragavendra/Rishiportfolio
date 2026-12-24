// The keyboard on Skills: 32 keys, one per tool. Drawn as a handful of instanced meshes, so it costs less than the ring.
import {THREE,V,ICE,ss,lerp,damp,clamp,hdr,glow,metal,rbox,box,add,grp,canvasTex,loadTex} from './kit.js';
import {TOOLS} from './content.js';
const C=8,R=Math.ceil(TOOLS.length/C),P=1.15,TOP=.452;
export function keyboard(parent){
  const root=grp(parent,.2,1.75,-.85),g=grp(root),n=TOOLS.length,W=C*P+.3,D=R*P+.3;root.rotation.set(.84,-.07,0);root.scale.setScalar(.545);root.visible=false;
  // the deck, its lit edge, and a dark sheet behind so the keys stand clear of the hall
  add(g,rbox(W,.34,D,.12,5),metal('#11161b',.5,{rep:2}),0,-.3,0);const edge=glow(ICE,1.7);for(const s of[-1,1]){add(g,box(W-.2,.03,.03),edge,0,-.12,s*D/2);add(g,box(.03,.03,D-.2),edge,s*W/2,-.12,0)}
  const veil=add(parent,new THREE.PlaneGeometry(16,10),new THREE.MeshBasicMaterial({color:'#01060a',transparent:true,opacity:0,depthWrite:false}),0,3,-3.7);
  const outline=(a,r)=>{const q=new THREE.Shape();q.moveTo(-a+r,-a);q.lineTo(a-r,-a);q.quadraticCurveTo(a,-a,a,-a+r);q.lineTo(a,a-r);q.quadraticCurveTo(a,a,a-r,a);q.lineTo(-a+r,a);q.quadraticCurveTo(-a,a,-a,a-r);q.lineTo(-a,-a+r);q.quadraticCurveTo(-a,-a,-a+r,-a);return q};
  const cap=new THREE.ExtrudeGeometry(outline(.48,.16),{depth:.4,bevelEnabled:true,bevelSize:.035,bevelThickness:.05,bevelSegments:4,curveSegments:7});{const p=cap.attributes.position;for(let i=0;i<p.count;i++){const f=1-ss(0,.45,p.getZ(i))*.13;p.setX(i,p.getX(i)*f);p.setY(i,p.getY(i)*f)}cap.rotateX(-Math.PI/2);cap.computeVertexNormals()}
  const o=outline(.402,.14);o.holes.push(outline(.387,.13));const rim=new THREE.ShapeGeometry(o,8);rim.rotateX(-Math.PI/2);
  const pool=canvasTex(128,128,x=>{const m=x.createImageData(128,128);for(let j=0;j<128;j++)for(let i=0;i<128;i++){const a=Math.max(Math.abs(i-63.5)/63.5-.6,0),b=Math.max(Math.abs(j-63.5)/63.5-.6,0),v=255*Math.pow(1-Math.min(1,Math.hypot(a,b)/.4),1.7),k=(j*128+i)*4;m.data[k]=m.data[k+1]=m.data[k+2]=v;m.data[k+3]=255}x.putImageData(m,0,0)},false);
  const im=(geo,mat,order=0)=>{const m=new THREE.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.renderOrder=order;for(let i=0;i<n;i++)m.setColorAt(i,new THREE.Color(1,1,1));g.add(m);return m},lit={blending:THREE.AdditiveBlending,transparent:true,depthWrite:false};
  const caps=im(cap,new THREE.MeshPhysicalMaterial({color:'#0f151a',roughness:.5,metalness:.05,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.35}));caps.castShadow=caps.receiveShadow=true;
  const pools=im(new THREE.PlaneGeometry(P*1.26,P*1.26).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:pool,...lit}),1),rims=im(rim,new THREE.MeshBasicMaterial({color:'#fff'}));
  // each logo is one cell of the picture. Black in the picture adds nothing, so no cut-out is needed
  const face=new THREE.PlaneGeometry(.86,.86).rotateX(-Math.PI/2),at=new Float32Array(n*2);for(let i=0;i<n;i++){at[i*2]=(i%C)/C;at[i*2+1]=1-((i/C|0)+1)/R}face.setAttribute('cell',new THREE.InstancedBufferAttribute(at,2));
  const mat=new THREE.MeshBasicMaterial({color:'#000',...lit});mat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 cell;').replace('#include <uv_vertex>',`#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv=(uv*.96+.02)*vec2(${(1/C).toFixed(5)},${(1/R).toFixed(5)})+cell;\n#endif`)};mat.map=canvasTex(4,4,x=>{x.fillStyle='#000';x.fillRect(0,0,4,4)});
  loadTex('assets/keys.jpg',2048).then(([t])=>{t.anisotropy=8;mat.map=t;mat.color.set('#fff');mat.needsUpdate=true}).catch(()=>{});const logos=im(face,mat,2);
  const picks=[],K=TOOLS.map((t,i)=>{const x=(i%C-(C-1)/2)*P,z=((i/C|0)-(R-1)/2)*P,k=add(g,box(P,.6,P),new THREE.MeshBasicMaterial({visible:false}),x,.2,z);picks.push([k,i]);return{x,z,c:new THREE.Color(t.glow),y:0,h:0,p:0,s:0}}),ice=new THREE.Color(ICE),d=new THREE.Object3D(),col=new THREE.Color();
  let sel=0,on=0,open=false,acc=0,last=0,zt=0,tilt=0;
  const put=(m,i,y,s)=>{d.position.set(K[i].x,y,K[i].z);d.scale.setScalar(s);d.updateMatrix();m.setMatrixAt(i,d.matrix)};
  const pick=j=>{sel=j;K[j].p=1};
  return{picks,pick,
    open(calm){open=true;on=calm?9:0;sel=0;acc=0;K.forEach(k=>{k.s=0;k.y=0;k.p=0});root.visible=true},close(){open=false},press(i){K[i].p=1},
    // one notch is one key; a trackpad's many small steps add up
    spin(v,cb){const n0=performance.now();if(n0-last>260||acc*v<0)acc=0;last=n0;let s=0;if(Math.abs(v)>=90&&n0-zt>45){s=Math.sign(v)*Math.max(1,Math.round(Math.abs(v)/112))}else{acc+=Math.abs(v)>=90?v*.4:v;if(Math.abs(acc)>=60)s=Math.sign(acc)}if(s){acc=0;zt=n0;pick(((sel+s)%n+n)%n);cb(sel)}},
    tick(t,dt,x,lift){veil.material.opacity=lift*.62;veil.visible=lift>.02;if(!root.visible)return;on+=dt;const tall=x.W<=760||x.W/x.H<1;root.scale.setScalar(tall?.355:.545);root.position.x=tall?0:.2;
      const out=ss(0,.6,x.out);let live=false;
      tilt=x.drag&&open?clamp(tilt+x.dx*.0022,-.4,.4):damp(tilt,0,3.5,dt);root.rotation.set(.84-(open?x.py*.03:0),-.07+tilt+(x.calm?0:x.px*.035),0);
      const up=open?1-Math.pow(1-ss(0,.8,on),3):lift;root.position.y=lerp(.5,1.75,up)-out*.4;edge.color.copy(hdr(ICE,1.7*up*(1-out)+.05));
      for(let i=0;i<n;i++){const k=K[i],h=open&&x.hit&&x.hit.id===i&&!x.drag,a=i===sel;
        // keys pop up in a wave from the top left, and drop again when you leave
        const w=((i%C)+(i/C|0))*.045,s=(open?ss(.15+w,.5+w,on):damp(k.s,0,16,dt))*(1-out);k.s=s;if(s>.01)live=true;
        k.h=damp(k.h,a?1:h?.6:0,9,dt);k.p=damp(k.p,0,7,dt);k.y=k.h*.13-k.p*.2;const y=k.y-(1-s)*.35,z=Math.max(.001,s);
        put(caps,i,y,z);put(rims,i,y+TOP*z+.004,z);put(logos,i,y+TOP*z+.006,z);put(pools,i,-.115,1);
        rims.setColorAt(i,col.copy(ice).multiplyScalar(.5).lerp(new THREE.Color(k.c.r*2.8,k.c.g*2.8,k.c.b*2.8),a?k.h:k.h*.8).multiplyScalar(s));
        pools.setColorAt(i,col.copy(ice).multiplyScalar(.4).lerp(new THREE.Color(k.c.r*1.9,k.c.g*1.9,k.c.b*1.9),k.h).multiplyScalar(s*s));
        logos.setColorAt(i,col.setScalar((1+k.h*.4)*s))}
      for(const m of[caps,rims,logos,pools]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
      if(!open&&!live&&lift<.05)root.visible=false}};
}
