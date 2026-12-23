// Plays the hacking sequence in js/hack.js over the page, then gets out of the way. To turn it off, set PLAY to false.
const PLAY=true;
const q=new URLSearchParams(location.search),again=sessionStorage.getItem('noopening');sessionStorage.removeItem('noopening');
// skipped for people who ask for less motion, for links straight to a section, and in test mode
const on=PLAY&&!again&&!q.has('test')&&location.protocol!=='file:'&&(!location.hash||location.hash==='#home')&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
let opened,send=()=>{},over=false;const done=new Promise(r=>opened=r);
// main.js calls this once the first 3D scene is ready. It resolves when the screen is cut open.
export const curtain=()=>{if(on)send('go');return done};
function finish(){if(over)return;over=true;opened();document.documentElement.classList.remove('playing');document.querySelector('#op')?.remove();removeEventListener('keydown',key,true)}
const key=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;e.stopPropagation();if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();send('skip')}};
if(!on)opened();else{
  const box=document.createElement('div'),b=document.createElement('button');box.id='op';b.textContent='Skip';b.setAttribute('aria-label','Skip the opening');b.onclick=()=>send('skip');document.body.append(box);document.documentElement.classList.add('playing');addEventListener('keydown',key,true);
  const canvas=()=>{box.querySelector('canvas')?.remove();const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');box.replaceChildren(c,b);return c};
  // sharp, but never more pixels than a laptop can redraw every frame
  const dims=()=>{const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio||1,2,Math.sqrt(2.4e6/(w*h)));return[Math.round(w*k),Math.round(h*k)]};
  const event=m=>{if(m==='open'){document.documentElement.classList.add('cut');b.remove();opened()}else if(m==='end')finish()};
  let went=false;const queue=[];send=m=>{if(m==='go')went=true;queue.push(m)};
  const here=async()=>{const{Hack,T}=await import('./hack.js'),c=canvas();[c.width,c.height]=dims();const f=new Hack(c.getContext('2d'));if(went)f.go=true;send=m=>m==='go'?f.go=true:f.skip();addEventListener('resize',()=>{if(over)return;[c.width,c.height]=dims();f.size(c.width,c.height)});let last=0,cut=false;const loop=n=>{if(over)return;const t=f.step(last?(n-last)/1000:0);last=n;if(t>=T.open&&!cut){cut=true;event('open')}if(t>=T.end)return event('end');f.draw();requestAnimationFrame(loop)};requestAnimationFrame(loop)};
  const c=canvas();let w,started=false;
  try{if(!c.transferControlToOffscreen)throw 0;w=new Worker(new URL('./hack.js',import.meta.url),{type:'module'});const o=c.transferControlToOffscreen();[o.width,o.height]=dims();w.onerror=()=>{w.terminate();started?finish():here().catch(finish)};w.onmessage=e=>{if(e.data==='start')started=true;event(e.data);if(e.data==='end')w.terminate()};w.postMessage({canvas:o},[o]);queue.forEach(m=>w.postMessage(m));send=m=>{if(m==='go')went=true;w.postMessage(m)};addEventListener('resize',()=>{if(!over)w.postMessage({size:dims()})})}
  catch{w?.terminate();here().catch(finish)}
  // if the 3D site cannot start, show its message and not the opening
  addEventListener('error',e=>{if(e.error)finish()});addEventListener('unhandledrejection',finish);
}
