const assert = require('node:assert/strict');
const {models,defaults,challenge}=require('./models.js');
const {calculate,formulas}=require('./tools.js');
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
assert.throws(()=>calculate('1/0'));
assert.throws(()=>calculate('tan(90)'));
assert.throws(()=>calculate('1+alert()'));
for(const [,labels,values,fn] of formulas){
 assert.equal(labels.length,values.length);
 assert(isFinite(fn(...values)))
}
console.log('OK: 8 chapters, 16 questions, 160 reachable targets, boundary cases, conservation laws and calculators.');
