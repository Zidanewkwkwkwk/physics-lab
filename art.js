const lime='#c3fa76',white='#e8ebeb',gray='#989e9f';
function canvasKit(el){
 const c=el.getContext('2d');
 function size(){
  const W=el.clientWidth,H=el.clientHeight,d=Math.min(window.devicePixelRatio||1,2);
  if(el.width!==Math.round(W*d)||el.height!==Math.round(H*d)){
   el.width=Math.round(W*d);el.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);
  }
  c.clearRect(0,0,W,H);return [W,H];
 }
 function path(pts,stroke=gray,w=1,fill='',dash=[]){
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.setLineDash(dash);c.strokeStyle=stroke;c.lineWidth=w;c.stroke();c.setLineDash([])}
 }
 function dot([x,y],r,col=lime){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();
 }
 function label(s,[x,y],col=gray,align='center'){
  c.font='12px Consolas,monospace';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y);
 }
 return {c,size,path,dot,label};
}
function series(n,f){return Array.from({length:n+1},(_,i)=>f(i/n,i))}
function heroArt(el,button){
 const {size,path,dot}=canvasKit(el);
 let t=0,last=0,id,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true;
 function draw(){
  const [w,h]=size(),s=Math.min(w/600,h/370);
  if(!s)return;
  function surface(u,v){
   const r=Math.hypot(u+.1,v+.22);
   const y=88*Math.cos(5.75*r-t)*Math.exp(-.88*r*r)+18*Math.sin(u*3+1.4*v-t);
   return [w/2+s*(190*u+100*v),h*.47+s*(81*v-42*u-y)];
  }
  for(const x of [10,w-10])for(const y of [14,h-14]){
   path([[x-4,y],[x+4,y]],'#565958');path([[x,y-4],[x,y+4]],'#565958');
  }
  // Paint opaque strips from the back so hidden portions stay hidden.
  let back;
  for(let j=0;j<=44;j++){
   const v=j/22-1,row=series(60,k=>surface(2*k-1,v));
   if(back){
    path([...row,...back.slice().reverse()],null,0,'#090a0a');
    crossties(back,row);
   }
   path(row,j===21?lime:'#b2b8b6',j===21?2.2:.72);
   if(j===21){const p=surface(.8*Math.sin(t*.68),v);dot(p,8,'#090a0a');dot(p,5.6,lime)}
   back=row;
  }
  function crossties(a,b){
   for(let k=0;k<a.length;k++)path([a[k],b[k]],'#838a89',.65)
  }
 }
 function tick(now){
  if(now-last>32){t+=Math.min(80,now-last)/1250;last=now;draw()}
  if(playing&&visible)id=requestAnimationFrame(tick)
 }
 function start(){
  cancelAnimationFrame(id);draw();
  button.innerHTML=icon(playing?'pause':'play');
  button.setAttribute('aria-label',playing?'Jeda animasi':'Putar animasi');
  if(playing&&visible)id=requestAnimationFrame(tick);
 }
 button.onclick=()=>{playing=!playing;start()};
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()});
 observer.observe(el);const resize=new ResizeObserver(draw);resize.observe(el);start();
 return ()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(id)};
}
// Topic illustrations use a shared 200 × 96 drawing area.
function sketch(i){
 const ticks=(n,x,y,d)=>series(n,(_,i)=>'M'+(x+i*d)+' '+y+'v'+(i%5?5:10)).join('');
 const art=[
 '<path d="M24 30H177V49H24ZM32 30V16L41 22V30M32 49V80L43 70V49M77 49V70L88 80V49M77 30V22L88 16V30M91 49H137V60H91Z"/><path class="bright" d="'+ticks(25,38,30,5)+ticks(9,94,49,4.5)+'M48 67H72M53 63L48 67L53 71M67 63L72 67L67 71"/>',
 '<path d="M49 81V13M40 72H165M49 72L129 48L121 47M129 48L123 54M49 72L75 34L68 38M75 34L74 42"/><path stroke-dasharray="3 4" d="M75 34L155 10L129 48"/><path class="bright" d="M49 72L155 10L143 11M155 10L149 21"/><circle cx="49" cy="72" r="2"/>',
 '<path d="M14 70H186M19 76H178M32 50H60M14 40H52M45 30H73"/><g class="bright"><path d="M80 59V33L97 23H131L149 38L168 42V59H155M137 59H111M93 59H80M88 38H149M115 24V38"/><circle cx="102" cy="59" r="9"/><circle cx="146" cy="59" r="9"/></g>',
 '<path d="M14 76H186M27 82V12M27 76L57 22M27 76Q94 -44 171 76" stroke-dasharray="4 4"/><path class="bright" d="M27 76Q62 14 97 16M56 32L57 22L48 27"/><circle cx="97" cy="16" r="5" fill="#c3fa76"/><path d="M97 23V76" stroke-dasharray="2 4"/>',
 '<path d="M27 73H174M66 73V28H112V73M66 28L82 15H128V60L112 73M112 28L128 15M64 52H33L39 47M33 52L39 57"/><path class="bright" d="M90 50H174L165 44M174 50L165 56"/>',
 '<path d="M20 77H182M31 12V77M36 12H25M31 12Q128 12 151 77" stroke-dasharray="4 4"/><path class="bright" d="M46 12Q76 12 101 25M122 38Q142 55 151 77"/><circle cx="111" cy="31" r="11" fill="#c3fa76"/>',
 '<circle cx="67" cy="55" r="22"/><circle cx="131" cy="63" r="14" class="bright"/><path d="M19 77H182M18 48H36M27 59H36M158 65H177M158 57H168"/><path class="bright" d="M44 20H94L86 15M94 20L86 25M144 33H114L122 28M114 33L122 38"/>',
 '<path stroke-dasharray="3 4" d="M16 48H186M37 16V80M121 16V80"/><path class="bright" d="M16 48Q37 -16 58 48T100 48T142 48T184 48"/><circle cx="121" cy="16" r="4" fill="#c3fa76"/>'
 ];
 return '<svg class="sketch" aria-hidden="true" viewBox="0 0 200 96">'+art[i]+'</svg>';
}
function drawLab(kit,i,p,state,camera,t){
 const {c,size,path,dot,label}=kit,[w,h]=size(),cx=w/2,cy=h/2;
 if(!w||!h)return;
 const faint='#2b2f30',dash=[4,5],S=Math.min(w/340,h/245);
 function arrow(a,b,col){
  const dx=b[0]-a[0],dy=b[1]-a[1],r=Math.atan2(dy,dx);
  if(Math.hypot(dx,dy)<1)return;
  path([a,b],col,2);
  path([1,-1].flatMap(k=>[b,[b[0]-9*Math.cos(r+k*.45),b[1]-9*Math.sin(r+k*.45)],b]),col,2)
 }
 if(i===0){
  const {a,b,n,k}=state,unit=Math.min((w-38)/13,38),start=cx-5*unit;
  function scale(x,y,dir,step,count,active,base,freq){
   path([[x,y],[x+count*step,y]],gray);
   for(let j=0;j<=count;j++){
    const X=x+j*step,col=j===active?lime:white;
    path([[X,y],[X,y+dir*(j%freq?10:18)]],col,j===active?2:1);
    if((dir===-1 ? j%2===1 : (!(j%freq)&&Math.abs(j-active)>1))||j===active)label(base+j,[X,y+dir*30+4],col)
   }
  }
  label('Jangka sorong  ·  mm',[cx,cy-98],white);
  scale(start-unit,cy-53,-1,unit,13,n+1,a-1,2);
  scale(start+n*unit*.1,cy-50,1,.9*unit,10,n,0,5);
  label('Mikrometer  ·  mm',[cx,cy+19],white);
  const x=cx+unit,y=cy+69;
  path([[x-6*unit,y],[x+unit,y]],lime);
  for(let j=0;j<=Math.min(5,b*2);j++){
   const X=x-unit*(j+k/50);
   path([[X,y],[X,y+(j%2?12:-14)]],white);
   if(!(j%2))label(fmt(b-j/2),[X,y-21],white)
  }
  path([[x,y-40],[x,y+40]],gray);
  for(let j=-2;j<=2;j++){
   path([[x,y-j*17],[x+unit,y-j*17]],j?gray:lime);
   label((k+j+50)%50,[x+unit+17,y-j*17+4],j?gray:lime)
  }
  return
 }
 const [az,tilt,zoom]=camera,sc=S*zoom;
 function P(x,y=0,z=0){
  return [cx+sc*(x*Math.cos(az)-z*Math.sin(az)),cy+sc*((x*Math.sin(az)+z*Math.cos(az))*Math.sin(tilt)-y*Math.cos(tilt))];
 }
 const floor=i===3||i===5?-76:i===1||i===7?0:-22;
 for(let k=-8;k<=8;k++){
  path([P(k*20,floor,-80),P(k*20,floor,80)],faint);
  if(Math.abs(k)<=4)path([P(-160,floor,k*20),P(160,floor,k*20)],faint);
 }
 path([P(-150,floor),P(150,floor)],'#747a79');
 const s=state;
 if(i===1){
  const mul=95/Math.max(8,p[0],p[2],s.values[0]);
  const A=P(mul*s.u,mul*s.v),B=P(mul*s.w,mul*s.z),R=P(mul*s.x,mul*s.y);
  path([P(0,-110),P(0,110)],'#545758');
  path([A,R,B],gray,1,'',dash);
  arrow(P(0),A,white);arrow(P(0),B,'#a2b8e0');arrow(P(0),R,lime);
  [A,B,R].forEach(([x,y],j)=>label('ABR'[j],[x+(j===0?-12:10),y+(j===2?17:-8)],[white,'#a2b8e0',lime][j]));
  dot(P(0),3,white)
 }
 if(i===2||i===4){
  // Fit the complete path once per parameter set, never the current position.
  const end=models[i].run(p,s.duration).x,start=Math.min(0,end);
  const peak=i===2&&p[1]<0&&-p[0]/p[1]<6?-(p[0]**2)/(2*p[1]):0;
  const extent=Math.max(end,peak)-start;
  const travel=i===4?176:238;
  const scale=travel/Math.max(1,extent);
  const x=(s.x-start-extent/2)*scale;
  const verts=(z)=>[[x-17,-22],[x+17,-22],[x+17,12],[x-17,12],[x-17,-22]].map(([a,b])=>P(a,b,z));
  const a=verts(15),b=verts(-15);
  path(b,gray,1,'#181a18');path([a[1],b[1],b[2],a[2],a[1]],lime,1,'#293126');
  path([a[2],b[2],b[3],a[3],a[2]],lime,1,'#394334');path(a,lime,1.5,'#21251e');
  if(i===4){
   const factor=66/Math.max(20,p[1]);
   arrow(P(x,30),P(x+p[1]*factor,30),lime);
   arrow(P(x,-37),P(x-s.values[1]*factor,-37),white);
  }
 }
 if(i===3){
  const mul=Math.min(268/s.R,153/s.H),pos=u=>P(s.R*mul*(u-.5),floor+4*mul*s.H*u*(1-u));
  path(series(90,pos),gray,1,'',dash);
  path(series(80,k=>pos(k*t/s.duration)),lime,2);
  dot(pos(t/s.duration),7*sc,white);
  const [x,y]=pos(.5);label(fmt(s.H)+' m',[x,y-16]);
 }
 if(i===5){
  const ball=P(-59,floor+151*s.y/p[1]);
  path([P(-59,floor),P(-59,75)],gray,1,'',dash);dot(ball,10*sc,lime);
  [0,1].forEach(j=>{
   const x=48+48*j;
   path([P(x,floor),P(x,floor+151)],faint,18*sc);
   path([P(x,floor),P(x,floor+151*s.values[j]/s.values[2])],j?white:lime,18*sc);
   label(j?'Ek':'Ep',P(x,-99))
  })
 }
 if(i===6){
  const e=models[i].run(p,s.duration),r=113/Math.max(4,Math.abs(e.x),Math.abs(e.z),isFinite(s.hit)?Math.abs(p[1]*s.hit-4):0);
  // The two model positions track the contact faces. Use equal radii on
  // the same axis so even unequal masses touch exactly at impact.
  const a=14,dx=Math.cos(az),dy=Math.sin(az)*Math.sin(tilt),unit=Math.hypot(dx,dy);
  function center(x,side){
   const [X,Y]=P(x*r,floor+a);
   return [X+side*a*sc*dx/unit,Y+side*a*sc*dy/unit]
  }
  dot(center(s.x,-1),a*sc,lime);dot(center(s.z,1),a*sc,white);
  label(!isFinite(s.hit)?'Tidak bertumbukan':t<s.hit?'Sebelum tumbukan':'Sesudah tumbukan',[cx,26])
 }
 if(i===7){
  path(series(250,k=>P(300*k-150,42*s.wave(10*k-5))),white,1.8);
  path([P(0,-95),P(0,95)],gray,1,'',dash);dot(P(0,42*s.wave(0)),6*sc,lime)
 }
}
function graph(kit,m,p,t,duration){
 const {size,path,label,dot}=kit,[w,h]=size(),j=m.plot;
 const ys=series(160,k=>m.run(p,k*duration).values[j]);
 const min=Math.min(0,...ys),max=Math.max(0,...ys),Y=y=>h-24-(h-54)*(y-min)/(max-min||1);
 const pts=ys.map((y,i)=>[12+(w-24)*i/160,Y(y)]);
 // Instantaneous impact has a velocity jump with no intermediate speeds.
 const hit=m.run(p,0).hit;
 if(Number.isFinite(hit)){
  const x=12+(w-24)*hit/duration;
  pts.splice(1,pts.length-2,[x,Y(ys[0])],[x,Y(ys[ys.length-1])]);
 }
 path([[12,Y(0)],[w-12,Y(0)]],'#565959');
 path(pts,gray,1.2);
 const x=12+(w-24)*t/duration;
 path([[x,26],[x,h-20]],'#575c5c',1,'',[2,3]);
 dot([x,Y(m.run(p,t).values[j])],4);
 label(m.metrics[j].replace('|',' · '),[12,15],white,'left');label('0 s',[12,h-5],gray,'left');label(fmt(duration)+' s',[w-12,h-5],gray,'right')
}


