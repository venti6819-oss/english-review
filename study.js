const wordFamilies={
  'humiliate':'humiliate 羞辱 → humiliation 羞辱、耻辱。-ion 把动作变成名词。',
  'executive':'联记 execute 执行。executive 作名词指负责执行决策的高管。',
  'vaccination':'vaccine 疫苗 → vaccinate 接种 → vaccination 接种这一过程。',
  'reveal':'联记 veil 面纱。想象揭开面纱，真相露出来。',
  'recognition':'recognize 认出 → recognition 识别。注意词尾从 -ize 变为 -ition。',
  'conservationist':'conserve 保护 → conservation 保护 → conservationist 从事保护的人。',
  'suspicious':'suspicion 怀疑 → suspicious 可疑的、起疑的。-ous 常构成形容词。',
  'survival':'survive 幸存，去 e 加 -al 得 survival。survivor 指幸存者。',
  'strictly speaking':'strict 严格的 + -ly 修饰 speaking。联记 generally speaking 一般来说。',
  'necessity':'necessary 必要的 → necessity 必要性。复数 necessities 常指生活必需品。',
  'identity':'联记 identify 识别、确认身份，ID 是常见缩写。',
  'intellectual':'intellect 智力 + -ual。既可形容智力活动，也可指知识分子。',
  'independence':'in- 否定 + dependence 依赖。independent 是对应形容词。',
  'competition':'compete 竞争 → competition 竞赛。competitor 是参赛者。',
  'typical':'type 类型 + -ical，想象最能代表这一类的样本。',
  'unexpectedly':'expect 预期 → expected 预料中的 → unexpected 出乎意料的，再加 -ly 修饰动作。',
  'extensive':'extend 延伸 → extension 延伸、扩展 → extensive 范围广的。',
  'messiness':'mess 杂乱 → messy 杂乱的 → messiness 杂乱的状态，y 变 i 加 -ness。',
  'habitual':'habit 习惯 + -ual 构成形容词。habitually 表示习惯性地。',
  'nourish':'nourish 滋养 + -ment → nourishment 营养、滋养。',
  'assessment':'assess 评估 + -ment 构成名词。',
  'assess':'assess 评估 → assessment 评估结果。注意两组双 s，区别 access 进入。'
};
memoryRows.forEach((row,i)=>{
  const en=courseWords[i].en;
  if(Object.hasOwn(wordFamilies,en)) row[2]=wordFamilies[en];
  row[3]=translations[i];
});
const scheduler=FSRS.fsrs({request_retention:0.9,enable_fuzz:false});
const levels=['未学习','陌生','模糊','熟悉','掌握'];
const sprint=()=>daysLeft()!==null && daysLeft()>=0 && daysLeft()<=3;
function level(w){
  const r=rec(w);
  if(!r) return 0;
  if(r.stage) return r.streak || r.rating===1 ? 2 : 1;
  if(mastered(r)) return 4;
  if(r.rating===1) return 2;
  if(!r.streak) return 1;
  return r.streak>=2 && r.good/r.total>=.6 ? 3 : 2;
}
function priority(w){
  return Number(weak(w))*5 + Number(!!w.important)*2 + Number(level(w)<3);
}
function schedule(w,rating,seconds,exam=false){
  const id=key(w),old=rec(w);
  const r=old||{total:0,good:0,errors:0,streak:0,dates:[],interval:0};
  const now=new Date();
  const previous=r.fsrs ? {...r.fsrs,due:new Date(r.due),last_review:new Date(r.fsrs.last_review)} : FSRS.createEmptyCard(now);
  const ok=rating>=2;
  const grade=ok ? (seconds>12?FSRS.Rating.Hard:FSRS.Rating.Good) : FSRS.Rating.Again;
  const card=scheduler.next(previous,now,grade).card;
  let interval=card.due.getTime()-now.getTime();
  if(!ok) interval=(rating===1?10:2)*60000;
  const left=daysLeft();
  if(left!==null && left>=0) interval=Math.min(interval,Math.max(.125,left/2)*DAY);
  r.due=now.getTime()+interval;
  card.due=new Date(r.due);
  r.fsrs=card;
  r.interval=interval/DAY;
  r.rating=rating;
  r.total++;
  r.good+=Number(ok);
  r.errors+=Number(!ok);
  r.streak=ok?r.streak+1:0;
  if(ok && !exam && !r.dates.includes(dateKey())) r.dates.push(dateKey());
  if(!ok) r.verified=false;
  if(exam){
    r.tests=(r.tests||0)+1;
    r.passed=(r.passed||0)+Number(ok);
    r.verified=ok;
  }
  s.history[id]=r;
  const counts=s.days[dateKey()] ||= {total:0,new:0};
  counts.total++;
  if(exam) counts.tests=(counts.tests||0)+1;
  else if(!old) counts.new++;
}
const roundLabels=['再回忆','四选一','再回忆','四选一'];
const isChoiceStep=step=>step===2 || step===4;
function record(w,rating,seconds,correction=false){
  if(correction){
    const previous=session.before;
    if(previous) s.history[key(w)]=previous;
    else delete s.history[key(w)];
    const day=s.days[session.day];
    day.total--;
    if(!previous) day.new--;
  }else{
    session.before=rec(w)?JSON.parse(JSON.stringify(rec(w))):null;
    session.day=dateKey();
  }
  const step=session.steps[session.i];
  schedule(w,rating,seconds,isChoiceStep(step));
  if(!session.before && step===0)rec(w).firstRemembered=rating===2;
  rec(w).stage=rating<2 ? 1 : step>0 && step<roundLabels.length ? step+1 : 0;
  if(isChoiceStep(step) && rating<2) rec(w).confused=session.quiz.answer;
  session.rating=rating;
  checkpoint();
}

