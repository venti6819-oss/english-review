'use strict';
const KEY='english-review-focus251-v1', DAY=86400000, GROUP_SIZE=20;
const focusWords=[1,2,3,5,7,8,10,11,13,17,21,22,26,27,28,32,37,39,40,41,42,43,44,45,46,47,49,51,55,60,65,68,69,70,76,77,78,80,81,84,86,89,90,93,96,100,102,103,107,108,109,110,111,113,114,120,122,123,127,130,134,140,142,143,144,146,147,149,150,153,154,156,157,159,160,162,163,164,165,166,167,168,169,170,171,174,175,176,177,178,179,182,183,184,186,188,191,192,194,195,196,200,201,202,204,209,210,217,231,233,234,238,239,242,252,257,260,261,262,265,268,269,272,273,275,276,278,282,286,287,288,293,295,297,300,302,303,306,308,309,310,311,314,318,319,322,323,325,327,329,330,333,336,339,342,343,344,345,347,350,351,352,353,354,356,357,359,360,361,362,364,367,371,372,373,374,375,376,379,381,382,383,388,389,390,397,398,399,400,404,405,410,412,413,414,415,416,418,422,423,424,428,429,430,433,439,440,441,445,446,449,450,451,452,453,456,458,459,460,461,462,463,464,465,466,467,468,469,471,472,473,475,480,481,483,484,486,487,489,491,492,494,496,499,501,502,503,504,505,507,509].map(index=>courseWords[index]);
const fresh=()=>({version:1,focus251:true,words:focusWords,demo:false,history:{},days:{},exam:'',minutes:20});
let s=fresh(), storageOK=true;
function restore(raw){
  const b=validateBackup(raw);
  const saved=new Map(b.words.map(w=>[key(w),w]));
  b.words=focusWords.map(w=>({...w,star:saved.get(key(w))?.star,note:saved.get(key(w))?.note}));
  if(b.focus251)b.words=validateWords([...b.words,...saved.values()]);
  else {
    delete b.resume;
    delete b.paper;
    delete b.result;
    for(const r of Object.values(b.history))delete r.stage;
    b.focus251=true;
  }
  b.demo=false;
  return b;
}
try {
  const raw=localStorage.getItem(KEY);
  if(raw)s=restore(JSON.parse(raw));
  else {
    const old=JSON.parse(localStorage.getItem('english-review-v1')||'null');
    if(old){
      const saved=new Map((old.words||[]).map(w=>[key(w),w]));
      s.words=focusWords.map(w=>({...w,star:saved.get(key(w))?.star,note:saved.get(key(w))?.note}));
      for(const field of ['exam','theme','accent','minutes'])if(old[field]!=null)s[field]=old[field];
    }
  }
}
catch {storageOK=false;notice('无法读取学习记录。请导出备份或检查浏览器存储。')}
const main=document.querySelector('main'),nav=document.querySelector('nav');
let tab='今日',session=null,mode='随机',filter='全部',query='';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function key(w){return 'w:'+w.en.trim().toLowerCase()+'|'+w.zh.trim()}
const rec=w=>s.history[key(w)];
const dateKey=()=>new Date().toLocaleDateString('sv-SE');
const daysLeft=()=>s.exam?Math.round((Date.parse(s.exam)-Date.parse(dateKey()))/DAY):null;
const mastered=r=>r && !r.stage && r.streak>=3 && r.good/r.total>=.75 && r.dates.length>=3 && r.verified===true;
const weak=w=>rec(w)?.errors>0 && !mastered(rec(w));
function notice(msg){document.querySelector('#notice').textContent=msg}
function save(){try{if(!storageOK)throw Error();localStorage.setItem(KEY,JSON.stringify(s))}catch{notice('自动保存不可用，请在设置中导出备份。')}}
function shuffled(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]= [a[j],a[i]]}return a}
function plan(){
 const unseen=s.words.filter(w=>!rec(w));
 const now=Date.now();
 const due=s.words.filter(w=>!rec(w)?.stage && rec(w)?.due<=now).sort((a,b)=>(sprint()?priority(b)-priority(a):Number(weak(b))-Number(weak(a))) || rec(a).due-rec(b).due);
 const today=s.days[dateKey()]||{total:0,new:0};
 const dailyCapacity=Math.floor(s.minutes*60/20);
 const nextDue=Math.min(...s.words.map(rec).filter(r=>!r?.stage && r?.due>now).map(r=>r.due));
 return {newWords:unseen,due,nextDue,today,dailyCapacity};
}
function distance(a,b){
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1]));row=next}
 return row[b.length];
}
function similar(w){return shuffled(s.words.filter(x=>x.en!==w.en && x.zh!==w.zh)).map(x=>[distance(w.en,x.en),x]).sort((a,b)=>a[0]-b[0]).map(pair=>pair[1])}
function btn(label,fn,container=main,primary=false){const b=document.createElement('button');b.textContent=label;b.classList.toggle('primary',primary);b.onclick=fn;container.append(b);return b}
function startQueue(queue){
  const tasks=plan();
  const words=tasks[queue];
  if(!words.length) return render();
  start(words.slice(0,GROUP_SIZE),queue==='newWords'?'学习新词':'到期复习');
}

