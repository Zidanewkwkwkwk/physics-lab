const assert = require('node:assert/strict');
const {models,defaults,challenge}=require('./models.js');
const {calculate,formulas,displayNumber}=require('./tools.js');
const fs=require('node:fs'),vm=require('node:vm');
const src=['lessons.js','models.js','art.js','tools.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8'));
new vm.Script(src.join('\n'));
const lessons=vm.runInNewContext(src[0]+';lessons');
assert.equal(lessons.length,8);
const close=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
for(const [i,m] of models.entries()){
 assert.equal(lessons[i].quiz.length,2);
 for(const [,opts,index] of lessons[i].quiz)assert(opts[index]);
 const [j,k,tol]=m.target, [,,lo,hi,step]=m.inputs[k],p=defaults(m);
 for(let trial=0;trial<20;trial++){
  const target=challenge(m,p);
  assert.notEqual(target,null);
  assert(Array.from({length:1+Math.round((hi-lo)/step)},(_,n)=>{
   const q=p.slice();q[k]=+(lo+n*step).toFixed(4);
   return Math.abs(m.run(q,0).values[j]-target)<=tol+1e-8
  }).some(Boolean));
 }
 for(let mask=0;mask<2**p.length;mask++){
  const q=m.inputs.map((r,n)=>r[2+((mask>>n)&1)]);
  const duration=m.run(q,0).duration||0;
  for(const t of [0,duration/2,duration]){
   const state=m.run(q,t);
   assert(state.values.every(x=>x===null||isFinite(x)));
   if(i===5)close(state.values[0]+state.values[1],state.values[2]);
   if(i===6)close(q[0]*state.values[0]+q[2]*state.values[1],state.values[2])
  }
 }
}
close(models[0].run([24.6,8.74]).k,24);
close(models[1].run([6,0,8,90]).values[0],10);
close(models[2].run([4,-2],2).x,4);
close(models[3].run([20,30,10],1).H,5);
close(models[4].run([5,12,.25],2).values[0],0);
close(models[5].run([2,20,10],Math.sqrt(2)).values[1],200);
close(models[6].run([4,6,4,0,1],2).values[1],6);
close(models[7].run([1,4,1.5],0).values[0],6);
close(calculate('2 × sin(30) + 3^2'),10);
close(calculate('sqrt(9)+ln(1)+log(100)'),5);
close(calculate('1,2 / (4-2)'),.6);
assert.equal(displayNumber(calculate('10^-12')),'1 × 10^-12');
assert.equal(displayNumber(calculate('cos(90)')),'0');
assert.equal(formulas[3][3](30,90,10),0);
assert.throws(()=>calculate('1/0'));
assert.throws(()=>calculate('tan(90)'));
assert.throws(()=>calculate('1+alert()'));
for(const [,labels,values,fn] of formulas){
 assert.equal(labels.length,values.length);
 assert(isFinite(fn(...values)))
}
// Compare against independent relations instead of reusing each solver's output.
for(let k=0;k<=400;k++){
 const [x,y]=[(50+k)/10,(100+(k*53)%1901)/100];
 const s=models[0].run([x,y]);
 close(s.a+s.n/10,x);close(s.b+s.k/100,y);
 assert(s.n>=0&&s.n<10&&s.k>=0&&s.k<50);
}
for(let a=0;a<=360;a+=5)for(let b=0;b<=360;b+=5){
 const [r,x,y,theta]=models[1].run([7,a,7,b]).values;
 close(r,14*Math.abs(Math.cos((a-b)*Math.PI/360)));
 if(r<1e-9)assert.equal(theta,null);
 else {close(r*Math.cos(theta*Math.PI/180),x);close(r*Math.sin(theta*Math.PI/180),y)}
}
for(const u of [0,4,12,20])for(const a of [-4,-2,0,2,8])for(let t=0;t<=6;t+=.25){
 const s=models[2].run([u,a],t);
 close(s.x,(s.values[1]+u)*t/2);close(s.values[1]**2-u*u,2*a*s.x);
}
for(const g of [4,9.8,10,20])for(let theta=15;theta<=80;theta++)for(const u of [8,20,30]){
 const p=[u,theta,g],{duration,H,R}=models[3].run(p,0);
 const a=theta*Math.PI/180;
 close(R,u*u*Math.sin(2*a)/g);close(H,(u*Math.sin(a))**2/(2*g));
 close(models[3].run(p,duration/2).y,H);
 close(models[3].run(p,duration).y,0);close(models[3].run(p,duration).x,R);
}
for(const m of [1,5,15,20])for(let F=0;F<=120;F++)for(const mu of [0,.25,.5,.8]){
 const [a,f,net,x]=models[4].run([m,F,mu],4).values;
 close(f,F<=mu*1.2*m*9.8+1e-10?F:mu*m*9.8);close(net,F-f);
 close(a,net/m);close(x,8*a);
}
for(const m of [1,2,15])for(const h of [4,16,25])for(const g of [4,9.8,20]){
 const p=[m,h,g],T=models[5].run(p,0).duration;
 for(const t of [0,T/4,T/2,T]){
  const [ep,ek,E,y]=models[5].run(p,t).values;
  close(ep+ek,E);close(ek,m*(g*t)**2/2);close(ep,m*g*y);
 }
}
for(const m of [1,4,10])for(const n of [1,4,10])for(const u of [-8,0,1,6,12])
 for(const v of [-10,-1,0,1,8])for(const e of [0,.3,.8,1]){
  const p=[m,u,n,v,e],s=models[6].run(p,0);
  const [a,b,P,I]=models[6].run(p,s.duration).values;
  close(m*a+n*b,P);close(I,n*(v-b));
  if(u<=v){assert.equal(s.hit,Infinity);close(u,a);close(v,b);continue}
  const hit=models[6].run(p,s.hit);
  close(hit.x,hit.z);close(b-a,e*(u-v));
  close(m*u*u+n*v*v-m*a*a-n*b*b,m*n/(m+n)*(1-e*e)*(u-v)**2);
 }
