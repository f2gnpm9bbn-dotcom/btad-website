const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- ภาพประกอบแนวเทคโนโลยี (SVG สร้างโดยโค้ด แก้สี/รูปแบบได้) ---------- */
const THEMES={
  web:['#168BDE','#55B9F2','</>'],design:['#0f78c4','#8fd3fa','◇'],app:['#1d6fb8','#55B9F2','▢'],
  ai:['#102A43','#168BDE','AI'],biz:['#168BDE','#a5dcfb','฿'],
  comp:['#102A43','#55B9F2','▶'],train:['#168BDE','#102A43','⌘'],visit:['#55B9F2','#168BDE','✈'],life:['#0f78c4','#a5dcfb','★']};
function art(k,w=400,h=260){
  const [a,b,g]=THEMES[k]||THEMES.web;const id='g'+k+Math.random().toString(36).slice(2,6);
  let dots='';for(let i=0;i<26;i++){const x=(i*97)%w,y=(i*53)%h;dots+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="#fff" opacity=".25"/>`;if(i%4==0)dots+=`<line x1="${x}" y1="${y}" x2="${(x+90)%w}" y2="${(y+60)%h}" stroke="#fff" opacity=".15"/>`}
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#${id})"/>${dots}
  <rect x="${w*.2}" y="${h*.2}" width="${w*.6}" height="${h*.55}" rx="16" fill="#fff" opacity=".18"/>
  <rect x="${w*.24}" y="${h*.26}" width="${w*.52}" height="${h*.43}" rx="10" fill="#fff" opacity=".9"/>
  <rect x="${w*.28}" y="${h*.32}" width="${w*.18}" height="8" rx="4" fill="${a}"/><rect x="${w*.28}" y="${h*.4}" width="${w*.3}" height="6" rx="3" fill="${b}" opacity=".6"/><rect x="${w*.28}" y="${h*.46}" width="${w*.22}" height="6" rx="3" fill="${b}" opacity=".4"/>
  <text x="${w*.64}" y="${h*.58}" font-family="Kanit,sans-serif" font-size="${h*.2}" font-weight="600" fill="${a}" text-anchor="middle">${g}</text></svg>`}
function heroArt(){return `<svg viewBox="0 0 520 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพประกอบธุรกิจดิจิทัล">
 <defs><linearGradient id="h1" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#168BDE"/><stop offset="1" stop-color="#55B9F2"/></linearGradient></defs>
 <circle cx="260" cy="220" r="200" fill="#EAF6FF"/><circle cx="260" cy="220" r="150" fill="none" stroke="#55B9F2" stroke-dasharray="4 10" stroke-width="2"/>
 <rect x="110" y="110" width="300" height="190" rx="16" fill="#102A43"/><rect x="122" y="122" width="276" height="166" rx="8" fill="url(#h1)"/>
 <rect x="140" y="140" width="90" height="10" rx="5" fill="#fff"/><rect x="140" y="162" width="140" height="7" rx="3" fill="#fff" opacity=".6"/><rect x="140" y="178" width="110" height="7" rx="3" fill="#fff" opacity=".6"/>
 <g fill="#fff"><rect x="300" y="230" width="16" height="40" rx="3"/><rect x="326" y="210" width="16" height="60" rx="3"/><rect x="352" y="190" width="16" height="80" rx="3"/></g>
 <path d="M70 320h380l-30 24H100z" fill="#102A43"/>
 <g font-family="Kanit,sans-serif" font-weight="600" text-anchor="middle">
 <g><rect x="40" y="70" width="90" height="46" rx="14" fill="#fff"/><text x="85" y="101" fill="#168BDE" font-size="20">&lt;/&gt;</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="4s" repeatCount="indefinite"/></g>
 <g><rect x="390" y="90" width="80" height="46" rx="14" fill="#fff"/><text x="430" y="121" fill="#168BDE" font-size="20">AI</text><animateTransform attributeName="transform" type="translate" values="0 0;0 8;0 0" dur="5s" repeatCount="indefinite"/></g>
 <g><rect x="400" y="260" width="90" height="46" rx="14" fill="#fff"/><text x="445" y="291" fill="#168BDE" font-size="18">UX/UI</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="4.5s" repeatCount="indefinite"/></g>
 <g><rect x="30" y="250" width="100" height="46" rx="14" fill="#fff"/><text x="80" y="281" fill="#168BDE" font-size="17">E-Commerce</text><animateTransform attributeName="transform" type="translate" values="0 0;0 7;0 0" dur="5.5s" repeatCount="indefinite"/></g></g></svg>`}
$('#heroart').innerHTML=heroArt();
$('#aboutArt').innerHTML=`<svg viewBox="0 0 1100 220" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ab" x1="0" x2="1"><stop offset="0" stop-color="#102A43"/><stop offset="1" stop-color="#168BDE"/></linearGradient></defs><rect width="1100" height="220" fill="url(#ab)"/>${Array.from({length:40},(_,i)=>`<circle cx="${(i*83)%1100}" cy="${(i*47)%220}" r="${2+i%4}" fill="#fff" opacity=".25"/>`).join('')}<text x="550" y="125" fill="#fff" font-family="Kanit" font-size="34" font-weight="500" text-anchor="middle">เรียนรู้ ลงมือทำ สร้างผลงานจริง</text></svg>`;

/* ---------- ข้อมูลเนื้อหา (แก้ไขที่นี่) ---------- */
const courses=[['💻','เขียนโปรแกรมและพัฒนาเว็บไซต์','HTML, CSS, JavaScript และการสร้างเว็บไซต์ที่ใช้งานได้จริง'],
['🎨','ออกแบบ UX/UI','ออกแบบหน้าจอและประสบการณ์ใช้งานให้ใช้ง่ายและสวยงาม'],
['📣','การตลาดดิจิทัล','โฆษณาออนไลน์ โซเชียลมีเดีย และการวัดผล'],
['🤖','เทคโนโลยี AI','ใช้เครื่องมือ AI ช่วยงานธุรกิจและงานสร้างสรรค์'],
['🗄️','การจัดการฐานข้อมูล','ออกแบบ จัดเก็บ และเรียกใช้ข้อมูลอย่างเป็นระบบ'],
['🛒','ธุรกิจ E-Commerce','เปิดร้านออนไลน์ ระบบชำระเงิน และการจัดการสินค้า'],
['🔐','ระบบเครือข่ายและความปลอดภัย','พื้นฐานเครือข่ายและการป้องกันข้อมูล'],
['🎬','การสร้างสื่อดิจิทัล','ตัดต่อวิดีโอ ถ่ายภาพ และออกแบบกราฟิก']];
$('#courses').innerHTML=courses.map(c=>`<div class="card rv"><div class="ic">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('');

const works=[['web','เว็บไซต์','เว็บไซต์ร้านค้าออนไลน์'],['web','เว็บไซต์','เว็บไซต์ประชาสัมพันธ์ชุมชน'],['design','กราฟิก','ชุดโปสเตอร์และแบรนด์ดิ้ง'],['design','กราฟิก','ออกแบบ UI แอปจองคิว'],
['app','แอปพลิเคชัน','แอปจัดการรายรับรายจ่าย'],['app','แอปพลิเคชัน','แอปแนะนำสถานที่ท่องเที่ยว'],['ai','AI และเทคโนโลยี','แชตบอตตอบคำถามลูกค้า'],['ai','AI และเทคโนโลยี','ระบบวิเคราะห์ข้อมูลยอดขาย'],['biz','โปรเจกต์ธุรกิจ','แผนธุรกิจสตาร์ทอัพดิจิทัล']];
const cats=['ทั้งหมด',...new Set(works.map(w=>w[1]))];
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
function renderG(cat='ทั้งหมด'){$('#gallery').innerHTML=works.filter(w=>cat=='ทั้งหมด'||w[1]==cat).map(w=>`<figure data-k="${w[0]}" data-c="${w[2]}">${art(w[0])}<figcaption>${w[2]}</figcaption></figure>`).join('')}
renderG();
$('#filters').onclick=e=>{if(e.target.tagName!='BUTTON')return;$$('#filters button').forEach(b=>b.classList.toggle('on',b==e.target));renderG(e.target.textContent)};
$('#gallery').onclick=e=>{const f=e.target.closest('figure');if(!f)return;$('#lbimg').innerHTML=art(f.dataset.k,800,520);$('#lbcap').textContent=f.dataset.c;$('#lb').hidden=false};
$('#lb').onclick=e=>{if(e.target.id!='lbimg'&&!e.target.closest('#lbimg'))$('#lb').hidden=true};
addEventListener('keydown',e=>{if(e.key=='Escape')$('#lb').hidden=true});

const acts=[['comp','กิจกรรมการแข่งขัน','เวทีแข่งขันทักษะด้านเทคโนโลยีและธุรกิจ'],['train','กิจกรรมอบรมเทคโนโลยี','เวิร์กช็อปเครื่องมือและทักษะใหม่ ๆ'],['visit','กิจกรรมศึกษาดูงาน','เรียนรู้การทำงานจริงจากสถานประกอบการ'],['life','กิจกรรมของนักศึกษา','กิจกรรมสร้างสรรค์และสานสัมพันธ์ภายในสาขา']];
$('#acts').innerHTML=acts.map(a=>`<div class="card rv"><div class="art">${art(a[0],400,200)}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('');

const jobs={'Web Developer':'พัฒนาและดูแลเว็บไซต์ ระบบหน้าบ้านและหลังบ้าน','UX/UI Designer':'ออกแบบหน้าจอและประสบการณ์ผู้ใช้ของเว็บและแอป','Digital Marketer':'วางแผนและทำการตลาดออนไลน์ โฆษณา และคอนเทนต์','IT Support':'ดูแลอุปกรณ์ ระบบ และช่วยแก้ปัญหาให้ผู้ใช้งาน','Data Analyst':'วิเคราะห์ข้อมูลเพื่อช่วยตัดสินใจทางธุรกิจ','E-Commerce Specialist':'บริหารร้านค้าออนไลน์ สินค้า และยอดขาย','AI & Technology Specialist':'นำ AI และเทคโนโลยีใหม่มาปรับใช้กับงานธุรกิจ'};
$('#jobs').innerHTML=Object.keys(jobs).map((j,i)=>`<button class="${i?'':'on'}">${j}</button>`).join('');
function job(n){$('#jobinfo').innerHTML=`<h3>${n}</h3><p>${jobs[n]}</p><a class="btn sm" href="#contact">สอบถามเส้นทางนี้</a>`}
job('Web Developer');
$('#jobs').onclick=e=>{if(e.target.tagName!='BUTTON')return;$$('#jobs button').forEach(b=>b.classList.toggle('on',b==e.target));job(e.target.textContent)};

/* ---------- พฤติกรรมของหน้าเว็บ ---------- */
const hideLoader=()=>$('#loader').classList.add('off');
addEventListener('load',()=>setTimeout(hideLoader,Math.max(0,2000-performance.now())));setTimeout(hideLoader,4500);
$('#yr').textContent=new Date().getFullYear()+543;
const words=['ธุรกิจดิจิทัล','เทคโนโลยี','นวัตกรรม'];let wi=0,ci=0,del=false;
(function type(){const w=words[wi],t=$('#typed');t.textContent=w.slice(0,ci);
 if(!del&&ci==w.length){del=true;return setTimeout(type,1800)}
 if(del&&ci==0){del=false;wi=(wi+1)%words.length}ci+=del?-1:1;setTimeout(type,del?50:110)})();
const burger=$('#burger'),menu=$('#menu');
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
const links=$$('#menu a:not(.btn)'),secs=links.map(a=>$(a.getAttribute('href')));
addEventListener('scroll',()=>{const y=scrollY+120;let cur=0;secs.forEach((s,i)=>{if(s.offsetTop<=y)cur=i});links.forEach((a,i)=>a.classList.toggle('on',i==cur));$('#top').classList.toggle('show',scrollY>500);
 $('#heroart').style.transform=`translateY(${Math.min(scrollY,600)*.08}px)`},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)})}else $$('.rv').forEach(el=>el.classList.add('in'));
