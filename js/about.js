// The way into About: a glide down the server hall. The page itself (css: #s-about) swings shut over it like two doors.
import {THREE,V,grp,flare} from './kit.js';
export default function(scene,hall){
  const g=grp(scene);flare(g,'#2b8f8a',.35,6,0,2.4,-9);
  return{name:'about',root:g,floor:true,grid:1,fog:['#02070b',.045],picks:[],tags:false,uiAt:.75,outTime:1,covered:true,glide:.25,
    pose:{enter:[V(0,2.3,9.5),V(0,2.2,-8)],view:[V(0,2.1,-3.5),V(0,2.2,-14)],exit:[V(0,2.1,-10),V(0,2.2,-20)]},fov:44,shift:[0,0],
    lights:{key:[[0,4.6,2],[0,0,-3],'#dcefff',90,.9],rim:[[0,4.6,-6],[0,0,-9],'#a4efe6',90,.9],p:[[[-2.6,1.4,0],'#3f7dff',9,8],[[2.6,1.4,-3],'#7ff5dc',7,8],[[0,1.4,-8],'#3f7dff',9,9]]},
    enter(){hall.g.visible=true;hall.level(1)},leave(){hall.g.visible=false},click:()=>null,tick(t){hall.tick(t)}};
}
