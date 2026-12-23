const $=s=>document.querySelector(s), main=$('main');
const fmt=(x,n=2)=>x==null?'—':(Math.abs(x)<.5*10**-n?0:x).toLocaleString('id-ID',{maximumFractionDigits:n});
const icons={
 play:'<path d="M6 4L20 12L6 20Z" fill="currentColor"/>',pause:'<path d="M8 5V19M16 5V19" stroke-width="3"/>',
 reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4V10H10"/>',step:'<path d="M5 5L15 12L5 19ZM19 5V19"/>',
 check:'<path d="M4 12L10 18L20 6"/>',close:'<path d="M5 5L19 19M5 19L19 5"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/>',
 book:'<path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/>'
};
function icon(id){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg>'}
const chapters=lessons.length,key='physics-lab-v2';
let saved={done:[],best:{},last:0},persistent=true;
try{Object.assign(saved,JSON.parse(localStorage.getItem(key)))}catch{persistent=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(saved))}catch{persistent=false}
 $('#progress').innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#454846" stroke-width="2.5"/><circle cx="12" cy="12" r="9" transform="rotate(-90 12 12)" pathLength="8" stroke-dasharray="'+saved.done.length+' 8" stroke="#c3fa76" stroke-width="2.5"/></svg>'+saved.done.length+' / '+chapters;
}
let cleanup=()=>{},current=0,session=null;
const done=i=>saved.done.includes(i);
const url=(i,mode='materi')=>'#'+mode+'/'+lessons[i].id;
function view(html){
 main.innerHTML='<div class="enter">'+html+'</div>';main.focus({preventScroll:true});window.scrollTo(0,0)
}
function catalog(mode,home){
 const lab=mode==='simulasi',quiz=mode==='latihan';
 const title=lab?'Simulasi':quiz?'Latihan':'Materi belajar';
 const intro=lab?'Pilih percobaan dan ubah variabelnya.':quiz?'Kerjakan dua soal per bab atau coba semua bab sekaligus.':'Pilih bab untuk mulai membaca dan bereksperimen.';
 const first=done(saved.last)?Math.max(0,lessons.findIndex((_,i)=>!done(i))):saved.last;
 view((home?'<section class="hero"><div class="copy"><div class="eyebrow"><i></i> FISIKA SMA &nbsp; / &nbsp; KELAS X</div><h1>Belajar fisika <br>lewat gerak<span>.</span></h1><p>Pahami konsep, ubah variabel, dan lihat langsung bagaimana hukum fisika bekerja.</p><div class="buttons"><a class="btn primary" href="'+url(first)+'">'+icon('book')+(saved.done.length||saved.visited?'Lanjut belajar':'Mulai belajar')+'</a><a class="btn" href="'+url(3,'simulasi')+'">'+icon('play')+' Buka simulasi</a></div></div><figure><canvas aria-label="Ilustrasi animasi riak pada permukaan"></canvas><figcaption><span>Gelombang permukaan</span><button id="motion"></button></figcaption></figure></section>':
 '<div class="heading"><h1>'+title+'</h1><p>'+intro+'</p>'+(quiz?'<a class="btn primary" href="#latihan/semua">Latihan gabungan · 16 soal</a>':'')+'</div>')+
 '<section class="catalog"><div class="sectionHead"><h2>'+(home?title:'Pilih bab')+' <small>8 bab</small></h2><label class="search">'+icon('search')+'<input type="search" aria-label="Cari bab" placeholder="Cari bab…"></label></div>'+
 '<div class="cards">'+lessons.map((l,i)=>'<a class="card" href="'+url(i,mode)+'"><div class="drawing">'+sketch(i)+'</div><div class="meta">BAB '+String(i+1).padStart(2,'0')+(done(i)?'<span>'+icon('check')+' Selesai</span>':'')+'</div><h3>'+l.title+'</h3><p>'+l.desc+'</p></a>').join('')+'</div><p hidden id="empty">Bab tidak ditemukan. Coba kata lain.</p></section>');
 if(home)cleanup=heroArt($('canvas'),$('#motion'));
 $('.search input').oninput=e=>{
  const q=e.target.value.toLowerCase().trim();
  document.querySelectorAll('.card').forEach((a,i)=>a.hidden=!JSON.stringify(lessons[i]).toLowerCase().includes(q));
  $('#empty').hidden=!!$('.card:not([hidden])')
 };
}
function head(i,mode){
 const l=lessons[i];
 return '<div class="chapter"><select id="choose" aria-label="Pilih bab">'+lessons.map((l,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>Bab '+(j+1)+' · '+l.title+'</option>').join('')+'</select><div class="tabs">'+['materi','simulasi','latihan'].map(m=>'<a '+(mode===m?'aria-current="page"':'')+' href="'+url(i,m)+'">'+m+'</a>').join('')+'</div></div><h1 class="chapterTitle">'+l.title+'</h1>'
}
function reading(i){
 const l=lessons[i];
 view(head(i,'materi')+'<div class="reading"><article><p class="lead">'+l.lead+'</p>'+l.sections.map(([title,body,eq,note],j)=>'<section id="part'+j+'"><h2>'+title+'</h2><p>'+body+'</p>'+(eq?'<div class="formula">'+eq+'</div><p>'+note+'</p>':'')+'</section>').join('')+
 '<section id="example"><div class="eyebrow">CONTOH HITUNG</div><h2>'+l.example[0]+'</h2><ol>'+l.example.slice(1).map(p=>'<li>'+p+'</li>').join('')+'</ol></section><section id="try"><h2>Coba sendiri</h2><p>'+l.try+'</p><div class="buttons"><a class="btn primary" href="'+url(i,'simulasi')+'">Buka simulasi</a><button class="btn" id="mark"></button></div></section></article>'+
 '<aside><div class="eyebrow">DALAM BAB INI</div>'+[...l.sections.map(s=>s[0]),'Contoh hitung','Coba sendiri'].map((s,j)=>'<button data-part="'+j+'">'+s+'</button>').join('')+'<button data-tools>Alat hitung</button></aside></div>');
 const parts=main.querySelectorAll('article section');
 main.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>parts[b.dataset.part].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
 markButton(i)
}
function markButton(i){
 const b=$('#mark'),refresh=()=>b.innerHTML=done(i)?icon('check')+' Bab selesai':'Tandai selesai';
 refresh();b.onclick=()=>{saved.done=done(i)?saved.done.filter(x=>x!==i):[...saved.done,i];save();refresh()}
}
const params=models.map(defaults);
function lab(i){
 const m=models[i],dynamic=m.plot!=null,p=params[i],staticMeasure=i===0;
 const btn=(id,txt)=>'<button class="round" id="'+id+'" title="'+txt+'" aria-label="'+txt+'">'+icon(id)+'</button>';
 view(head(i,'simulasi')+'<p class="hint">'+lessons[i].try+'</p><div class="lab"><section class="panel scene"><canvas id="scene" aria-label="Simulasi '+lessons[i].title+'"></canvas>'+
 '<div class="controls">'+(dynamic?btn('play','Putar')+btn('step','Maju 0,1 s')+btn('reset','Ulang dari awal')+'<input type="range" id="time" min="0" max="1000" step="1" value="0" aria-label="Waktu simulasi"><output id="seconds"></output>':'')+'</div>'+
 (staticMeasure?'':'<div class="cameras"><span>Sudut pandang</span><select aria-label="Sudut pandang" id="camera"><option>Depan</option><option>Perspektif</option><option>Atas</option><option disabled>Bebas</option></select><button id="minus" aria-label="Perkecil">−</button><button id="plus" aria-label="Perbesar">+</button><button id="origin">Atur ulang</button></div>')+
 '<div class="metrics">'+m.metrics.map(v=>'<div>'+v.split('|')[0]+'<strong></strong></div>').join('')+'</div>'+(dynamic?'<canvas id="graph" aria-label="Grafik terhadap waktu"></canvas>':'')+'</section>'+
 '<div class="settings panel"><div class="sectionHead"><h3>Variabel</h3><button id="default">Nilai awal</button></div>'+
 m.inputs.map(([name,unit,min,max,step],k)=>'<label for="variable-'+k+'">'+name+'<output></output><input id="variable-'+k+'" aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+p[k]+'"></label>').join('')+
 '<section class="task"><div class="sectionHead"><h3>Tantangan</h3><button id="another">Target baru</button></div><p></p><button class="btn" id="review">Cek hasil</button><div id="report" role="status"></div></section></div></div><div class="buttons"><a class="btn primary" href="'+url(i,'latihan')+'">Kerjakan latihan</a><button class="btn" id="mark"></button></div>');
 markButton(i);
 const el=$('#scene'),kit=canvasKit(el),chart=dynamic?canvasKit($('#graph')):null;
 let camera=[0,0,1],t=0,playing=false,id,last,duration,target,drag;
 const readouts=main.querySelectorAll('.metrics strong'),sliders=main.querySelectorAll('.settings input');
 const unit=j=>m.metrics[j].split('|')[1];
 function draw(){
  const state=m.run(p,t);
  drawLab(kit,i,p,state,camera,t);
  readouts.forEach((e,j)=>e.textContent=state.values[j]===null?'—':fmt(roundReading(state.values[j]))+' '+unit(j));
  if(dynamic){
   $('#time').value=Math.round(t/duration*1000);
   $('#seconds').textContent=fmt(t)+' s';
   $('#time').setAttribute('aria-valuetext',fmt(t)+' dari '+fmt(duration)+' detik');
   graph(chart,m,p,t,duration)
  }
 }
 function frame(now){
  t=Math.min(duration,t+Math.min(60,now-last)/1000);last=now;draw();
  if(t>=duration)pause();else id=requestAnimationFrame(frame)
 }
 function pause(){
  playing=false;cancelAnimationFrame(id);
  if(dynamic){$('#play').innerHTML=icon('play');$('#play').title='Putar';$('#play').setAttribute('aria-label','Putar')}
 }
 function update(){
  pause();t=0;duration=m.run(p,0).duration;
  sliders.forEach((s,k)=>{
   s.value=p[k];
   const value=fmt(p[k])+' '+m.inputs[k][1];
   s.previousElementSibling.textContent=value;
   s.setAttribute('aria-valuetext',value)
  });
  $('#report').textContent='';draw()
 }
 if(dynamic){
  $('#play').onclick=()=>{
   if(playing)return pause();
   if(t>=duration)t=0;
   playing=true;last=performance.now();id=requestAnimationFrame(frame);
   $('#play').innerHTML=icon('pause');$('#play').title='Jeda';$('#play').setAttribute('aria-label','Jeda')
  };
  $('#reset').onclick=update;
  $('#step').onclick=()=>{pause();t=t>=duration?0:Math.min(duration,+(t+.1).toFixed(12));draw()};
  $('#time').oninput=e=>{pause();t=duration*(e.target.value/1000);draw()}
 }
 if(!staticMeasure){
  const cam=$('#camera');
  cam.onchange=()=>{camera=[[0,0,1],[.38,.42,.9],[0,1.29,.88]][cam.selectedIndex];draw()};
  $('#origin').onclick=()=>{cam.selectedIndex=0;cam.onchange()};
  $('#plus').onclick=()=>{camera[2]=Math.min(2,camera[2]+.15);draw()};
  $('#minus').onclick=()=>{camera[2]=Math.max(.5,camera[2]-.15);draw()};
  el.style.touchAction='none';el.style.cursor='grab';
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,...camera]};
  el.onpointermove=e=>{
   if(!drag)return;
   const limit=(v,max)=>Math.min(max,Math.max(-max,v));
   camera=[limit(drag[2]+(e.clientX-drag[0])*.009,1.25),limit(drag[3]+(drag[1]-e.clientY)*.009,1.35),camera[2]];
   cam.selectedIndex=3;draw()
  };
  el.onlostpointercapture=()=>drag=null
 }
 sliders.forEach((s,k)=>s.oninput=()=>{p[k]=+s.value;update()});
 const [j,,tol]=m.target;
 function newTarget(){
  let next=challenge(m,p,target);
  if(next===null)next=challenge(m,defaults(m),target);
  target=next;
  $('.task p').textContent='Atur '+m.metrics[j].split('|')[0].toLowerCase()+' menjadi '+fmt(target)+' '+unit(j)+' (±'+fmt(tol)+' '+unit(j)+').';
  $('#report').textContent=''
 }
 $('#default').onclick=()=>{p.splice(0,p.length,...defaults(m));update()};
 $('#another').onclick=newTarget;
 $('#review').onclick=()=>{
  const d=roundReading(m.run(p,0).values[j])-target;
  $('#report').textContent=Math.abs(d)<=tol+1e-8?'Tepat! Target tercapai.':'Masih terlalu '+(d>0?'besar':'kecil')+'. Selisih '+fmt(Math.abs(d))+' '+unit(j)+'.'
 };
 update();newTarget();
 const ro=new ResizeObserver(draw);ro.observe(el);
 cleanup=()=>{ro.disconnect();cancelAnimationFrame(id)}
}
function practice(i){
 const all=i===-1;
 if(!session||session.i!==i){
  const qs=lessons.flatMap((l,k)=>all||k===i?l.quiz.map(q=>[k,...q]):[]);
  session={i,qs,step:0,score:0,answer:null}
 }
 const s=session,total=s.qs.length;
 const top=all?'<div class="heading"><h1>Latihan gabungan</h1></div>':head(i,'latihan');
 if(s.step===total){
  saved.best[i]=Math.max(saved.best[i]||0,s.score);save();
  view(top+'<section class="quiz panel"><div class="eyebrow">HASIL LATIHAN</div><h2>'+s.score+' dari '+total+' benar</h2><p>Skor terbaikmu '+saved.best[i]+' dari '+total+'.</p><div class="buttons"><button class="btn" id="retry">Ulangi latihan</button>'+(all?'':'<button id="mark" class="btn"></button>')+'<a class="btn primary" href="'+(all||i===7?'#progres':url(i+1))+'">'+(all||i===7?'Lihat progres':'Bab berikutnya')+'</a></div></section>');
  if(!all)markButton(i);
  $('#retry').onclick=()=>{session=null;practice(i)};return
 }
 const [k,q,options,right,why]=s.qs[s.step];
 view(top+'<section class="quiz panel"><div class="eyebrow">SOAL '+(s.step+1)+' / '+total+' &nbsp; · &nbsp; '+lessons[k].title+'</div><h2>'+q+'</h2>'+options.map((o,j)=>'<button class="option"><span>'+'ABC'[j]+'</span>'+o+'</button>').join('')+'<div id="feedback" role="status"></div></section>');
 const opts=main.querySelectorAll('.option');
 function answer(j){
  if(s.answer===null){s.answer=j;s.score+=+(j===right)}
  opts.forEach((b,k)=>{b.disabled=true;b.classList.toggle('correct',k===right);b.classList.toggle('wrong',k===j&&j!==right)});
  $('#feedback').innerHTML='<p><b>'+(j===right?'Benar.':'Jawaban yang tepat adalah '+options[right]+'.')+'</b> '+why+'</p><button class="btn primary" id="next">'+(s.step+1===total?'Lihat hasil':'Soal berikutnya')+'</button>';
  $('#next').onclick=()=>{s.step++;s.answer=null;practice(i)}
 }
 opts.forEach((b,k)=>b.onclick=()=>answer(k));if(s.answer!==null)answer(s.answer)
}
function progress(){
 view('<div class="heading"><h1>Progres belajar</h1><p>'+saved.done.length+' dari 8 bab selesai. '+(persistent?'Progres tersimpan di browser ini.':'Penyimpanan diblokir. Progres hanya berlaku selama halaman ini terbuka.')+'</p></div><section class="list">'+lessons.map((l,i)=>'<div><a href="'+url(i)+'">'+l.title+'</a><a href="'+url(i,'latihan')+'">'+(saved.best[i]!=null?'Skor '+saved.best[i]+' / 2':'Latihan')+'</a><button data-done="'+i+'">'+(done(i)?icon('check')+' Selesai':'Tandai selesai')+'</button></div>').join('')+'</section><div class="buttons"><a class="btn" href="#latihan/semua">Latihan gabungan '+(saved.best[-1]!=null?' · '+saved.best[-1]+' / 16':'')+'</a><button class="btn" id="clear">Hapus progres</button></div>');
 main.querySelectorAll('[data-done]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.done;saved.done=done(i)?saved.done.filter(x=>x!==i):[...saved.done,i];save();
  b.innerHTML=done(i)?icon('check')+' Selesai':'Tandai selesai';
  $('.heading p').textContent=$('.heading p').textContent.replace(/^\d+/,saved.done.length)
 });
 $('#clear').onclick=()=>{if(confirm('Hapus semua tanda selesai dan skor di browser ini?')){saved={done:[],best:{},last:0};session=null;save();progress()}}
}
function route(){
 if(location.hash==='#main'){main.focus();return}
 cleanup();cleanup=()=>{};
 let [mode,slug]=location.hash.slice(1).split('/');
 if(!['materi','simulasi','latihan','progres'].includes(mode))mode='beranda';
 const i=lessons.findIndex(l=>l.id===slug);
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+mode?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(mode==='progres')progress();
 else if(mode==='latihan'&&(slug==='semua'||i>=0))practice(i);
 else if(i>=0&&mode==='materi')reading(i);
 else if(i>=0&&mode==='simulasi')lab(i);
 else catalog(mode==='beranda'?'materi':mode,mode==='beranda');
 if(i>=0){saved.last=i;saved.visited=true}
 current=saved.last;save();document.title=(lessons[i]?.title||mode[0].toUpperCase()+mode.slice(1))+' · Physics Lab'
}
// The quiz replaces the chapter selector on every question and result.
main.addEventListener('change',e=>{
 if(e.target.id==='choose') location.hash=url(+e.target.value,location.hash.slice(1).split('/')[0])
});
document.addEventListener('click',e=>{if(e.target.closest('[data-tools]'))openTools(current)});
window.addEventListener('hashchange',route);route();