$('#form').onsubmit=e=>{e.preventDefault();const ok=$('#ok');ok.hidden=false;ok.textContent=`ขอบคุณคุณ${e.target.n.value} ระบบบันทึกข้อความแล้ว (เดโม: ยังไม่ได้ส่งถึงสถานศึกษา — ต้องเชื่อมช่องทางรับข้อความจริงก่อนเปิดใช้งาน)`;e.target.reset()};

/* ===== ลูกเล่นเพิ่มเติม ===== */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// แถบความคืบหน้าการเลื่อน
addEventListener('scroll',()=>{$('#prog').style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
// แสงตามเมาส์
const glow=$('#glow');if(!calm&&matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{glow.style.transform=`translate(${e.clientX-190}px,${e.clientY-190}px)`});
// เครือข่ายอนุภาคใน Hero (ดึงดูดเข้าหาเมาส์)
(function(){const c=$('#net'),x=c.getContext('2d');if(calm)return;let W,H,m={x:-999,y:-999};
 const P=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0006,vy:(Math.random()-.5)*.0006}));
 const rs=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
 c.parentElement.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}});
 (function d(){x.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;
  const px=p.x*W,py=p.y*H,dm=Math.hypot(px-m.x,py-m.y);if(dm<140){p.x+=(m.x-px)*.0004/ (W/1000);p.y+=(m.y-py)*.0004/(H/600)}
  x.fillStyle='rgba(22,139,222,.55)';x.beginPath();x.arc(px,py,2.4,0,7);x.fill()});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot((P[i].x-P[j].x)*W,(P[i].y-P[j].y)*H);if(d<130){x.strokeStyle=`rgba(85,185,242,${.35*(1-d/130)})`;x.beginPath();x.moveTo(P[i].x*W,P[i].y*H);x.lineTo(P[j].x*W,P[j].y*H);x.stroke()}}
  requestAnimationFrame(d)})()})();