for(const A of [.4,1.2,2.2])for(const f of [.3,1.1,3])for(const L of [1.5,3,6]){
 const p=[A,f,L],s=models[7].run(p,0),[v,T]=s.values;
 close(v*T,L);close(s.wave(L/4),A);close(models[7].run(p,T/4).wave(L/2),A);
 close(models[7].run(p,T/4).wave(0),-A);
}
// Capture the actual geometry emitted by the renderer at a fixed camera scale.
const {drawLab,graph}=vm.runInNewContext(src[2]+';({drawLab,graph})',{models,fmt:String});
function capture(){
 const paths=[];
 return {paths,size:()=>[340,245],dot(){},label(){},path:(points,color,width,fill)=>paths.push({points,color,width,fill})}
}
function blockX(t){
 const k=capture(),p=[5,35,.25],s=models[4].run(p,t);
 drawLab(k,4,p,s,[0,0,1],t);
 return k.paths.find(row=>row.fill==='#21251e').points[0][0]+17
}
const blocks=[0,1,2,3,4].map(blockX);
console.log('Newton: screen x at 0,1,2,3,4 s',blocks);
for(let i=1;i<5;i++){
 assert(blocks[i]>blocks[i-1],'Accelerating block must keep moving');
 close((blocks[i]-blocks[0])/(blocks[4]-blocks[0]),(i/4)**2);
}
for(const camera of [[0,0,1],[.38,.42,.9],[1.1,.6,1]]){
 const p=[1,6,10,-2,.3],s=models[6].run(p,1),kit=capture(),balls=[];
 kit.dot=([x,y],r)=>balls.push([x,y,r]);
 drawLab(kit,6,p,s,camera,1);
 const [[x,y,r],[X,Y,R]]=balls;
 close(Math.hypot(X-x,Y-y),r+R);
}
const kit=capture(),collision=[4,6,4,-3,1];
graph(kit,models[6],collision,0,models[6].run(collision,0).duration);
const curve=kit.paths.find(row=>row.width===1.2).points;
for(let k=1;k<curve.length;k++){
 if(curve[k][1]!==curve[k-1][1])close(curve[k][0],curve[k-1][0]);
}
console.log('OK: eight models, 16 quiz records, 160 targets, conservation, calculators and rendered motion.');
