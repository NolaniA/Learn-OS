'use strict';
const KEY='os-academy-progress-v1';
const $=id=>document.getElementById(id);
const blank=()=>({version:1,last:1,lessons:{}});
function validate(p){
 if(!p||p.version!==1||!Number.isInteger(p.last)||p.last<1||p.last>LESSONS.length||!p.lessons||typeof p.lessons!=='object'||Array.isArray(p.lessons))throw Error('รูปแบบ progress ไม่ถูกต้อง');
 const out=blank();out.last=p.last;
 for(const [id,v] of Object.entries(p.lessons)){
  const l=LESSONS.find(x=>String(x.id)===id);if(!l||!v||!Array.isArray(v.steps)||!Array.isArray(v.answers)||typeof v.notes!=='string'||v.notes.length>20000)throw Error('ข้อมูลบทเรียนไม่ถูกต้อง');
  if(v.steps.length>3||v.steps.some((x,i)=>x!==i)||v.answers.length>l.quiz.length||v.answers.some((x,i)=>x!==l.quiz[i].answer)|| (v.answers.length&&v.steps.length!==3))throw Error('ลำดับ step หรือคำตอบไม่ถูกต้อง');
  out.lessons[id]={steps:[...v.steps],answers:[...v.answers],notes:v.notes};
 }
 return out;
}
let state=blank(), storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw)state=validate(JSON.parse(raw));}catch(e){storageOK=false; $('notice').textContent='อ่าน progress เดิมไม่ได้: '+e.message+' — ใช้ Export เพื่อสำรองข้อมูลใหม่';}
let current=state.last, wrong=null;
const status=id=>state.lessons[id]||{steps:[],answers:[],notes:''};
const complete=id=>status(id).steps.length===3&&status(id).answers.length===LESSONS[id-1].quiz.length;
function edit(id){return state.lessons[id]||(state.lessons[id]={steps:[],answers:[],notes:''});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;$('notice').textContent='บันทึกใน browser ไม่สำเร็จ กรุณา Export progress';}}
function escapeHTML(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function rich(x){return x.split('`').map((v,i)=>i%2?'<code>'+escapeHTML(v)+'</code>':escapeHTML(v)).join('');}
function updateSummary(){const n=LESSONS.filter(l=>complete(l.id)).length; $('pct').textContent=Math.round(n/LESSONS.length*100)+'%';$('bar').value=n;$('stats').textContent=`ผ่าน ${n}/${LESSONS.length} บท · Lab ${LESSONS.reduce((s,l)=>s+status(l.id).steps.length,0)}/108 · Quiz ${LESSONS.reduce((s,l)=>s+status(l.id).answers.length,0)}/72`;const next=LESSONS.find(l=>!complete(l.id));$('nextTitle').textContent=next?`${next.id}. ${next.title}`:'จบทุกบทแล้ว!';$('resume').disabled=!next;}
function drawNav(){const q=$('search').value.toLowerCase();let group='';$('nav').replaceChildren();for(const l of LESSONS){if(!(`${l.title} ${l.level} ${l.tools}`.toLowerCase().includes(q)))continue;if(group!==l.level){group=l.level;const h=document.createElement('h3');h.textContent=group;$('nav').append(h);}const b=document.createElement('button');b.textContent=`${complete(l.id)?'✓':status(l.id).steps.length?'◐':'○'} ${String(l.id).padStart(2,'0')} ${l.title}`;if(l.id===current)b.classList.add('current');b.onclick=()=>go(l.id);$('nav').append(b);}}
function go(id){current=id;state.last=id;wrong=null;save();render();$('lesson').focus({preventScroll:true});}
function render(){updateSummary();drawNav();const l=LESSONS[current-1],s=status(current),done=complete(current), qi=s.answers.length;
 let html=`<small>MODULE ${String(l.id).padStart(2,'0')} / 36 · ${escapeHTML(l.level)} · ${l.hours} HRS</small><h2>${escapeHTML(l.title)}</h2><p class="muted">เป้าหมาย: ${escapeHTML(l.goal)}</p><div class="panel"><h3 style="margin-top:0">Concepts / ทฤษฎี</h3><p>${escapeHTML(l.theory)}</p><p><b>Tools:</b> ${escapeHTML(l.tools)}</p></div><h3>Practical Lab · ${s.steps.length}/3</h3><p class="muted">ทำจริงตามลำดับ จดผลจากเครื่อง แล้วกดยืนยันทีละขั้น (ตรวจด้วยตนเอง)</p>`;
 l.steps.forEach((step,i)=>{html+=`<div class="step"><b class="${i<s.steps.length?'done':''}">${i<s.steps.length?'✓ ':''}STEP ${i+1}</b><p>${rich(step)}</p>${i===s.steps.length?`<button class="primary" data-step="${i}">ทำขั้นนี้เสร็จแล้ว</button>`:i>s.steps.length?'<small>ทำขั้นก่อนหน้าให้เสร็จเพื่อปลดล็อก</small>':''}</div>`;});
 html+=`<h3>Lab notes / หลักฐาน</h3><textarea id="notes" maxlength="20000" placeholder="คำสั่งที่ใช้ ผลลัพธ์ ปัญหา สิ่งที่เรียนรู้">${escapeHTML(s.notes)}</textarea><p class="muted">บันทึกอัตโนมัติ · คัดลอก output ที่ไม่เป็นข้อมูลลับลงที่นี่</p><h3>Knowledge Check · ${qi}/${l.quiz.length}</h3>`;
 if(s.steps.length<3)html+='<p class="muted">ทำ Lab ครบ 3 ขั้นก่อนเริ่มตอบคำถาม</p>';
 else if(qi<l.quiz.length){const q=l.quiz[qi];const indices=[0,1,2,3].map(i=>(i+l.id+qi)%4);html+=`<div class="question"><b>ข้อ ${qi+1}. ${escapeHTML(q.question)}</b>${indices.map((n,i)=>`<button class="option" data-answer="${n}">${String.fromCharCode(65+i)}. ${escapeHTML(q.options[n])}</button>`).join('')}${wrong!==null?'<p class="wrong" role="status">ยังไม่ถูก ลองทบทวน Concepts แล้วตอบใหม่</p>':''}</div>`;}
 for(let i=0;i<qi;i++){const q=l.quiz[i];html+=`<div class="feedback">✓ ข้อ ${i+1}: ${escapeHTML(q.options[q.answer])} — ${escapeHTML(q.explanation)}</div>`;}
 if(done)html+='<div class="panel done"><b>✓ ผ่านบทเรียนแล้ว</b> · ทำ Lab ครบและตอบถูกทุกข้อ</div>';
 html+=`<div class="navfoot"><button id="prev" ${current===1?'disabled':''}>← บทก่อนหน้า</button><button id="next" ${current===LESSONS.length?'disabled':''}>บทถัดไป →</button></div>`;
 $('lesson').innerHTML=html;
 $('notes').oninput=e=>{edit(current).notes=e.target.value;save();};
 document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.step),v=edit(current);if(i===v.steps.length){v.steps.push(i);save();render();}});
 document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const v=edit(current),q=l.quiz[v.answers.length],answer=Number(b.dataset.answer);if(v.steps.length!==3||!q)return;if(answer===q.answer){v.answers.push(answer);wrong=null;save();}else wrong=answer;render();});
 $('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);
}
$('search').oninput=drawNav;$('resume').onclick=()=>{const next=LESSONS.find(l=>!complete(l.id));if(next)go(next.id);};
$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='os-academy-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('import').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2000000)throw Error('ไฟล์ใหญ่เกินกำหนด');const p=validate(JSON.parse(await f.text()));if(confirm('แทนที่ progress ปัจจุบันด้วยไฟล์นี้?')){state=p;go(p.last);$('notice').textContent='นำเข้า progress สำเร็จ'+(storageOK?'':' แต่บันทึกใน browser ไม่สำเร็จ');}}catch(err){$('notice').textContent='นำเข้าไม่สำเร็จ: '+err.message;}finally{e.target.value='';}};
$('reset').onclick=()=>{if(confirm('ลบ progress ทั้งหมด? ควร Export ก่อน')){state=blank();go(1);$('notice').textContent='Reset progress แล้ว';}};
$('refs').onclick=()=>{$('lesson').innerHTML=`<h2>References / แหล่งเรียนรู้</h2><p>อ่านเอกสารจากต้นทางและเลือกคู่มือให้ตรงกับ version ของระบบ</p><div class="panel"><p><a href="https://pages.cs.wisc.edu/~remzi/OSTEP/" target="_blank" rel="noopener">Operating Systems: Three Easy Pieces</a> — หนังสือทฤษฎี OS ฟรี</p><p><a href="https://pdos.csail.mit.edu/6.1810/" target="_blank" rel="noopener">MIT 6.1810</a> — xv6 และ kernel labs</p><p><a href="https://github.com/mit-pdos/xv6-riscv" target="_blank" rel="noopener">xv6-riscv source</a></p><p><a href="https://docs.kernel.org/" target="_blank" rel="noopener">Linux Kernel Documentation</a></p><p><a href="https://learn.microsoft.com/en-us/sysinternals/" target="_blank" rel="noopener">Windows Sysinternals</a></p><p><a href="https://docs.docker.com/" target="_blank" rel="noopener">Docker Documentation</a></p><p><a href="https://learn.microsoft.com/en-us/windows/wsl/install" target="_blank" rel="noopener">WSL installation</a></p></div><button id="back">กลับบทเรียน</button>`;$('back').onclick=render;};
render();
