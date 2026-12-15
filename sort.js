'use strict';
const $=selector=>document.querySelector(selector);
const tabs=[...document.querySelectorAll('nav button')];
const storageKey='english-sort-v1';
const id=w=>w.en+'|'+w.zh;
const byId=new Map(courseWords.map(w=>[id(w),w]));
let historyLog=[],marks=new Map(),tab=0,current;
function warn(){ $('#status').textContent='浏览器未能保存分类，请在离开前导出词表。' }
try{
  const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
  historyLog=saved.filter(row=>Array.isArray(row)&&byId.has(row[0])&&[1,2].includes(row[1]));
  marks=new Map(historyLog);
}catch{warn()}
const group=w=>marks.get(id(w))||0;
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(historyLog))}catch{warn()}
}
function change(w,n){
  historyLog.push([id(w),n]);
  marks.set(id(w),n);
  save();
  draw();
}
function rows(){
  const query=$('input').value.toLowerCase().trim();
  return courseWords.filter(w=>group(w)===tab && id(w).toLowerCase().includes(query));
}
function list(){
  const ul=$('ul'),matches=rows();
  ul.replaceChildren();
  $('#export').disabled=!matches.length;
  if(!matches.length)ul.textContent=$('input').value?'没有匹配的词':'这个分类还没有词。';
  for(const w of matches){
    const li=document.createElement('li'),block=document.createElement('div');
    const title=document.createElement('strong'),button=document.createElement('button');
    title.textContent=w.en;
    block.append(title,w.pos+' '+w.zh);
    button.textContent=tab===1?'改为认识':'改为不认识';
    button.onclick=()=>change(w,3-tab);
    li.append(block,button);
    ul.append(li);
  }
}
function draw(){
  window.speechSynthesis?.cancel();
  const total=courseWords.length,counts=[0,0,0];
  courseWords.forEach(w=>counts[group(w)]++);
  tabs.forEach((t,i)=>{
    t.setAttribute('aria-pressed',String(tab===i));
    t.querySelector('b').textContent=counts[i];
  });
  $('#count').textContent='已分 '+marks.size+' / '+total;
  $('#percent').textContent=Math.floor(100*marks.size/total)+'%';
  $('.bar i').style.width=100*counts[2]/total+'%';
  $('.bar i+i').style.width=100*counts[1]/total+'%';
  $('#undo').disabled=!historyLog.length;
  const index=courseWords.findIndex(w=>!group(w));
  current=courseWords[index];
  $('#deck').hidden=!!tab||!current;
  $('#done').hidden=!!tab||!!current;
  $('#results').hidden=!tab;
  if(tab)return list();
  if(!current){
    $('#review').textContent=counts[1]?'查看不认识的词':'查看认识的词';
    $('#review').onclick=()=>select(counts[1]?1:2);
    return;
  }
  $('#number').textContent='No. '+String(index+1).padStart(3,'0');
  $('.term h2').textContent=current.en;
  $('.term h2').classList.toggle('long',current.en.length>12);
  const ipa=pronunciations.get(current.en.toLowerCase())?.[1];
  $('#ipa').textContent=ipa?'/'+ipa+'/':'';
  $('#definition').textContent=current.pos+' '+current.zh;
  $('#definition').hidden=true;
  $('#reveal').textContent='查看释义';
  $('#reveal').setAttribute('aria-expanded','false');
}
function select(n){
  tab=n;
  $('input').value='';
  draw();
  window.scrollTo(0,0);
}
tabs.forEach((button,i)=>button.onclick=()=>select(i));
$('#undo').onclick=()=>{
  const [key]=historyLog.pop();
  marks=new Map(historyLog);
  save();
  select(marks.get(key)||0);
};
$('#reveal').onclick=()=>{
  const show=$('#definition').hidden;
  $('#definition').hidden=!show;
  $('#reveal').textContent=show?'收起释义':'查看释义';
  $('#reveal').setAttribute('aria-expanded',String(show));
};
$('#yes').onclick=()=>change(current,2);
$('#no').onclick=()=>change(current,1);
$('input').oninput=list;
$('#sound').onclick=()=>{
  if(!window.speechSynthesis){$('#status').textContent='当前设备不支持朗读。';return}
  speechSynthesis.cancel();
  const text=pronunciations.get(current.en.toLowerCase())?.[2]||current.en;
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='en-US';
  speechSynthesis.speak(utterance);
};
$('#export').onclick=()=>{
  const lines=rows().map(w=>[w.en,w.pos,w.zh].join('\t'));
  const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.download=(tab===1?'不认识':'认识')+'-'+lines.length+'词.txt';
  link.href=url;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
document.addEventListener('keydown',e=>{
  if(tab||!current||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  const target={ArrowLeft:'#no',ArrowRight:'#yes',' ':'#reveal'}[e.key];
  if(target){e.preventDefault();$(target).click()}
});
draw();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
