'use strict';
// A local preview can link to an explicitly configured release repository.
function issueRepo(loc,configured,local){
 if(local)return configured||'';
 if(loc.protocol!=='https:')return '';
 if(configured)return configured;
 const owner=/^([a-z0-9-]+)\.github\.io$/i.exec(loc.hostname)?.[1];
 const project=loc.pathname?.split('/')[1];
 return owner&&/^[\w.-]+$/.test(project)&&project!=='index.html'?owner+'/'+project:'';
}
function createFeedback(){
 const repo=issueRepo(location,window.library.feedbackRepo,preview);
 let issues='';
 const dialog=$('report'),input=$('remark'),category=$('problem');
 const status=$('reportStatus'),state=$('feedbackState');
 let active=false,selected=null,notes={},threads=[],request=0,storageOK=true;
 const key=()=>`cifra-feedback:${viewed.id}:${viewed.sha256}`;
 const revision=()=>viewed.sha256.slice(0,12);
 const slot=(i,n)=>`${i}/${n}`;
 const onBar=(i,n)=>threads.filter(t=>t.part===i&&t.bar===n);
 function readNotes(){
   notes={};storageOK=true;
   try{
     const saved=JSON.parse(localStorage.getItem(key())||'{}');
     for(const [k,v] of Object.entries(saved)){
       if(/^[0-2]\/[1-9]\d*$/.test(k)&&typeof v?.text==='string'&&typeof v.type==='string')notes[k]=v;
     }
   }catch{storageOK=false}
 }
 function summary(){
   const count=Object.keys(notes).length;
   $('exportNotes').hidden=!count;
   $('exportNotes').textContent=`导出本曲笔记 (${count})`;
   if(!issues)state.textContent=storageOK?'仅存本机，未公开':'本机存储不可用，请复制反馈';
 }
 function reset(){
   if(dialog.open)dialog.close();
   active=false;request++;threads=[];selected=null;
   $('correct').disabled=true;
   $('correct').setAttribute('aria-pressed','false');
   $('feedbackBar').hidden=true;
   $('paper').classList.toggle('annotating',false);
 }
 function redraw(){
   const x=$('paper').scrollLeft;
   paint();$('paper').scrollLeft=x;
 }
 function toggle(open){
   if(!getData())return;
   // Extra marker space between systems would otherwise move a late verse
   // many screens away from the reader.
   const paper=$('paper'),top=document.querySelector('.toolbar').getBoundingClientRect().bottom;
   const anchor=Array.from(paper.querySelectorAll('[data-row]')).find(el=>el.getBoundingClientRect().bottom>top);
   const offset=anchor&&anchor.getBoundingClientRect().top-top;
   active=open;request++;
   $('correct').setAttribute('aria-pressed',String(open));
   $('feedbackBar').hidden=!open;
   $('paper').classList.toggle('annotating',open);
   if(open){
     if(requested)pause();
     issues=repo&&(!preview||viewed.release)?'https://github.com/'+repo+'/issues':'';
     readNotes();summary();
     $('allIssues').hidden=$('refreshIssues').hidden=!issues;
     if(issues){
       $('allIssues').href=issues+'?q='+encodeURIComponent(`is:issue in:title "${viewed.id}"`);
       if(preview)state.textContent='点刷新读取 GitHub 公开反馈';
       else refresh();
     }
   }else selected=null;
   redraw();
   if(anchor&&paper.getBoundingClientRect().top<top){
     const row=paper.querySelector(`[data-row="${anchor.dataset.row}"]`);
     const toolbarBottom=document.querySelector('.toolbar').getBoundingClientRect().bottom;
     if(row)window.scrollBy(0,row.getBoundingClientRect().top-toolbarBottom-offset);
   }
 }
 function markers(row){
   if(!active||row.first<0)return '';
   return row.boxes.map(([x,w],k)=>{
     const n=row.first+k+1,local=!!notes[slot(part,n)],count=onBar(part,n).length;
     const label=`第 ${n} 小节${local?'，有本机笔记':''}${count?'，'+count+' 条公开纠错':''}`;
     return `<button class="barNote${local||count?' flagged':''}" style="left:${x/11.9}%;width:${w/11.9}%" data-measure="${n}" aria-label="${label}" title="${label}"><span>${icon('comment')}${n}${count?' · '+count:''}${local?' •':''}</span></button>`;
   }).join('');
 }
 function parseThread(item){
   const found=/^\[纠错 (BV\w{10}) v(\d+) ([0-9a-f]{12}) T([1-3]) M(\d+)\]/.exec(item.title);
   if(!found||found[1]!==viewed.id||Number(found[2])!==viewed.version||found[3]!==revision()||
      !Number.isSafeInteger(item.number)||item.number<=0||item.pull_request||item.state!=='open')return null;
   const i=Number(found[4])-1,n=Number(found[5]);
   if(i>=viewed.tracks||n<1||n>viewed.bars)return null;
   return {part:i,bar:n,number:item.number,title:item.title.slice(found[0].length),
     text:String(item.body||'').replaceAll('\r\n','\n').split('\n\n---\n')[0].slice(0,500)};
 }
 async function refresh(){
   if(!active||!issues)return;
   const id=++request;
   state.textContent='正在读取公开纠错…';
   const query=`repo:${repo} is:issue is:open in:title "${viewed.id}" "${revision()}"`;
   try{
     const res=await fetch('https://api.github.com/search/issues?per_page=100&sort=updated&q='+encodeURIComponent(query),{credentials:'omit',cache:'no-store'});
     if(!res.ok)throw Error();
     const data=await res.json();
     if(!active||id!==request)return;
     threads=data.items.map(parseThread).filter(Boolean);
     state.textContent=`本版 ${threads.length} 条待处理`+(data.incomplete_results||data.total_count>data.items.length?'（部分结果）':'');
     redraw();
     if(dialog.open)showThreads();
   }catch{
     if(id===request)state.textContent='读取失败，可打开本曲讨论';
   }
 }
 function showThreads(){
   $('threads').innerHTML=onBar(part,selected).map(t=>
     `<article><a href="${issues}/${t.number}" target="_blank" rel="noopener noreferrer">#${t.number} ${esc(t.title)} · 查看或回复 ↗</a><div>${esc(t.text)}</div></article>`).join('');
 }

 function context(i,n){
   const d=getData(),t=d.time[n-1];
   return `${names[i]} · 第 ${n} 小节 · ${d.sections[section(d,t)][1]} · ${clock(t)}`;
 }
 function report(i,n,note){
   const s=viewed;
   const title=`[纠错 ${s.id} v${s.version} ${revision()} T${i+1} M${n}] ${s.title} · ${names[i]} · 第 ${n} 小节 · ${note.type}`;
   const link=issues&&!preview?`\n\n[定位到谱面](${location.origin}${location.pathname}#${s.id}/${i+1}/${n}/${revision()})`:'';
   const body=`${note.text}\n\n---\n${s.artist} — ${s.title} · v${s.version}\n\n${context(i,n)} · ${note.type}\n\n${s.id} · ${revision()}${link}`;
   return {title,body};
 }
 function draft(){return {text:input.value.trim(),type:category.value}}
 function edit(){
   status.textContent='';$('copyText').hidden=true;
   const empty=!input.value.trim();
   $('saveNote').disabled=$('copyNote').disabled=empty;
   $('charCount').textContent=`${input.value.length}/500`;
   $('newIssue').hidden=!issues;
   $('newIssue').setAttribute('aria-disabled',String(empty));
   if(empty)$('newIssue').removeAttribute('href');
   if(issues&&!empty){
     const {title,body}=report(part,selected,draft());
     $('newIssue').href=issues+'/new?'+new URLSearchParams({title,body});
   }
 }
 function openBar(n){
   if(!active||!Number.isInteger(n)||n<1||n>viewed.bars)return;
   if(requested)pause();
   selected=n;
   const saved=notes[slot(part,n)];
   $('reportSong').textContent=`${viewed.title} · ${viewed.artist} · v${viewed.version}`;
   $('reportWhere').textContent=context(part,n);
   $('visibility').textContent=issues?'前往 GitHub 后需登录并确认公开发布，请勿填写隐私信息。':'仅存本机。可复制反馈给制谱者。';
   input.value=saved?.text||'';
   category.value=saved?.type||['音高或旋律','和弦或指法','音高或旋律'][part];
   $('saveNote').textContent=saved?'更新本机笔记':'保存到本机';
   $('saveNote').classList.toggle('primary',!issues);
   $('removeNote').hidden=!saved;
   showThreads();edit();dialog.showModal();input.focus();
 }
 function storeNote(remove){
   const note=draft();
   if(!remove&&!note.text)return;
   readNotes();
   const k=slot(part,selected);
   if(remove)delete notes[k];else notes[k]=note;
   try{
     if(!storageOK)throw Error();
     localStorage.setItem(key(),JSON.stringify(notes));
   }catch{
     readNotes();status.textContent='本机存储不可用，请复制反馈后自行保存。';return;
   }
   dialog.close();summary();redraw();
   notify(remove?'已移除本机笔记':'已保存到本机，未公开提交');
 }
 function exportText(){
   return Object.keys(notes).map(k=>k.split('/').map(Number))
    .sort(([a,x],[b,y])=>x-y||a-b)
    .map(([i,n])=>report(i,n,notes[slot(i,n)]).body).join('\n\n====================\n\n');
 }
 $('exportNotes').onclick=()=>{
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob(['\uFEFF',exportText()],{type:'text/plain;charset=utf-8'}));
   a.download=`${viewed.id}-v${viewed.version}-纠错.txt`;a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 $('copyNote').onclick=async()=>{
   const text=report(part,selected,draft()).body;
   try{await navigator.clipboard.writeText(text);status.textContent='已复制反馈和小节位置。'}
   catch{
     const box=$('copyText');box.value=text;box.hidden=false;box.select();
     status.textContent='请手动复制下方内容。';
   }
 };
 input.oninput=category.onchange=edit;
 $('correct').onclick=()=>toggle(!active);
 $('finishFeedback').onclick=()=>toggle(false);
 $('refreshIssues').onclick=refresh;
 $('saveNote').onclick=()=>storeNote(false);
 $('removeNote').onclick=()=>storeNote(true);
 $('closeReport').onclick=()=>dialog.close();
 function ready(path){
   $('correct').disabled=false;
   if(!path.length)return;
   const [track,measure,rev]=path,i=Number(track)-1,n=Number(measure);
   if(rev!==revision()){notify('反馈对应另一版曲谱，请核对版本后再定位。');return}
   if(!Number.isInteger(i)||i<0||i>=viewed.tracks||!Number.isInteger(n)||n<1||n>viewed.bars)return;
   part=i;toggle(true);
   $('paper').querySelector(`[data-measure="${n}"]`)?.scrollIntoView({block:'center',inline:'center'});
   openBar(n);
 }
 return {markers,openBar,reset,ready,refresh,exportText,get active(){return active}};
}