// ฟองลอยใน Hero
[[8,12,90],[88,70,130],[50,86,60]].forEach(([l,t,s])=>{const f=document.createElement('i');f.className='float';f.style.cssText=`left:${l}%;top:${t}%;width:${s}px;height:${s}px`;$('#home').appendChild(f)});
// แถบคำเทคโนโลยีเลื่อนวน
const kw=['Web Development','UX/UI Design','Digital Marketing','Artificial Intelligence','Database','E-Commerce','Cyber Security','Digital Content'];
$('#mq').innerHTML=[...kw,...kw].map(k=>`<span>${k}</span>`).join('');
// นับตัวเลขเมื่อเลื่อนถึง
const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);const n=+e.target.dataset.n,s=e.target.dataset.s||'';let t0;
 const st=t=>{t0=t0||t;const k=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.6});
$$('[data-n]').forEach(el=>cnt.observe(el));
// การ์ดเอียง 3 มิติตามเมาส์ (ใช้กับการ์ดที่สร้างทีหลังด้วย)
if(!calm)document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.cards .card');$$('.card.tilt').forEach(o=>{if(o!==c)o.style.transform=''});
 if(!c)return;c.classList.add('tilt');const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
 c.style.transform=`perspective(700px) rotateY(${px*12}deg) rotateX(${-py*12}deg) translateY(-6px)`});
