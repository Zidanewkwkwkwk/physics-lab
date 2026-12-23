// SI except for instrument readings (mm) and the input angles (degrees).
const rad = a => a*Math.PI/180;
const models = [
 {
  inputs:[['Rahang jangka sorong','mm',5,45,.1,18.4],['Bukaan mikrometer','mm',1,20,.01,7.35]],
  run([x,y]){
   const a=Math.floor(x),b=Math.floor(2*y)/2,n=Math.round(10*(x-a)),k=Math.round(100*(y-b));
   return {a,b,n,k,values:[x,y,n,k]};
  },
  metrics:['Jangka sorong|mm','Mikrometer|mm','Garis nonius|','Garis putar|'],
  target:[0,0,.01]
 },
 {
  inputs:[['Besar A','N',1,12,.5,6],['Sudut A','°',0,360,5,25],['Besar B','N',1,12,.5,5],['Sudut B','°',0,360,5,110]],
  run([a,r,b,s]){
   const u=a*Math.cos(rad(r)),v=a*Math.sin(rad(r)),w=b*Math.cos(rad(s)),z=b*Math.sin(rad(s));
   const x=u+w,y=v+z,R=Math.hypot(x,y);
   return {u,v,w,z,x,y,values:[R,x,y,R<1e-9?null:(Math.atan2(y,x)*180/Math.PI+360)%360]};
  },
  metrics:['Resultan|N','Komponen x|N','Komponen y|N','Arah|°'],
  target:[0,3,.3]
 },
 {
  inputs:[['Kecepatan awal','m/s',0,20,.5,5],['Percepatan','m/s²',-4,8,.5,2]],
  run([u,a],t){
   const x=u*t+a*t*t/2,v=u+a*t;
   return {duration:6,x,values:[x,v,a,u*6+18*a]};
  },
  metrics:['Posisi|m','Kecepatan|m/s','Percepatan|m/s²','Posisi pada 6 s|m'],plot:0,target:[3,1,.1]
 },
 {
  inputs:[['Kelajuan awal','m/s',8,30,1,18],['Sudut elevasi','°',15,80,1,45],['Gravitasi','m/s²',4,20,.1,9.8]],
  run([u,r,g],t){
   const vx=u*Math.cos(rad(r)),vy=u*Math.sin(rad(r)),duration=2*vy/g;
   const x=vx*t,y=Math.max(0,vy*t-g*t*t/2),R=vx*duration,H=vy*vy/(2*g);
   return {duration,x,y,R,H,values:[x,y,H,R]};
  },
  metrics:['Posisi x|m','Tinggi|m','Puncak|m','Jangkauan|m'],plot:1,target:[3,0,.5]
 },
 {
  inputs:[['Massa balok','kg',1,20,.5,5],['Gaya dorong','N',0,120,1,35],['Gesek kinetis μₖ','',0,.8,.05,.25]],
  run([m,F,k],t){
   const f=k*m*9.8,friction=F<=1.2*f+1e-10?F:f,a=(F-friction)/m,x=a*t*t/2;
   return {duration:4,x,values:[a,friction,F-friction,x]};
  },
  metrics:['Percepatan|m/s²','Gaya gesek|N','Gaya bersih|N','Posisi|m'],plot:3,target:[0,1,.15]
 },
 {
  inputs:[['Massa bola','kg',1,15,.5,4],['Tinggi awal','m',4,25,1,16],['Gravitasi','m/s²',4,20,.1,9.8]],
  run([m,h,g],t){
   const y=Math.max(0,h-g*t*t/2),E=m*g*h,P=m*g*y;
   return {duration:Math.sqrt(2*h/g),y,values:[P,E-P,E,y]};
  },
  metrics:['Potensial|J','Kinetik|J','Mekanik|J','Tinggi|m'],plot:1,target:[2,1,1]
 },
 {
  inputs:[['Massa 1','kg',1,10,.5,4],['Kecepatan 1','m/s',-8,12,.5,6],['Massa 2','kg',1,10,.5,4],['Kecepatan 2','m/s',-10,8,.5,-3],['Restitusi','',0,1,.1,1]],
  run([m,u,n,v,e],t){
   const hit=u>v?8/(u-v):Infinity,p=m*u+n*v;
   const a=(p-n*e*(u-v))/(m+n),b=(p+m*e*(u-v))/(m+n);
   const before=Math.min(hit,t),after=t-before;
   return {hit,duration:isFinite(hit)?hit*2:3,x:-4+u*before+a*after,z:4+v*before+b*after,
    values:[t<hit?u:a,t<hit?v:b,p,t<hit?0:m*(a-u)]};
  },
  metrics:['Kecepatan 1|m/s','Kecepatan 2|m/s','Momentum|kg·m/s','Impuls 1|N·s'],plot:0,target:[2,1,.1]
 },
 {
  inputs:[['Amplitudo','m',.4,2.2,.1,1.2],['Frekuensi','Hz',.3,3,.1,1.1],['Panjang gelombang','m',1.5,6,.25,3]],
  run([A,f,L],t){
   const wave=x=>A*Math.sin(2*Math.PI*(x/L-f*t));
   return {duration:4/f,wave,values:[L*f,1/f,wave(0),A]};
  },
  metrics:['Cepat rambat|m/s','Periode|s','Simpangan|m','Amplitudo|m'],plot:2,target:[0,1,.05]
 }
];
function defaults(model){return model.inputs.map(p=>p[5])}
const roundReading=x=>Math.sign(x)*Math.round(Math.abs(x)*100+1e-9)/100;
// Try the preferred control first. If friction prevents movement at any
// force, vary a different control without silently resetting the experiment.
function challenge(model,params,old){
 const [metric,preferred,tol]=model.target;
 const current=roundReading(model.run(params,0).values[metric]);
 for(const i of new Set([preferred,...params.keys()])){
  const [,,lo,hi,step]=model.inputs[i],choices=[];
  for(let n=0;n<=Math.round((hi-lo)/step);n++){
   const copy=params.slice();
   copy[i]=+(lo+n*step).toFixed(4);
   const v=roundReading(model.run(copy,0).values[metric]);
   if(Math.abs(current-v)>tol+1e-8&&old!==v) choices.push(v);
  }
  if(choices.length)return choices[Math.floor(Math.random()*choices.length)];
 }
 return null;
}
if(typeof module!=='undefined')module.exports={models,defaults,challenge};
