const toRadians = a => Math.PI*a/180;
const sinDeg = a => a%180===0?0:Math.sin(toRadians(a));
const cosDeg = a => Math.abs(a%180)===90?0:Math.cos(toRadians(a));
function displayNumber(x,digits=10){
 const abs=Math.abs(x);
 if(abs>0&&(abs<1e-5||abs>=1e12)){
  const [coefficient,exponent]=x.toExponential(digits).split('e');
  return Number(coefficient).toLocaleString('id-ID',{maximumFractionDigits:digits})+' × 10^'+Number(exponent)
 }
 return x.toLocaleString('id-ID',{maximumFractionDigits:digits})
}
const conversions={
 Panjang:{m:1,km:1000,cm:.01,mm:.001},Massa:{kg:1,g:.001,mg:.000001,ton:1000},
 Waktu:{s:1,menit:60,jam:3600,ms:.001},Kecepatan:{'m/s':1,'km/jam':1/3.6},
 Gaya:{N:1,kN:1000,dyne:.00001},Energi:{J:1,kJ:1000,kal:4.184,kkal:4184}
};
const formulas=[
 ['Bacaan alat (mm)',['Skala utama (mm)','Indeks garis','Resolusi (mm)'],[24,6,.1],(x,n,d)=>x+n*d],
 ['Resultan (N)',['Komponen x (N)','Komponen y (N)'],[8,6],Math.hypot],
 ['Kecepatan akhir (m/s)',['Kecepatan awal (m/s)','Percepatan (m/s²)','Waktu (s)'],[5,2,4],(v,a,t)=>v+a*t],
 ['Jangkauan (m)',['Kelajuan awal (m/s)','Sudut (°)','Gravitasi (m/s²)'],[20,45,9.8],(v,r,g)=>v*v*sinDeg(2*r)/g],
 ['Percepatan saat meluncur ke kanan (m/s²)',['Massa (kg)','Dorongan (N)','Gesek kinetis'],[5,35,.25],(m,f,k)=>f/m-k*9.8],
 ['Laju jatuh dari diam (m/s)',['Penurunan tinggi (m)','Gravitasi (m/s²)'],[15,9.8],(h,g)=>Math.sqrt(2*g*h)],
 ['Kecepatan akhir bola 1, lenting sempurna (m/s)',['Massa 1 (kg)','Kecepatan 1 (m/s)','Massa 2 (kg)','Kecepatan 2 (m/s)'],[4,6,2,0],(m,u,n,v)=>((m-n)*u+2*n*v)/(m+n)],
 ['Cepat rambat (m/s)',['Panjang gelombang (m)','Frekuensi (Hz)'],[2.5,4],(l,f)=>l*f]
];
// A small expression parser. No execution of user code.
function calculate(expr){
 const src=expr.toLowerCase().replaceAll(',','.').replaceAll('×','*').replaceAll('÷','/').replaceAll('π','pi').replaceAll('−','-');
 let i=0;
 function take(s){while(/\s/.test(src[i]))i++;if(src.startsWith(s,i)){i+=s.length;return true}return false}
 function atom(){
  if(take('pi'))return Math.PI;
  const n=src.slice(i).match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
  if(n){i+=n[0].length;return +n[0]}
  const functions={sin:sinDeg,cos:cosDeg,tan:x=>sinDeg(x)/cosDeg(x),sqrt:Math.sqrt,log:Math.log10,ln:Math.log};
  const name=Object.keys(functions).find(take);
  if(!take('('))throw Error();
  const x=sum();if(!take(')'))throw Error();
  return name?functions[name](x):x
 }
 function power(){if(take('-'))return -power();if(take('+'))return power();const x=atom();return take('^')?x**power():x}
 function product(){let x=power();for(;;){if(take('*'))x*=power();else if(take('/'))x/=power();else return x}}
 function sum(){let x=product();for(;;){if(take('+'))x+=product();else if(take('-'))x-=product();else return x}}
 const result=sum();if(i!==src.length||!Number.isFinite(result))throw Error();return result
}
function openTools(i){
 const d=$('dialog');
 d.innerHTML='<div class="sectionHead"><h2 id="toolHeading">Alat hitung</h2><button class="round" aria-label="Tutup">'+icon('close')+'</button></div><div class="tabs"><button>Rumus</button><button>Ilmiah</button><button>Konversi</button></div><div id="tool"></div>';
 d.querySelector('.round').onclick=()=>d.close();
 const tool=$('#tool'),tabs=d.querySelectorAll('.tabs button');
 const opts=arr=>arr.map(s=>'<option>'+s+'</option>').join('');
 function mount(k){
  tabs.forEach((b,j)=>b.classList.toggle('active',k===j));
  if(k===0){
   tool.innerHTML='<select aria-label="Bab">'+opts(lessons.map(l=>l.title))+'</select><div id="fields"></div><output></output>';
   const sel=tool.querySelector('select');sel.selectedIndex=i;
   sel.onchange=()=>{
    i=sel.selectedIndex;
    const [result,labels,values,fn]=formulas[i];
    $('#fields').innerHTML=labels.map((l,j)=>'<label>'+l+'<input type="number" step="any" value="'+values[j]+'"></label>').join('');
    const inputs=[...tool.querySelectorAll('input')];
    const update=()=>{
     const v=inputs.map(a=>a.valueAsNumber),x=fn(...v);
     const valid=[v[1]>=0&&Number.isInteger(v[1])&&v[2]>0,true,v[2]>=0,v[0]>=0&&v[1]>=0&&v[1]<=90&&v[2]>0,v[0]>0&&v[2]>=0,v[0]>=0&&v[1]>0,v[0]>0&&v[2]>0&&v[1]>v[3],v[0]>0&&v[1]>0];
     const out=tool.querySelector('output');
     if(!Number.isFinite(x)||!valid[i]){out.textContent='Periksa nilai dan syarat fisikanya.';return}
     out.textContent=result+' = '+displayNumber(x,6);
     if(i===4){
      const a=models[4].run(v,0).values[0];
      out.textContent+=' · Jika mulai dari diam seperti di simulasi, a = '+displayNumber(a,6)+' m/s².'
     }
    };
    inputs.forEach(a=>a.oninput=update);update()
   };sel.onchange()
  }else if(k===1){
   tool.innerHTML='<label>Ekspresi · sudut dalam derajat<input id="expr" maxlength="200" placeholder="2 × sin(30) + 3^2"></label><div class="keys"></div><output></output>';
   const field=$('#expr'),out=tool.querySelector('output');
   function run(){try{out.textContent='= '+displayNumber(calculate(field.value))}catch{out.textContent='Periksa ekspresi dan tanda kurung.'}}
   for(const s of ['sin(','cos(','tan(','sqrt(','log(','ln(','π','^','7','8','9','÷','4','5','6','×','1','2','3','−','0',',',')','+','C','⌫','(','=']){
    const b=document.createElement('button');b.textContent=s;b.onclick=()=>{
     const a=field.selectionStart,z=field.selectionEnd;out.textContent='';
     if(s==='=')run();else if(s==='C')field.value='';else if(s==='⌫')field.setRangeText('',a===z?Math.max(0,a-1):a,z,'end');else field.setRangeText(s,a,z,'end');
     field.focus()
    };$('.keys').append(b)
   }
   field.onkeydown=e=>{if(e.key==='Enter')run()};field.oninput=()=>out.textContent=''
  }else{
   tool.innerHTML='<select aria-label="Besaran">'+opts(Object.keys(conversions))+'</select><label>Nilai<input type="number" step="any" value="1"></label><label>Dari<select></select></label><label>Ke<select></select></label><output></output>';
   const [cat,a,b]=tool.querySelectorAll('select'),val=tool.querySelector('input');
   function update(){
    const u=conversions[cat.value],x=val.valueAsNumber*u[a.value]/u[b.value];
    tool.querySelector('output').textContent=isFinite(x)?displayNumber(x)+' '+b.value:'Masukkan nilai.'
   }
   cat.onchange=()=>{a.innerHTML=b.innerHTML=opts(Object.keys(conversions[cat.value]));b.selectedIndex=1;update()};
   val.oninput=a.onchange=b.onchange=update;cat.onchange()
  }
 }
 tabs.forEach((b,k)=>b.onclick=()=>mount(k));mount(0);d.showModal()
}
if(typeof module!=='undefined')module.exports={calculate,formulas,displayNumber};