function queueButton(queue,count,container){
  const label=queue==='newWords'?'学习新词':'到期复习';
  const button=btn(label,()=>startQueue(queue),container,true);
  button.disabled=count===0;
}

function dailyTasks(){
  const {newWords,due,nextDue,today,dailyCapacity}=plan();
  const panel=document.createElement('section');
  panel.className='card daily';
  const newInfo=newWords.length?'待学 '+newWords.length+' 个':'没有待学新词';
  let reviewInfo=due.length?'待复习 '+due.length+' 个':'暂无到期词';
  if(!due.length && Number.isFinite(nextDue)){
    reviewInfo='下次 '+new Date(nextDue).toLocaleString('zh-CN',{
      month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'
    });
  }
  for(const [queue,count,info,done] of [
    ['newWords',newWords.length,newInfo,'今日已学 '+today.new+' 个'],
    ['due',due.length,reviewInfo,'今日已复习 '+(today.total-today.new-(today.tests||0))+' 次']
  ]){
    const row=document.createElement('div');
    row.className='task';
    row.innerHTML='<div><strong>'+info+'</strong><small>'+done+'</small></div>';
    queueButton(queue,count,row);
    panel.append(row);
  }
  main.append(panel);
  if(today.total>=dailyCapacity && (newWords.length || due.length)){
    const info=document.createElement('p');
    info.textContent='已达到今日时间目标，可以继续学习。';
    main.append(info);
  }
}

function showSchedule(){
  const now=Date.now();
  const dateFormat=new Intl.DateTimeFormat('zh-CN',{month:'numeric',day:'numeric',weekday:'short'});
  const timeFormat=new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
  const today=dateFormat.format(now);
  const tomorrow=new Date(now);
  tomorrow.setDate(tomorrow.getDate()+1);
  const groups=new Map([['现在到期',[]],['今天稍后',[]]]);
  const scheduled=s.words.filter(rec).sort((a,b)=>rec(a).due-rec(b).due);
  for(const word of scheduled){
    const due=rec(word).due;
    const date=dateFormat.format(due);
    let label=date;
    if(due<=now) label='现在到期';
    else if(date===today) label='今天稍后';
    else if(date===dateFormat.format(tomorrow)) label='明天 · '+date;
    if(!groups.has(label)) groups.set(label,[]);
    groups.get(label).push(word);
  }
  const previous=main.querySelector('.schedule');
  const expanded=new Set([...main.querySelectorAll('.schedule details[open]')].map(el=>el.dataset.group));
  const panel=document.createElement('section');
  panel.className='card schedule';
  if(!previous){
    window.scrollTo(0,0);
    main.innerHTML='<h1>复习计划</h1><small>每个词显示下一次复习时间，答题后自动更新。</small>';
    main.append(panel);
    btn('返回今日',render);
  }else previous.replaceWith(panel);
  if(!scheduled.length){
    panel.textContent='学完第一个词后，这里会显示复习时间。';
    btn('学习新词',()=>startQueue('newWords'),panel,true);
    return;
  }
  const dueCount=groups.get('现在到期').length;
  if(dueCount) queueButton('due',dueCount,panel);
  for(const [label,words] of groups){
    const group=document.createElement(words.length?'details':'p');
    panel.append(group);
    if(!words.length){
      group.textContent=label+' · 0 个';
      continue;
    }
    group.dataset.group=label;
    group.open=previous?expanded.has(label):label==='今天稍后' && !dueCount;
    const summary=document.createElement('summary');
    summary.textContent=label+' · '+words.length+' 个';
    group.append(summary);
    for(const word of words){
      const due=rec(word).due;
      const row=document.createElement('div');
      const time=document.createElement('time');
      const name=document.createElement('span');
      time.textContent=(due<=now && dateFormat.format(due)!==today?dateFormat.format(due)+' ':'')+timeFormat.format(due);
      name.textContent=word.en;
      row.append(time,name);
      group.append(row);
    }
  }
}