// ปุ่ม: เอฟเฟกต์ระลอกคลื่น + ดึงเข้าหาเมาส์เล็กน้อย
document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);
 s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)});
if(!calm)$$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
// Lightbox: ปุ่มก่อนหน้า/ถัดไป + ลูกศรคีย์บอร์ด
const lb=$('#lb');['pv:‹','nx:›'].forEach(s=>{const[c,t]=s.split(':'),b=document.createElement('button');b.className='nv '+c;b.textContent=t;b.setAttribute('aria-label',c=='pv'?'ภาพก่อนหน้า':'ภาพถัดไป');lb.appendChild(b)});
let cur=0;const figs=()=>$$('#gallery figure');
function show(i){const f=figs();cur=(i+f.length)%f.length;$('#lbimg').innerHTML=art(f[cur].dataset.k,800,520);$('#lbcap').textContent=f[cur].dataset.c}
$('#gallery').addEventListener('click',e=>{const f=e.target.closest('figure');if(f)cur=figs().indexOf(f)});
lb.addEventListener('click',e=>{if(e.target.classList.contains('pv')){e.stopPropagation();show(cur-1)}if(e.target.classList.contains('nx')){e.stopPropagation();show(cur+1)}});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key=='ArrowLeft')show(cur-1);if(e.key=='ArrowRight')show(cur+1)});