function start(items,title='错词强化'){
  if(!items.length) return;
  if(s.resume && s.words.some(w=>rec(w)?.stage)){
    return resumeStudy();
  }
  session={items,i:0,title,repeated:[],steps:items.map(()=>0),rating:null};
  advance(false);
}
function checkpoint(){
  s.resume={...session,items:session.items.map(key)};
  save();
}
function resumeStudy(){
  const map=new Map(s.words.map(w=>[key(w),w]));
  const items=s.resume.items.map(id=>map.get(id));
  if(items.some(w=>!w)){delete s.resume;save();return render()}
  session={...s.resume,items};
  if(!session.steps){
    session.steps=items.map(()=>0);
    if(session.rating!==null && session.rating<2)rec(items[session.i]).stage=1;
  }
  advance(false);
}
function drawProgress(w){
  const step=session.steps[session.i];
  if(step===-1)return;
  const answered=session.rating!==null;
  const next=answered?rec(w).stage:step;
  const count=next?next-1:answered?roundLabels.length:0;
  const labels=roundLabels;
  const panel=main.querySelector('.rounds');
  const message=answered
    ? count===labels.length ? (step?'四关全亮，本轮过关':'记得，直接过关')
      : (step && !count?'进度清零，':'')+'隔 5 个词后'+(next===4?'做最后一次四选一':next===2?'做四选一':'再次回忆')
    : step?'第 '+step+' 关 · 已通过 '+count+' 关':'选「记得」直接过关，忘词进入四关强化';
  panel.innerHTML='<div class="track" aria-hidden="true">'+labels.map((label,i)=>
    '<span class="'+(i<count?'lit':!answered&&step===i+1?'current':'')+'">'+label+'</span>'
  ).join('')+'</div><small>'+message+'</small>';
  panel.querySelector('small').setAttribute('aria-label','已亮 '+count+' 个圆圈。'+message);
}
function skipInNewStudy(w){
  if(session?.title!=='学习新词')return false;
  const r=rec(w);
  // Older saves did not store the first response.
  return r && !r.stage && (r.firstRemembered ?? (r.errors===0 && r.good>(r.tests||0)));
}
function cleanSavedQueue(){
  if(session.title!=='学习新词')return;
  const {items,steps,i}=session;
  const used=new Set(items.slice(i).map(x=>x.en));
  for(let j=items.length-1;j>=i;j--){
    if(j===i && session.rating!==null)continue;
    if(steps[j]>0 || !skipInNewStudy(items[j]))continue;
    const replacement=steps[j]===-1 && s.words.find(x=>!used.has(x.en) && !rec(x)?.stage && !skipInNewStudy(x));
    if(replacement){
      items[j]=replacement;
      used.add(replacement.en);
    }else{
      items.splice(j,1);
      steps.splice(j,1);
    }
    if(j===i)session.quiz=null;
  }
  if(session.rating===null && session.quiz?.choices.some(id=>s.words.some(x=>key(x)===id && skipInNewStudy(x))))session.quiz=null;
}
function insertRetry(w,stage){
  const {items,steps,i}=session;
  const target=i+6;
  // Earlier retries are already due before this slot. Only pad a short tail.
  if(items.length<target){
    const used=new Set(items.slice(i).map(x=>x.en));
    const pool=s.words.filter(x=>!x.supplement || rec(x));
    for(const x of [...items.slice(0,i).reverse(),...pool.filter(rec),...pool,...s.words.filter(x=>x.supplement && !rec(x))]){
      if(items.length>=target)break;
      if(used.has(x.en)||rec(x)?.stage||skipInNewStudy(x))continue;
      used.add(x.en);
      items.push(x);
      steps.push(-1);
    }
  }
  items.splice(target,0,w);
  steps.splice(target,0,stage);
}
// Keep four choices even when almost the whole course was known at first sight.
const spareChoices=[
  {en:'lantern',zh:'灯笼'},
  {en:'orchard',zh:'果园'},{en:'pebble',zh:'鹅卵石'},
  {en:'compass',zh:'指南针'},{en:'fountain',zh:'喷泉'}
];
function choiceCard(w,area,practice){
  const words=new Map(s.words.map(x=>[key(x),x]));
  for(const x of spareChoices)if(!words.has(key(x)))words.set(key(x),x);
  const q=session.quiz ||= questionFor(w,'英选中');
  checkpoint();
  area.innerHTML='<p>'+(practice?'间隔练习 · 不计入进度':'请选择对应的中文释义')+'</p><div class="choices"></div>';
  for(const id of q.choices){
    const button=btn(words.get(id).zh,()=>{
      if(q.answer)return;
      q.answer=id;
      const rating=id===q.id?2:0;
      if(practice)session.rating=rating;
      else record(w,rating,(Date.now()-session.started)/1000);
      choiceCard(w,area,practice);
    },area.lastChild,q.answer===id);
    button.disabled=!!q.answer;
  }
  if(q.answer){
    area.insertAdjacentHTML('beforeend',explain(q,words));
    if(!practice)drawProgress(w);
    btn('下一个',()=>advance(),area,true);
  }
}
function advance(next=true){
  if(next){
    if(session.rating===null)return;
    const word=session.items[session.i];
    if(session.steps[session.i]!==-1 && rec(word).stage)insertRetry(word,rec(word).stage);
    session.quiz=null;
    session.i++;
    session.rating=null;
    session.before=null;
    session.locked=false;
  }
  if(!next)cleanSavedQueue();
  window.scrollTo(0,0);
  if(session.i>=session.items.length){
    delete s.resume;
    save();
    return finishSession();
  }
  checkpoint();
  const w=session.items[session.i];
  session.started=Date.now();
  main.innerHTML='<h1>'+esc(session.title)+'</h1><section class="card"><small>第 '+(session.i+1)+' / '+session.items.length+' 题</small><h2 class="word"></h2><div class="tools"></div><div id="response"></div></section>';
  const word=main.querySelector('.word');
  word.textContent=w.en;
  const bar=main.querySelector('.tools');
  word.onclick=()=>bar.querySelector('.speaker').click();
  wordTools(w,bar);
  const step=session.steps[session.i];
  if(step===-1)main.querySelector('.card small').textContent+=' · 间隔练习';
  else {
    word.insertAdjacentHTML('beforebegin','<div class="rounds" role="status" aria-atomic="true"></div>');
    drawProgress(w);
  }
  const area=main.querySelector('#response');
  if(isChoiceStep(step) || step===-1)choiceCard(w,area,step===-1);
  else recallCard(w,area);
}
let audioPlayer;
function pronounce(w,info){
  const accent=s.accent==='uk'?'uk':'us';
  const text=pronunciations.get(w.en.toLowerCase())?.[2] ||
    w.en.replace(/\([^)]*\)/g,'').replace(/sb\./g,'somebody').replace(/sth\./g,'something').split('/')[0].trim();
  if(audioPlayer) audioPlayer.pause();
  audioPlayer=null;
  window.speechSynthesis?.cancel();
  function speak(){
    if(!info.isConnected)return;
    if(!window.speechSynthesis){info.textContent='设备不支持朗读';return}
    const speech=new SpeechSynthesisUtterance(text);
    speech.lang=accent==='uk'?'en-GB':'en-US';
    speech.rate=.88;
    speech.voice=speechSynthesis.getVoices().find(v=>v.lang===speech.lang && v.localService)||null;
    speech.onerror=()=>{info.textContent='请检查设备英语语音包'};
    info.textContent='设备朗读';
    speechSynthesis.speak(speech);
  }
  if(!navigator.onLine || !/^[a-z]+$/i.test(text) || !memoryByWord.has(w.en+'|'+w.zh)) return speak();
  const player=new Audio('https://api.dictionaryapi.dev/media/pronunciations/en/'+text.toLowerCase()+'-'+accent+'.mp3');
  audioPlayer=player;
  info.textContent='加载中…';
  const timeout=setTimeout(()=>{if(player===audioPlayer){player.pause();audioPlayer=null;speak()}},2600);
  player.play().then(()=>{
    clearTimeout(timeout);
    if(player===audioPlayer) info.textContent='词典录音';
  }).catch(()=>{
    clearTimeout(timeout);
    if(player===audioPlayer) speak();
  });
}
function pronunciationRow(w){
  const row=document.createElement('div');
  row.className='pronunciation';
  const uk=s.accent==='uk';
  const label=(uk?'播放英音':'播放美音')+' · '+w.en;
  const info=document.createElement('small');
  info.setAttribute('role','status');
  const speaker=btn('',()=>pronounce(w,info),row);
  speaker.className='speaker';
  speaker.setAttribute('aria-label',label);
  speaker.title=label;
  speaker.innerHTML='<span aria-hidden="true">🔊</span>';
  const entry=pronunciations.get(w.en.toLowerCase());
  const ipa=entry?.[uk?0:1] || (uk?w.ipaUK:w.ipaUS) || w.ipa;
  if(ipa){
    const transcription=document.createElement('span');
    transcription.lang=uk?'en-GB':'en-US';
    transcription.textContent='/'+ipa+'/';
    row.append(transcription);
  }
  row.append(info);
  return row;
}
function wordTools(w,bar){
  bar.append(pronunciationRow(w));
  const star=btn(w.star?'★ 已收藏':'☆ 收藏',()=>{
    w.star=!w.star;
    star.textContent=w.star?'★ 已收藏':'☆ 收藏';
    save();
  },bar);
}
function diffWord(a,b){
  let first=0,last=0;
  while(first<a.length && a[first]===b[first]) first++;
  while(last<Math.min(a.length,b.length)-first && a[a.length-1-last]===b[b.length-1-last]) last++;
  return esc(a.slice(0,first))+'<mark>'+esc(a.slice(first,a.length-last))+'</mark>'+esc(a.slice(a.length-last));
}
function compare(w,x){
  return '<p class="compare">'+diffWord(w.en,x.en)+' · '+esc(w.zh)+'<br>'+diffWord(x.en,w.en)+' · '+esc(x.zh)+'</p>';
}
let originX,originY;
main.addEventListener('touchstart',e=>{
  originX=e.touches[0].clientX;
  originY=e.touches[0].clientY;
  if(e.target.closest('input,button,summary,select')||e.touches.length>1) originX=null;
},{passive:true});
main.addEventListener('touchend',e=>{
  if(originX===null || !session) return;
  const dx=e.changedTouches[0].clientX-originX;
  if(Math.abs(dx)<70 || Math.abs(dx)<2*Math.abs(e.changedTouches[0].clientY-originY)) return;
  if(dx<0 && session.rating!==null) advance();
  if(dx>0 && session.i>0){
    const prev=session.items[session.i-1];
    const panel=document.createElement('dialog');
    panel.innerHTML='<h2>'+esc(prev.en)+'</h2>'+esc(prev.zh)+memoryContent(prev);
    panel.querySelector('h2').after(pronunciationRow(prev));
    btn('回到当前词',()=>panel.close(),panel,true);
    panel.onclose=()=>panel.remove();
    document.body.append(panel);
    panel.showModal();
  }
},{passive:true});
function examMenu(){
  main.insertAdjacentHTML('beforeend','<section class="card" id="examPanel"><label>题型 <select id="direction"><option>随机</option><option>英选中</option><option>中选英</option></select></label><label>题量 <select id="size"><option>20</option><option>50</option><option>100</option></select></label><p>模拟考试交卷后统一评分，练习模式逐题反馈。</p></section>');
  const panel=main.querySelector('#examPanel');
  if(s.paper) btn('继续答题 · '+(s.paper.index+1)+' / '+s.paper.questions.length,examQuestion,panel,true);
  btn('开始模拟考试',()=>beginExam(false),panel,true);
  btn('开始四选一',()=>beginExam(true),panel);
  const pending=s.words.filter(w=>rec(w)?.streak && !rec(w).verified);
  if(pending.length)btn('验证回忆 · '+pending.length,()=>beginExam(true,pending),panel);
  if(s.result) btn('上次成绩 · '+s.result.percent+' 分',examResult);
}
const meaningGroups=[
 ['memento','souvenir'],['disaster','catastrophe'],['proof','evidence'],['assess','size up'],
 ['accomplishment','feat'],['excitement','thrill'],['over and over','repeatedly'],
 ['magnificent','glorious'],['community','colony'],['sprint','outrun'],['brief','for a moment'],
 ['preserve','maintain'],['profession','craft'],['typical','habitual'],['vision','fantasy','daydream'],
 ['tension','intensity'],['amaze','startle'],['gaze','glimpse','scan']
];
function questionFor(w,direction){
  const reverse=direction==='中选英'||(direction==='随机'&&Math.random()<.5);
  const field=reverse?'en':'zh';
  const used=new Set([w[field]]);
  const group=meaningGroups.find(g=>g.includes(w.en))||[];
  const candidates=similar(w).filter(x=>!rec(x)?.stage && !skipInNewStudy(x));
  const preferred=candidates.filter(x=>key(x)===rec(w)?.confused)
    .concat(candidates.filter(x=>group.includes(x.en)));
  const options=[w];
  const fallback=session?.title==='学习新词'?spareChoices.filter(x=>!s.words.some(y=>y.en===x.en)):[];
  for(const x of [...preferred,...candidates,...fallback]){
    if(used.has(x[field]))continue;
    used.add(x[field]);
    options.push(x);
    if(options.length===4)break;
  }
  return {id:key(w),reverse,choices:shuffled(options.map(key))};
}
function beginExam(instant,pool=s.words){
  if(s.paper && !confirm('开始新试卷会替换未完成的答题进度，继续吗？'))return;
  const count=Number(main.querySelector('#size').value);
  const direction=main.querySelector('#direction').value;
  const selected=shuffled(pool);
  if(sprint())selected.sort((a,b)=>priority(b)-priority(a));
  const questions=selected.slice(0,count).map(w=>questionFor(w,direction));
  s.paper={questions,index:0,instant};
  save();
  examQuestion();
}
function examQuestion(){
  const paper=s.paper;
  const q=paper.questions[paper.index];
  const words=new Map(s.words.map(w=>[key(w),w]));
  const w=words.get(q.id);
  const started=Date.now();
  window.scrollTo(0,0);
  main.innerHTML='<h1>'+(paper.instant?'即时练习':'模拟考试')+'</h1><section class="card"><small>第 '+(paper.index+1)+' / '+paper.questions.length+' 题</small><h2 class="word">'+esc(q.reverse?w.zh:w.en)+'</h2><div class="choices"></div></section>';
  const panel=main.querySelector('.card');
  if(!q.reverse)panel.querySelector('.word').after(pronunciationRow(w));
  const choices=panel.querySelector('.choices');
  for(const id of q.choices){
    const x=words.get(id);
    const button=btn(x[q.reverse?'en':'zh'],()=>{
      q.answer=id;
      q.seconds=(Date.now()-started)/1000;
      if(paper.instant) grade(q,words);
      save();
      examQuestion();
    },choices,id===q.answer);
    button.disabled=paper.instant && !!q.answer;
  }
  if(q.answer && paper.instant){
    if(q.reverse)panel.append(pronunciationRow(w));
    panel.insertAdjacentHTML('beforeend',explain(q,words));
  }
  if(!paper.instant && paper.index) btn('上一题',()=>{paper.index--;save();examQuestion()},panel);
  const last=paper.index===paper.questions.length-1;
  const next=btn(last?'交卷':'下一题',()=>{
    if(!last){paper.index++;save();return examQuestion()}
    if(!paper.instant) for(const item of paper.questions)grade(item,words);
    const correct=paper.questions.filter(item=>item.answer===item.id).length;
    s.result={questions:paper.questions,correct,percent:Math.round(correct*100/paper.questions.length)};
    delete s.paper;
    save();
    examResult();
  },panel,true);
  next.disabled=!q.answer;
}
function grade(q,words){
  const w=words.get(q.id);
  const passed=q.id===q.answer;
  schedule(w,passed?2:0,q.seconds,true);
  if(!passed)rec(w).confused=q.answer;
  if(s.resume && s.resume.items[s.resume.i]===q.id && s.resume.rating!==null) s.resume.locked=true;
}
function explain(q,words){
  const w=words.get(q.id);
  return (q.answer===q.id?'<p>答对了 · '+esc(w.en)+' '+esc(w.zh)+'</p>':'<b>正确答案与误选项</b>'+compare(w,words.get(q.answer)))+memoryContent(w);
}
function examResult(){
  const words=new Map(s.words.map(w=>[key(w),w]));
  const result=s.result;
  main.innerHTML='<h1>'+result.percent+' 分</h1><p>答对 '+result.correct+' / '+result.questions.length+' 题</p>';
  btn('返回考试',render);
  const wrong=result.questions.filter(q=>q.answer!==q.id);
  if(wrong.length)btn('重练本卷错词',()=>start(wrong.map(q=>words.get(q.id))),main,true);
  for(const q of result.questions){
    const right=q.answer===q.id;
    main.insertAdjacentHTML('beforeend','<details '+(right?'':'open')+'><summary>'+(right?'✓ ':'✗ ')+esc(words.get(q.id).en)+'</summary>'+explain(q,words)+'</details>');
  }
  window.scrollTo(0,0);
}
function dayOffset(n){
  const date=new Date();
  date.setDate(date.getDate()+n);
  return date.toLocaleDateString('sv-SE');
}
function weekChart(){
  const counts=Array(7).fill(0);
  for(const w of s.words){
    const r=rec(w);
    if(!r)continue;
    const day=new Date(r.due).toLocaleDateString('sv-SE');
    const index=Math.max(0,Math.round((Date.parse(day)-Date.parse(dateKey()))/DAY));
    if(index<7)counts[index]++;
  }
  const peak=Math.max(1,...counts);
  const chart=document.createElement('section');
  chart.className='week';
  chart.innerHTML='<h2>未来七天复习</h2>';
  btn('复习计划',showSchedule,chart);
  const graph=document.createElement('div');
  graph.className='graph';
  counts.forEach((n,i)=>{
    const label=i===0?'今天':dayOffset(i).slice(5).replace('-','/');
    graph.insertAdjacentHTML('beforeend','<div><b>'+n+'</b><i style="height:'+Math.max(3,54*n/peak)+'px"></i><small>'+label+'</small></div>');
  });
  chart.append(graph);
  main.append(chart);
}
function home(){
  const learned=s.words.filter(w=>rec(w) && !rec(w).stage).length;
  const pending=s.words.filter(w=>rec(w)?.stage).length;
  const {newWords,due}=plan();
  const percent=Math.round(learned*100/s.words.length);
  main.innerHTML='<section class="overview"><small>大学英语 II</small><h1>今日学习</h1><div>已过关 '+learned+' / '+s.words.length+'<b>'+percent+'%</b></div><progress max="'+s.words.length+'" value="'+learned+'"></progress><small>今日剩余约 '+Math.ceil((newWords.length+due.length)/3)+' 分钟</small></section>';
  if(pending)main.insertAdjacentHTML('beforeend','<p>'+pending+' 个词强化中 · 每隔 5 词依次回忆、四选一、再回忆、四选一。答错从第 1 步重新开始。</p>');
  if(s.resume)btn('继续上次 · '+s.resume.title+' '+(s.resume.i+1)+' / '+s.resume.items.length,resumeStudy,main,true);
  if(sprint()){
    const urgent=shuffled(s.words.filter(w=>rec(w) && (weak(w)||w.important||level(w)<3)));
    urgent.sort((a,b)=>priority(b)-priority(a));
    if(urgent.length)btn('考前冲刺 · 重点与薄弱词',()=>start(urgent.slice(0,20),'考前冲刺'),main,true);
  }
  dailyTasks();
  main.insertAdjacentHTML('beforeend','<p><a href="sort.html" style="color:inherit">词汇初筛 · 分出认识和不认识的词</a></p>');
  main.insertAdjacentHTML('beforeend','<details class="rules"><summary>四个圆圈怎么点亮？</summary><p>第一次就记得，四个圆圈一起亮。选「模糊」「不记得」或「记错了」，就从空心圈开始。</p><ol><li>再次回忆，想出中文后选「记得」。</li><li>四选一，选对中文释义。</li><li>再回忆，不看选项说出词义。</li><li>最后再做一次四选一，答对才过关。</li></ol><p>每次隔 5 个其他词再问。通过一关亮一圈，四圈全亮就过关。任一关答错或想不清，四圈全灭，隔 5 个词从头再来。</p><p>本轮词数不足时，用不计分的间隔练习补足。过关后仍会按复习计划回顾。</p></details>');
  const links=document.createElement('div');
  links.className='shortcuts';
  const errors=s.words.filter(weak);
  btn('错词强化 · '+errors.length,()=>start(shuffled(errors).slice(0,20)),links).disabled=!errors.length;
  btn('易混词辨析',()=>{tab='词库';filter='易混';query='';render()},links);
  main.append(links);
  weekChart();
  if(!s.exam)btn('设置考试日期',()=>{tab='设置';render()});
  if((learned || pending) && Date.now()-(s.lastBackup||s.backupSince||0)>=7*DAY){
    btn('学习记录待备份 · 立即导出',exportBackup);
  }
}
function statistics(){
  const records=s.words.map(rec).filter(Boolean);
  const sum=k=>records.reduce((total,r)=>total+(r[k]||0),0);
  const tested=records.filter(r=>r.tests).length;
  const passed=records.filter(r=>r.verified).length;
  let streak=0;
  const start=s.days[dateKey()]?.total?0:1;
  while(s.days[dayOffset(-start-streak)]?.total)streak++;
  main.insertAdjacentHTML('beforeend','<section class="card"><h2>考试准备度 '+(tested?Math.round(100*passed/s.words.length)+'%':'待检测')+'</h2><p>最近一次测试答对的词占全词库的比例，后续遗忘会扣除。</p><p>已测 '+tested+' / '+s.words.length+' 个 · 测试正确率 '+(tested?Math.round(100*sum('passed')/sum('tests'))+'%':'—')+'</p><small>综合回忆成功率 '+(records.length?Math.round(100*sum('good')/sum('total'))+'%':'—')+'</small></section><h2>记忆分层</h2>');
  levels.forEach((label,i)=>btn(label+' '+s.words.filter(w=>level(w)===i).length,()=>{tab='词库';query='';filter=label;render()}));
  main.insertAdjacentHTML('beforeend','<h2>连续学习 '+streak+' 天</h2><small>近 84 天 · 颜色越深，练习次数越多</small><div class="heat"></div>');
  const heat=main.querySelector('.heat');
  for(let i=-83;i<=0;i++){
    const date=dayOffset(i),count=s.days[date]?.total||0;
    const cell=document.createElement('span');
    cell.title=date+' · '+count+' 次';
    cell.setAttribute('aria-label',cell.title);
    cell.style.opacity=count?Math.min(1,.35+count/80):.09;
    heat.append(cell);
  }
}
function exportBackup(){
  const url=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='词习-'+dateKey()+'.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  s.lastBackup=Date.now();
  save();
}
function library(){
  main.insertAdjacentHTML('beforeend','<input id="search" aria-label="搜索词库" placeholder="搜索英文或中文"><div id="filters"></div><ul></ul>');
  const search=main.querySelector('input');
  search.value=query;
  search.oninput=()=>{query=search.value;list()};
  const filters=main.querySelector('#filters');
  for(const f of ['全部','重点','错词','易混','收藏',...levels]){
    btn(f,()=>{filter=f;render()},filters,filter===f);
  }
  list();
}
function list(){
  const ul=main.querySelector('ul');
  ul.replaceChildren();
  const matched=[];
  for(const w of s.words){
    if(!(w.en+' '+w.zh).toLowerCase().includes(query.trim().toLowerCase()))continue;
    if(filter==='错词'&&!weak(w)||filter==='重点'&&!w.important||filter==='收藏'&&!w.star)continue;
    if(levels.includes(filter)&&filter!==levels[level(w)])continue;
    const near=filter==='易混'?s.words.filter(x=>x.en!==w.en && Math.abs(x.en.length-w.en.length)<=2 && distance(w.en,x.en)<=2).slice(0,3):[];
    if(filter==='易混'&&!near.length)continue;
    matched.push(w);
    const li=document.createElement('li');
    li.innerHTML='<b>'+esc(w.en)+(w.cet6?'★':'')+'</b> '+esc(w.pos)+' '+esc(w.zh)+(w.important?' · 重点':'')+' <small>'+levels[level(w)]+'</small>'+near.map(x=>compare(w,x)).join('')+'<details><summary>例句与助记</summary>'+memoryContent(w)+esc(w.note)+'</details>';
    li.firstChild.after(pronunciationRow(w));
    btn(w.star?'取消收藏':'收藏',()=>{w.star=!w.star;save();list()},li.lastChild);
    ul.append(li);
  }
  if(!matched.length)ul.textContent='没有匹配的词条。';
  else if(['收藏','错词','重点','易混'].includes(filter)){
    const action=btn('练习'+filter+' · '+matched.length,()=>start(shuffled(matched),filter+'练习'),ul,true);
    ul.prepend(action);
  }
}