function finishSession(){
  const {title,i}=session;
  session=null;
  main.innerHTML='<h1>'+esc(title)+' · 本轮完成</h1><p>共完成 '+i+' 题（含强化）。</p>';
  if(tab==='今日'){
    const {newWords,due}=plan();
    if(newWords.length)btn('继续背下一组',()=>startQueue('newWords'),main,true);
    if(due.length) queueButton('due',due.length,main);
  }
  btn('复习计划',()=>{tab='今日';render();showSchedule()});
  btn('返回',render);
}
function memoryContent(w){
  const [example, cue, formation, translation] = memoryByWord.get(w.en+'|'+w.zh) || [w.example,w.hint,w.formation];
  const parts = [];
  if(example) parts.push('<p class="example" lang="en">'+esc(example)+'</p>');
  if(translation) parts.push('<p class="translation">'+esc(translation)+'</p>');
  if(cue) parts.push('<p><b>联想</b> '+esc(cue)+'</p>');
  if(formation) parts.push('<p><b>构词</b> '+esc(formation)+'</p>');
  return parts.join('');
}

function recallCard(w, area){
  const labels = ['不记得','模糊','记得'];

  function reveal(rating,restored=false){
    const elapsed = (Date.now()-session.started)/1000;
    if(!restored)record(w,rating,elapsed);
    drawProgress(w);
    area.innerHTML = '<div class="answer">'+esc(w.pos)+' '+esc(w.zh)+'</div>'+memoryContent(w);
    const near = similar(w).find(x=>!skipInNewStudy(x));
    if(near && distance(near.en,w.en)<=2){
      const line=document.createElement('p');
      line.innerHTML=compare(w,near);
      area.append(line);
    }
    const note=document.createElement('details');
    note.innerHTML='<summary>我的联想'+(w.note?' · '+esc(w.note):'')+'</summary><input aria-label="我的联想" placeholder="记下自己的例句或场景">';
    const input=note.querySelector('input');
    input.value=w.note||'';
    input.oninput=()=>{w.note=input.value;note.querySelector('summary').textContent='我的联想'+(w.note?' · '+w.note:'');save()};
    area.append(note);
    const status=document.createElement('small');
    status.setAttribute('role','status');
    const due=new Date(rec(w).due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    status.textContent=labels[rating]+(rec(w).stage?' · '+(session.steps[session.i] && rating<2?'进度清零，':'')+retryDelay()+'再练':' · 下次复习 '+due);
    area.append(status);
    const actions=document.createElement('div');
    actions.className='actions';
    area.append(actions);
    const mistake=btn('记错了',()=>{
      record(w,0,elapsed,true);
      reveal(0,true);
    },actions);
    if(session.locked) mistake.remove();
    if(rating===0){
      mistake.textContent='已记错';
      mistake.disabled=true;
    }
    nextButton(actions);
  }
  function showRatings(container){
    container.className='ratings';
    for(const rating of [2,1,0]) btn(labels[rating],()=>reveal(rating),container);
  }
  area.innerHTML=session.steps[session.i]===3?'<p>不看提示，完整说出中文释义再判断。</p><div></div>':'<p>先在心里说出中文释义</p><div></div>';
  if(session.rating!==null)reveal(session.rating,true);
  else showRatings(area.lastChild);
}
function render(){
 session=null;nav.replaceChildren();['今日','考试','词库','统计','设置'].forEach(t=>{const b=btn(t,()=>{tab=t;render()},nav);if(tab===t)b.setAttribute('aria-current','page')});
 const days=daysLeft();document.querySelector('#countdown').textContent=days===null?'尚未设置考试日':days<0?'考试日期已过':days===0?'今天考试':'距考试 '+days+' 天';
 main.innerHTML='<h1>'+({今日:'今日学习',考试:'模拟考试',词库:'完整词库',统计:'学习统计',设置:'学习设置'})[tab]+'</h1>';
 if(tab==='今日')return home();
 if(tab==='考试')return examMenu();
 if(tab==='词库')return library();
 if(tab==='统计')return statistics();
 settings();
}
function validateWords(words){if(!Array.isArray(words)||!words.length||words.some(w=>!w||['en','zh'].some(k=>typeof w[k]!=='string'||!w[k].trim())))throw Error('每个词条需要 en 和 zh 字段。');return [...new Map(words.map(w=>[key(w),w])).values()]}
function validateBackup(b){
  if(b?.version!==1 || !b.history || !b.days || !(b.minutes>=1 && b.minutes<=240)){
    throw Error('备份格式无效');
  }
  b.words=validateWords(b.words);
  for(const r of Object.values(b.history)){
    const valid=['total','good','errors','streak','interval','due'].every(k=>Number.isFinite(r?.[k]) && r[k]>=0);
    if(!valid || !Array.isArray(r.dates))throw Error('学习记录无效');
    if(r.fsrs && (!Number.isFinite(r.fsrs.stability)||!Number.isFinite(Date.parse(r.fsrs.last_review))))throw Error('复习参数无效');
  }
  const keys=new Set(b.words.map(key));
  const resume=b.resume;
  if(resume && (!Array.isArray(resume.items)||!resume.items.every(id=>keys.has(id))||
      !resume.items[resume.i]||!Array.isArray(resume.repeated)||typeof resume.title!=='string')){
    delete b.resume;
  }
  for(const name of ['paper','result']){
    const test=b[name];
    if(!test)continue;
    if(!Array.isArray(test.questions)||!test.questions.length||
       !test.questions.every(q=>keys.has(q?.id)&&Array.isArray(q.choices)&&q.choices.every(id=>keys.has(id))&&
         (q.answer?keys.has(q.answer):name==='paper'))||
       (name==='paper'&&!test.questions[test.index])||
       (name==='result'&&(!Number.isFinite(test.percent)||!Number.isFinite(test.correct))))delete b[name];
  }
  return b;
}
function settings(){main.innerHTML+='<form><label>考试日期<input type="date" id="exam"></label><label>每日学习时间（分钟）<input type="number" id="minutes" min="1" max="240" required></label><p>每组最多 20 个新词，每天不限组数。</p><button class="primary">保存计划</button></form><h2>词库与备份</h2><p>导入 JSON 词条数组，必填 en、zh，可附 pos、important、hint。导入的词条将合并到课本词库。</p><label>导入词库或恢复备份<input type="file" accept=".json,application/json"></label>';
 for(const k of ['exam','minutes'])main.querySelector('#'+k).value=s[k];
 main.querySelector('form').onsubmit=e=>{e.preventDefault();s.exam=main.querySelector('#exam').value;s.minutes=+main.querySelector('#minutes').value;notice('');save();render()};
 main.querySelector('[type=file]').onchange=async e=>{try{const raw=JSON.parse(await e.target.files[0].text());if(Array.isArray(raw)){const words=validateWords(raw);if(s.demo){s.history={};s.days={}}s.words=validateWords([...(s.demo?[]:s.words),...words]);s.demo=false}else{const b=restore(raw);if(!confirm('用备份替换当前词库和学习记录？'))return;s=b;applyTheme()}storageOK=true;notice('导入成功');save();render()}catch(err){notice('导入失败。'+err.message)}};
 btn('导出完整备份',exportBackup);
 main.insertAdjacentHTML('beforeend','<h2>显示与发音</h2><label>外观 <select id="theme"><option value="auto">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label><label>发音 <select id="accent"><option value="us">美音</option><option value="uk">英音</option></select></label><small>点单词播放。词典录音不可用时使用设备语音。揭晓后左滑继续，右滑查看上一词。</small>');
 for(const name of ['theme','accent']){
   const select=main.querySelector('#'+name);
   if(s[name])select.value=s[name];
   select.onchange=()=>{s[name]=select.value;applyTheme();save()};
 }
 const p=document.createElement('p');p.textContent='在 iPhone Safari 中，通过分享菜单选择“添加到主屏幕”。';main.append(p);
}
function applyTheme(){
  const dark=s.theme==='dark'||(s.theme!=='light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark',dark);
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
if(!s.backupSince){s.backupSince=Date.now();save()}
applyTheme();
render();
function refreshTasks(){
  if(!document.hidden && main.querySelector('.schedule')) showSchedule();
  if(!document.hidden && main.querySelector('.daily')) render();
}
setInterval(refreshTasks,30000);
document.addEventListener('visibilitychange',refreshTasks);
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>notice('离线资源未能保存，请联网后重新打开。'));

