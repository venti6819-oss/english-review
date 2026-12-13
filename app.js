'use strict';
const KEY='english-review-v1', DAY=86400000;
const fresh=()=>({version:1,words:courseWords,demo:false,history:{},days:{},exam:'',minutes:20,limit:20});
let s=fresh(), storageOK=true;
try { const raw=localStorage.getItem(KEY); if(raw){s=validateBackup(JSON.parse(raw));s.words=validateWords([...courseWords,...(s.demo?[]:s.words)]);s.demo=false} }
catch {storageOK=false;notice('无法读取学习记录。请导出备份或检查浏览器存储。')}
const main=document.querySelector('main'),nav=document.querySelector('nav');
let tab='今日',session=null,mode='随机',filter='全部',query='';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function key(w){return 'w:'+w.en.trim().toLowerCase()+'|'+w.zh.trim()}
const rec=w=>s.history[key(w)];
const dateKey=()=>new Date().toLocaleDateString('sv-SE');
const daysLeft=()=>s.exam?Math.round((Date.parse(s.exam)-Date.parse(dateKey()))/DAY):null;
const mastered=r=>r && r.streak>=3 && r.good/r.total>=.75 && r.dates.length>=3;
const weak=w=>rec(w)?.errors>0 && !mastered(rec(w));
function notice(msg){document.querySelector('#notice').textContent=msg}
function save(){try{if(!storageOK)throw Error();localStorage.setItem(KEY,JSON.stringify(s))}catch{notice('自动保存不可用，请在设置中导出备份。')}}
function shuffled(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]= [a[j],a[i]]}return a}
function plan(){
 const unseen=shuffled(s.words.filter(w=>!rec(w))).sort((a,b)=>Number(!!b.important)-Number(!!a.important));
 const due=s.words.filter(w=>rec(w)?.due<=Date.now()).sort((a,b)=>Number(weak(b))-Number(weak(a)) || rec(a).due-rec(b).due);
 const today=s.days[dateKey()]||{total:0,new:0}, capacity=Math.max(0,Math.floor(s.minutes*60/20)-today.total);
 const days=daysLeft(), studyDays=Math.max(1,(days??1)-(days>3?2:0));
 const target=days===null?s.limit:Math.ceil((unseen.length+today.new)/studyDays);
 const n=Math.min(unseen.length,Math.max(0,Math.min(s.limit,target)-today.new),Math.max(0,capacity-Math.min(due.length,Math.ceil(capacity*.6))));
 const review=due.slice(0,capacity-n);
 return {items:shuffled([...review,...unseen.slice(0,n)]),n,reviews:review.length};
}
function record(w,rating,seconds){
 const id=key(w),old=rec(w), r=old||{total:0,good:0,errors:0,streak:0,dates:[],interval:0};
 const ok=rating>=2;
 r.total++;r.good+=Number(ok);r.errors+=Number(!ok);r.streak=ok?r.streak+1:0;
 if(ok&&!r.dates.includes(dateKey()))r.dates.push(dateKey());
 r.interval=ok?Math.max(.25,(r.interval||.5)*(rating===3?3:2)*(seconds>12?.65:1)*(.6+.4*r.good/r.total)):rating===1?10/1440:2/1440;
 r.interval=Math.min(60,r.interval,Math.max(.25,(daysLeft()<0?120:(daysLeft()??120))/2));
 r.due=Date.now()+DAY*r.interval;s.history[id]=r;
 const d=s.days[dateKey()]||{total:0,new:0};d.total++;if(!old)d.new++;s.days[dateKey()]=d;save();
}
function distance(a,b){
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1]));row=next}
 return row[b.length];
}
function similar(w){return shuffled(s.words.filter(x=>x.en!==w.en && x.zh!==w.zh)).map(x=>[distance(w.en,x.en),x]).sort((a,b)=>a[0]-b[0]).map(pair=>pair[1])}
function btn(label,fn,container=main,primary=false){const b=document.createElement('button');b.textContent=label;b.classList.toggle('primary',primary);b.onclick=fn;container.append(b);return b}
function start(items,quiz=false){session={items,i:0,quiz,shown:false,score:0};advance(false)}
function memoryContent(w){
  const [example, cue, formation] = memoryByWord.get(w.en+'|'+w.zh) || [w.example,w.hint,w.formation];
  const parts = [];
  if(example) parts.push('<p class="example" lang="en">'+esc(example)+'</p>');
  if(cue) parts.push('<p><b>联想</b> '+esc(cue)+'</p>');
  if(formation) parts.push('<p><b>构词</b> '+esc(formation)+'</p>');
  return parts.join('');
}

function recallCard(w, area){
  const labels = ['不记得','模糊','记得'];
  const before = rec(w) ? JSON.stringify(rec(w)) : null;
  const day = dateKey();
  const counts = {...(s.days[day] || {total:0,new:0})};
  let elapsed;
  function reveal(rating){
    if(elapsed === undefined) elapsed = (Date.now()-session.started)/1000;
    if(before) s.history[key(w)] = JSON.parse(before);
    else delete s.history[key(w)];
    s.days[day] = {...counts};
    record(w,rating,elapsed);
    const due = new Date(rec(w).due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    area.innerHTML = '<div class="answer">'+esc(w.pos)+' '+esc(w.zh)+'</div>'+memoryContent(w);
    const near = similar(w)[0];
    if(near && distance(near.en,w.en)<=2){
      const line=document.createElement('p');
      line.textContent='别混淆 · '+near.en+' '+near.zh;
      area.append(line);
    }
    const note=document.createElement('details');
    note.innerHTML='<summary>我的联想'+(w.note?' · '+esc(w.note):'')+'</summary><input aria-label="我的联想" placeholder="记下自己的例句或场景">';
    const input=note.querySelector('input');
    input.value=w.note||'';
    input.oninput=()=>{w.note=input.value;note.querySelector('summary').textContent='我的联想'+(w.note?' · '+w.note:'');save()};
    area.append(note);
    const status=document.createElement('small');
    status.textContent=labels[rating]+' · 下次复习 '+due;
    area.append(status);
    const actions=document.createElement('div');
    actions.className='actions';
    area.append(actions);
    btn('改选',()=>{actions.replaceChildren();showRatings(actions)},actions);
    btn('下一个',()=>advance(),actions,true);
  }
  function showRatings(container){
    container.className='ratings';
    for(const rating of [2,1,0]) btn(labels[rating],()=>reveal(rating),container);
  }
  area.innerHTML='<p>先在心里说出中文释义</p><div></div>';
  showRatings(area.lastChild);
}
function advance(next=true){
 if(next)session.i++;
 window.scrollTo(0,0);
 if(session.i>=session.items.length){main.innerHTML='<h1>本轮完成</h1><p>已练习 '+session.i+' 个词条。'+(session.quiz?'答对 '+session.score+' 题。':'')+'</p>';session=null;btn('返回',render);return}
 const w=session.items[session.i];session.started=Date.now();
 main.innerHTML='<h1>'+(session.quiz?'模拟考试':'主动回忆')+'</h1><section class="card"><small>第 '+(session.i+1)+' / '+session.items.length+' 题</small><h2 class="word"></h2><div id="response"></div></section>';
 const prompt=main.querySelector('.word'),area=main.querySelector('#response');
 if(!session.quiz){
 prompt.textContent=w.en;
 recallCard(w,area);
 return;
 }
 const reverse=mode==='中选英'||(mode==='随机'&&Math.random()<.5),field=reverse?'en':'zh';prompt.textContent=w[reverse?'zh':'en'];
 const used=new Set([w[field]]),others=similar(w).filter(x=>!used.has(x[field])&&used.add(x[field])).slice(0,3);
 if(others.length<3){area.textContent='不同答案不足四项，请补充词库。';btn('下一题',()=>advance(),area);return}
 area.className='choices';shuffled([w,...others]).forEach(x=>btn(x[field],()=>{
 const ok=x===w;session.score+=Number(ok);record(w,ok?2:0,(Date.now()-session.started)/1000);area.className='';area.innerHTML='<strong>'+(ok?'答对了':'再看一遍')+'</strong><p>'+esc(w.en)+' · '+esc(w.zh)+'</p>'+(ok?'':'<p>你选的 '+esc(x.en)+' · '+esc(x.zh)+'</p>');area.insertAdjacentHTML('beforeend',memoryContent(w));btn('下一题',()=>advance(),area,true)},area));
}
function render(){
 session=null;nav.replaceChildren();['今日','考试','词库','统计','设置'].forEach(t=>{const b=btn(t,()=>{tab=t;render()},nav);if(tab===t)b.setAttribute('aria-current','page')});
 const days=daysLeft();document.querySelector('#countdown').textContent=days===null?'尚未设置考试日':days<0?'考试日期已过':days===0?'今天考试':'距考试 '+days+' 天';
 main.innerHTML='<h1>'+({今日:'今日学习',考试:'模拟考试',词库:'完整词库',统计:'学习统计',设置:'学习设置'})[tab]+'</h1>';
 if(tab==='今日'){const p=plan(); main.innerHTML+='<section class="card"><h2>英文回忆中文</h2><p>新词 '+p.n+' 个　到期复习 '+p.reviews+' 个</p></section>';if(p.items.length)btn('开始今日学习',()=>start(p.items),main.lastChild,true);else main.lastChild.innerHTML+='<p>当前任务已完成。</p>';
 const next = s.words.map(rec).filter(r=>r?.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
 if(next){
   const info=document.createElement('p');
   info.textContent='最近一次待复习 · '+new Date(next.due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
   main.append(info);
 }
 const difficult=s.words.filter(weak);
 if(difficult.length)btn('强化错词 · '+difficult.length,()=>start(shuffled(difficult).slice(0,20)));
 if(days===null)btn('设置考试日期',()=>{tab='设置';render()});
 return}
 if(tab==='考试'){const select=document.createElement('select');select.setAttribute('aria-label','题型');['随机','英选中','中选英'].forEach(m=>select.add(new Option(m,m,false,m===mode)));select.onchange=()=>mode=select.value;main.append(select);btn('开始四选一',()=>start(shuffled(s.words).slice(0,20),true),main,true);return}
 if(tab==='词库'){main.innerHTML+='<input id="search" aria-label="搜索词库" placeholder="搜索英文或中文"><div id="filters"></div><ul></ul>';main.querySelector('input').value=query;main.querySelector('input').oninput=e=>{query=e.target.value;list()};['全部','重点','错词','易混'].forEach(f=>btn(f,()=>{filter=f;render()},main.querySelector('#filters'),filter===f));if(filter==='错词'&&s.words.some(weak))btn('强化全部错词',()=>start(shuffled(s.words.filter(weak))),main.querySelector('#filters'));list();return}
 if(tab==='统计'){const rs=Object.values(s.history),sum=f=>rs.reduce((a,r)=>a+r[f],0);main.innerHTML+='<section class="card"><h2>已练 '+rs.length+' / '+s.words.length+' 个词条</h2><p>跨日掌握 '+rs.filter(mastered).length+' 个　待强化 '+s.words.filter(weak).length+' 个</p><p>综合回忆成功率 '+(rs.length?Math.round(100*sum('good')/sum('total'))+'%':'暂无记录')+'</p></section>';return}
 settings();
}
function list(){const ul=main.querySelector('ul');ul.replaceChildren();for(const w of s.words){if(!((w.en+' '+w.zh).toLowerCase().includes(query.trim().toLowerCase())) || filter==='错词'&&!weak(w)||filter==='重点'&&!w.important)continue;
 const near=filter==='易混'?similar(w).filter(x=>distance(w.en,x.en)<=2).slice(0,2):[];if(filter==='易混'&&!near.length)continue;
 const li=document.createElement('li');li.innerHTML='<b>'+esc(w.en)+(w.cet6?'★':'')+'</b> '+esc(w.pos)+' '+esc(w.zh)+(w.important?' · 重点':'')+near.map(x=>'<br><small>'+esc(x.en)+'　'+esc(x.zh)+'</small>').join('');li.insertAdjacentHTML('beforeend','<details><summary>例句与助记</summary>'+memoryContent(w)+esc(w.note)+'</details>');ul.append(li)}if(!ul.children.length)ul.textContent='没有匹配的词条。'}
function validateWords(words){if(!Array.isArray(words)||!words.length||words.some(w=>!w||['en','zh'].some(k=>typeof w[k]!=='string'||!w[k].trim())))throw Error('每个词条需要 en 和 zh 字段。');return [...new Map(words.map(w=>[key(w),w])).values()]}
function validateBackup(b){if(b?.version!==1||!b.history||!b.days||!(b.minutes>=1&&b.minutes<=240)||!(b.limit>=1&&b.limit<=500))throw Error('备份格式无效');b.words=validateWords(b.words);for(const r of Object.values(b.history))if(!Array.isArray(r?.dates)||!['total','good','errors','streak','interval','due'].every(k=>Number.isFinite(r[k])&&r[k]>=0))throw Error('学习记录无效');return b}
function settings(){main.innerHTML+='<form><label>考试日期<input type="date" id="exam"></label><label>每日学习时间（分钟）<input type="number" id="minutes" min="1" max="240" required></label><label>每日新词上限<input type="number" id="limit" min="1" max="500" required></label><button class="primary">保存计划</button></form><h2>词库与备份</h2><p>导入 JSON 词条数组，必填 en、zh，可附 pos、important、hint。导入的词条将合并到课本词库。</p><label>导入词库或恢复备份<input type="file" accept=".json,application/json"></label>';
 for(const k of ['exam','minutes','limit'])main.querySelector('#'+k).value=s[k];
 main.querySelector('form').onsubmit=e=>{e.preventDefault();s.exam=main.querySelector('#exam').value;s.minutes=+main.querySelector('#minutes').value;s.limit=+main.querySelector('#limit').value;notice('');save();render()};
 main.querySelector('[type=file]').onchange=async e=>{try{const raw=JSON.parse(await e.target.files[0].text());if(Array.isArray(raw)){const words=validateWords(raw);if(s.demo){s.history={};s.days={}}s.words=validateWords([...(s.demo?[]:s.words),...words]);s.demo=false}else{const b=validateBackup(raw);if(!confirm('用备份替换当前词库和学习记录？'))return;s=b}storageOK=true;notice('导入成功');save();render()}catch(err){notice('导入失败。'+err.message)}};
 btn('导出完整备份',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='词习-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)});
 const p=document.createElement('p');p.textContent='在 iPhone Safari 中，通过分享菜单选择“添加到主屏幕”。';main.append(p);
}
render();
setInterval(()=>{
  if(tab==='今日' && !session && !main.querySelector('.card')?.querySelector('.word') && main.querySelector('.card')) render();
},30000);
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>notice('离线资源未能保存，请联网后重新打开。'));
