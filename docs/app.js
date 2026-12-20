'use strict';
const $=s=>document.getElementById(s), {songs,preview}=window.library, p=$('audio');
const symbols={
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 comment:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 9h8m-8 4h5',
 mix:'M4 3v9m0 4v5M12 3v3m0 4v11M20 3v11m0 4v3M1 12h6v4H1zM9 6h6v4H9zM17 14h6v4h-6z',
 speaker:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 muted:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 video:'M4 6h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M7 2l4 4m6-4-4 4m-5 6v3m8-3v3',
 play:'M6 4L20 12 6 20Z',pause:'M5 4h5v16H5zM14 4h5v16h-5z',
 music:'M9 17V5l12-2v12M9 9l12-2M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 16a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 heart:'M12 21 3.5 12.4C-2 5 7 0 12 6.3 17 0 26 5 20.5 12.4Z',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5v.4',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 sort:'M6 3v18m-4-4 4 4 4-4M18 21V3l4 4m-4-4-4 4',close:'M6 6l12 12M18 6 6 18',
 back:'M20 12H4m6-7-7 7 7 7',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 share:'M9 8H4v13h16V8h-5M12 15V2M7 7l5-5 5 5',follow:'M12 2v4M12 18v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 11v2',
 loop:'M4 10V9a4 4 0 0 1 4-4h12l-3-3m3 3-3 3M20 14v1a4 4 0 0 1-4 4H4l3-3m-3 3 3 3',
 queue:'M3 5h17M3 11h9M3 17h6M15 14l6 4-6 4z'
};
function icon(k,solid=false){
 const fill=solid||['play','pause'].includes(k);
 return `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico"><path d="${symbols[k]}" stroke="currentColor" stroke-width="${fill?1:1.8}" stroke-linecap="round" stroke-linejoin="round" fill="${fill?'currentColor':'none'}"/></svg>`;
}
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const find=id=>songs.find(s=>s.id===id);
const palette=[['#ffb28a','#fff4bf','#df6347','#146861','#112f38'],['#e89193','#fee6d4','#bc5051','#8f3148','#482342'],['#6393bd','#f5de9e','#437a90','#fbd397','#132b48'],['#f8ca41','#fff6ce','#d6803a','#405c4c','#143738'],['#c8b1e6','#fff5e3','#b07e96','#854b63','#362c46'],['#cbd1a2','#fff4c5','#819960','#405e42','#1b3c37'],['#df8360','#fff0b8','#ad4637','#593e49','#312943'],['#81c2bf','#fff2c8','#359395','#e75835','#142e42']];
const ids=['BV1hM4y1N78a','BV1M34y1R7Eh','BV1NV411m7ma','BV1yA411Y7aK','BV1t64y1E7H3','BV1Rf4y1X7hb','BV13A411v7A6','BV1at4y1D72u'];
function cover(s,big=false){
 if(s.cover){
   const name=esc(s.artist+' · '+s.album+' ('+s.year+')');
   const src=(big?s.coverLarge:s.coverThumb)||s.cover,size=big?400:120;
   return `<img class="cover" src="${esc(src)}" alt="${name} 专辑封面" title="${name}" data-cover="${s.id}" width="${size}" height="${size}" decoding="async" loading="${big?'eager':'lazy'}">`;
 }
 return illustration(s,big);
}
document.addEventListener('error',e=>{
 const img=e.target,s=find(img.dataset?.cover);
 if(!s)return;
 if(s.cover&&img.getAttribute('src')!==s.cover){img.src=s.cover;return}
 img.outerHTML=illustration(s,img.parentElement.classList.contains('sleeve'));
},true);
function illustration(s,big=false){
 let n=ids.indexOf(s.id);if(n<0)n=s.id.charCodeAt(5)%8;
 const [sky,sun,hill,mid,front]=palette[n],x=[63,40,50,52,65,35,48,66][n];
 let land=`<circle cx="${x}" cy="42" r="${n===3?32:23}" fill="${sun}"/>`;
 if(n%3===0){
   land+=`<path d="M0 47Q25 46 64 61T100 51V100H0" fill="${hill}"/><path d="M0 64Q23 66 51 56T100 43V100H0" fill="${mid}"/>`;
   for(let j=0;j<7;j++)land+=`<path d="M0 ${67+j*3}Q25 ${53+j*3} 50 ${66+j*3}T100 ${64+j*3}" fill="none" stroke="${sun}" stroke-width=".42"/>`;
   land+=`<path d="M0 67Q35 55 57 73T100 69V100H0" fill="${front}"/>`;
 }else if(n%3===1){
   for(let j=0;j<9;j++)land+=`<path d="M${j*13-6} 100V${51-j%3*8}q0-6 6-6t6 6V100" fill="${[mid,hill,front][j%3]}"/>`;
   land+=`<path d="M0 64L100 80V100H0" fill="${front}"/>`;
 }else {
   land+=`<path d="M0 74L27 35 50 64 79 31 100 57V100H0" fill="${hill}"/><path d="M0 49L48 76 91 47 100 50V100H0" fill="${mid}"/><path d="M0 69L45 81 100 67V100H0" fill="${front}"/>`;
 }
 const birds=[22,32,42].map((u,i)=>`<path transform="translate(${u},${30-i*4+(i===1?1:5)}) rotate(-14) scale(${1-i*.18})" d="M-5 0Q-2 -1 0 2Q2 -1 5 0Q2 0 0 3Q-2 0 -5 0" fill="${front}"/>`).join('');
 return `<svg class="cover" aria-hidden="true" viewBox="0 0 100 100"><rect width="100" height="100" fill="${sky}"/>${land+birds}
 <g fill="${sun}"><path d="M6 92h25v.5H6zM6 94h18v.5H6z"/><circle cx="92" cy="92" r="2.8" fill="none" stroke="${sun}" stroke-width=".6"/></g>
 ${big?`<text x="6" y="10" font-family="Arial,sans-serif" font-size="3.3" fill="${front}" font-weight="bold" letter-spacing=".5">CIFRA2GP  /  SESSIONS</text><text x="6" y="87" font-family="Georgia,serif" font-weight="bold" font-size="${Math.min(8.5,139/s.title.length)}" fill="${sun}">${esc(s.title)}</text>`:''}</svg>`;
}
let toastId;
function notify(t){clearTimeout(toastId);$('notice').textContent=t;$('notice').hidden=false;toastId=setTimeout(()=>$('notice').hidden=true,3200)}
let likes=new Set();
try{likes=new Set(JSON.parse(localStorage.getItem('cifra-likes')||'[]'))}catch{}
function heart(s){return `<button data-like="${s.id}" aria-label="${likes.has(s.id)?'取消收藏':'收藏'} ${esc(s.title)}" aria-pressed="${likes.has(s.id)}" class="${likes.has(s.id)?'liked':''}">${icon('heart',likes.has(s.id))}</button>`}
const thumb=(s,big=false)=>`<div class="thumb">${cover(s,big)}</div>`;
const item=s=>`${thumb(s)}<div><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></div>`;
function viewsLink(s,hero=false){
 const known=Number.isSafeInteger(s.views),number=known?s.views.toLocaleString('en-US'):'—';
 const label=known?`B 站播放量 ${number} · ${s.viewsAt}（北京时间）`:'暂无播放量';
 return `<a class="views" href="https://www.bilibili.com/video/${s.id}/" target="_blank" rel="noopener noreferrer" title="${label} · 打开原视频" aria-label="${esc(s.title)} · ${label} · 打开原视频">${icon('video')}${hero?'B 站播放 ':''}${number}</a>`;
}
function songRow(s,index){
 return `<div class="grid song" data-row-song="${s.id}">
 <span class="songNumber">${String(index+1).padStart(2,'0')}</span>
 <a class="item" href="#${s.id}" title="查看曲谱 · ${esc(s.title)}">${thumb(s)}<div><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></div></a>
 <span class="artist">${esc(s.artist)}</span>
 ${viewsLink(s)}<span>${clock(s.end)}</span>
 <div class="actions">${heart(s)}<a href="#${s.id}" aria-label="看谱 ${esc(s.title)}" title="看谱">${icon('book')}</a></div></div>`;
}
const pageSize=10;
let page=1;
let current=null, viewed=null, order=songs, playlist=songs, favorites=false, part=1, hit=-1, line=null, loop=null, frame=0;
function filtered(){
 let q=$('query').value.trim().toLowerCase().split(/\s+/);
 let list=songs.filter(s=>(!favorites||likes.has(s.id))&&q.every(w=>(s.title+' '+s.artist).toLowerCase().includes(w)));
 let by=$('sort').value;
 if(by==='views')list.sort((a,b)=>(b.views??-1)-(a.views??-1));
 else if(by==='duration')list.sort((a,b)=>a.end-b.end);
 else if(by==='title'||by==='artist')list.sort((a,b)=>a[by].localeCompare(b[by]));
 return list;
}
function start(s){
 return `<button class="btn primary" data-start="${s.id}" aria-label="播放 ${esc(s.title)}">${icon('play')}播放</button>`;
}
function paginate(pages){
 const pager=$('pager');
 pager.hidden=pages<=1;
 if(pager.hidden){pager.innerHTML='';return}
 const button=(n,label,text,attr='')=>`<button data-page="${n}" aria-label="${label}" ${attr}>${text}</button>`;
 const links=[button(page-1,'上一页',icon('left'),page===1?'disabled':'')];
 let prev=0;
 for(let n=1;n<=pages;n++){
   if(pages>5&&n!==1&&n!==pages&&Math.abs(n-page)>1)continue;
   if(n-prev>1)links.push('<span>…</span>');
   links.push(button(n,'第 '+n+' 页',n,n===page?'aria-current="page"':''));
   prev=n;
 }
 links.push(button(page+1,'下一页',icon('right'),page===pages?'disabled':''));
 pager.innerHTML=links.join('');
}
$('pager').onclick=e=>{
 const target=e.target.closest('[data-page]');
 if(!target||target.disabled||page===Number(target.dataset.page))return;
 page=Number(target.dataset.page);listSongs();
 $('heading').scrollIntoView({block:'start'});
 $('pager').querySelector('[aria-current="page"]')?.focus({preventScroll:true});
};
function listSongs(){
 order=filtered();
 const pages=Math.ceil(order.length/pageSize);
 page=Math.max(1,Math.min(page,pages));
 const offset=(page-1)*pageSize;
 $('total').textContent=order.length+' 首';
 $('list').innerHTML=order.slice(offset,offset+pageSize).map((s,i)=>songRow(s,offset+i)).join('')||`<p class="empty">${favorites&&!likes.size?'点歌曲旁的爱心，即可收藏到这里。':'没有找到相符的曲谱。'} <button id="reset">${favorites&&!likes.size?'去选歌':'清空搜索'}</button></p>`;
 paginate(pages);
 $('hero').hidden=favorites||!!$('query').value;
 sync();
}
// Draw three different songs. Only mount the front card and its cover.
const deck=[],pool=[...songs];
while(pool.length&&deck.length<3)deck.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
let card=0,drag=null;
const hero=$('hero');
function showCardControls(){
 $('deckControls').hidden=deck.length<2;
 $('cardDots').innerHTML=deck.map((s,i)=>`<button data-card="${i}" aria-current="${i===card}" aria-label="精选 ${i+1} · ${esc(s.title)}"></button>`).join('');
}
function turnCard(step){
 const previous=deck[card];
 card=(card+step+deck.length)%deck.length;
 const s=deck[card],long=s.title.length>20?'long':s.title.length>13?'medium':'';
 const exit=step&&previous!==s?`<div class="sleeve leaving" aria-hidden="true">${cover(previous,true)}</div>`:'';
 $('heroCard').innerHTML=`<div class="heroContent ${long}"><h1>${esc(s.title)}</h1><div class="subtitle"><strong>${esc(s.artist)}</strong><i></i>${viewsLink(s,true)}</div><div class="cta">${start(s)}<a class="btn" href="#${s.id}">${icon('book')}查看曲谱</a></div></div><div class="art ${step<0?'reverse':''}"><div class="disc"></div><div class="sleeve">${cover(s,true)}</div>${exit}</div>`;
 showCardControls();sync();
}
$('cardPrev').onclick=()=>turnCard(-1);
$('cardNext').onclick=()=>turnCard(1);
$('cardDots').onclick=e=>{
 const dot=e.target.closest('[data-card]');
 if(dot){turnCard(Number(dot.dataset.card)-card);$('cardDots').querySelector('[aria-current=true]')?.focus({preventScroll:true})}
};
hero.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('a,button'))return;
 drag={x:e.clientX,y:e.clientY,id:e.pointerId};hero.setPointerCapture?.(e.pointerId);
};
hero.onpointercancel=()=>{drag=null};
hero.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 drag=null;
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.3)turnCard(dx<0?1:-1);
};
const cache=new Map(), pending=new Map();
let opening=null,routeId=0;
window.putOpening=data=>{
 const script=document.currentScript;
 if(script.routeId!==routeId||cache.has(viewed?.id)||script.dataset.song!==viewed?.id)return;
 opening=data;
 $('paper').innerHTML=scoreRows(data.parts[1]);
 $('paper').scrollLeft=0;
 $('scoreStatus').textContent='正在载入其余小节…';
 draw();
};
window.putScore=data=>{
 const id=document.currentScript.dataset.song;
 cache.set(id,data);
 // Retain the displayed score and at most two other recently loaded scores.
 for(const old of cache.keys()){
   if(cache.size<=3)break;
   if(old!==viewed?.id&&old!==id)cache.delete(old);
 }
};
function fetchScore(s,showOpening){
 if(cache.has(s.id))return Promise.resolve(cache.get(s.id));
 if(pending.has(s.id))return pending.get(s.id);
 if(showOpening&&s.opening){
   // Independent requests: a missing or slow opening never delays the complete score.
   const first=document.createElement('script');
   first.src=s.opening;first.dataset.song=s.id;first.routeId=routeId;
   first.fetchPriority='high';
   first.onload=first.onerror=()=>first.remove();
   document.head.appendChild(first);
 }
 const promise=new Promise((resolve,reject)=>{
   let script=document.createElement('script');
   script.src=s.base+'.js';script.dataset.song=s.id;
   script.onload=()=>{script.remove();cache.has(s.id)?resolve(cache.get(s.id)):reject()};
   script.onerror=()=>{script.remove();reject()};
   document.head.appendChild(script);
 }).finally(()=>pending.delete(s.id));
 pending.set(s.id,promise);
 return promise;
}
const getData=()=>viewed&&(cache.get(viewed.id)||opening);
function detail(s){
 const url=(a,t)=>a?`<a href="${esc(a)}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`:'';
 $('detail').innerHTML=`${thumb(s,true)}<div><div class="details">${esc(s.artist)}　/　V${s.version}${preview?' · '+(s.approved?'已定稿':'试听稿'):''}</div><h1>${esc(s.title)}</h1><div class="details">${esc(s.key)} 调　·　${s.bpm} BPM　·　${s.capo?'变调夹 '+s.capo+' 品':'不夹变调夹'}　·　${s.bars} 小节</div></div>
 <div class="cta">${start(s)}<a class="btn" download="${esc(s.artist+' - '+s.title+' - V'+s.version+'.gp')}" href="${s.download}">${icon('download')}下载 GP</a>${heart(s)}${location.protocol==='file:'?'':`<button id="share" aria-label="复制曲谱链接" title="复制曲谱链接">${icon('share')}</button>`}</div>
 <div class="links">${url('https://www.bilibili.com/video/'+s.id+'/','B 站演奏')}${url(s.cifra,'Cifra Club')}${url(s.youtube,'YouTube 教学')}<span id="position"></span></div>`;
}
let pass=0;
function resetLoop(){
 loop=null;pass=0;
 $('loop').setAttribute('aria-pressed','false');
 $('loopLabel').textContent='循环本段';$('loopInfo').hidden=true;
}
async function route(){
 const request=++routeId;
 opening=null;$('scoreStatus').textContent='';
 feedback.reset();
 const [id,...path]=location.hash.slice(1).split('/'),s=find(id);
 const hash=location.hash;
 viewed=s||null;hit=-1;line=null;part=1;resetLoop();
 // Keep the dock on the open score. A direct entry doesn't need an audio source.
 if(s&&current&&s!==current)load(s);
 $('loop').disabled=true;
 $('viewer').hidden=!s;$('browse').hidden=!!s;
 document.title=(s?s.title+' · '+s.artist:'吉他弹唱谱库')+' · Cifra2GP';
 if(!s){
   if(!$('heroCard').innerHTML)turnCard(0);
   if(favorites!==(location.hash==='#favorites'))page=1;
   favorites=location.hash==='#favorites';
 }else{drag=null}
 $('favs').classList.toggle('active',favorites);
 $('home').classList.toggle('active',!favorites);
 if(!s){
   $('heading').textContent=favorites?'我的收藏':'吉他弹唱谱';listSongs();window.scrollTo(0,0);return;
 }
 $('back').href=favorites?'#favorites':'#library';
 document.fonts?.load('36px CifraSymbols').catch(()=>{});
 $('paper').innerHTML='<p class="empty">正在载入曲谱…</p>';$('tabs').replaceChildren();$('jump').replaceChildren();
 detail(s);sync();window.scrollTo(0,0);
 try{
   const data=await fetchScore(s,!path.length);if(routeId!==request||location.hash!==hash)return;
   if(!data.sections.length||data.sections[0][0]!==0)data.sections.unshift([0,'开头']);
   data.sections.forEach(([i,t])=>$('jump').add(new Option(`${i+1} · ${t}`,i)));
   const shown=opening?.parts[1].length||0;
   opening=null;$('scoreStatus').textContent='';
   paint(shown);feedback.ready(path);$('loop').disabled=false;
 }catch{
   if(routeId!==request)return;
   ++routeId;
   if(opening)$('scoreStatus').textContent='其余小节载入失败，请刷新重试，或下载 GP 文件。';
   else $('paper').innerHTML='<p class="empty">未能加载曲谱，请刷新，或下载 GP 文件。</p>';
 }
}
function scoreRows(rows,start=0){
 return rows.slice(start).map((r,i)=>`<div class="line" ${r.first>=0?'data-row="'+(i+start)+'"':''}>${r.svg}${feedback.markers(r)}</div>`).join('');
}
function paint(shown=0){
 let data=getData();if(!data)return;
 $('tabs').innerHTML=[1,0,2].slice(0,viewed.tracks).map(i=>`<button data-part="${i}" aria-pressed="${part===i}">${names[i]}</button>`).join('');
 const html=scoreRows(data.parts[part],shown);
 if(shown)$('paper').insertAdjacentHTML('beforeend',html);
 else{$('paper').innerHTML=html;$('paper').scrollLeft=0;line=null;hit=-1}
 draw();
}
const last=(a,fn)=>{for(let i=a.length-1;i>=0;i--)if(fn(a[i]))return i;return 0};
// Media currentTime can round a seek to just before a section boundary.
function section(data,t){return last(data.sections,([i])=>data.time[i]<=t+.001)}
function beginPass(){
 $('loopPass').textContent='第 '+(++pass)+' 遍';
 seekAll(loop[0]);hit=-1;
}
function markLoop(data,k){
 const [index,name]=data.sections[k],next=data.sections[k+1]?.[0]??data.time.length;
 loop=[data.time[index],data.time[next]??data.end];pass=0;
 $('jump').value=index;
 $('loop').setAttribute('aria-pressed','true');
 $('loopLabel').textContent='关闭循环';
 const bars=next===index+1?String(next):`${index+1}–${next}`;
 $('loopRange').textContent=`${name} · 第 ${bars} 小节 · ${clock(Math.round(loop[0]))}–${clock(Math.round(loop[1]))}`;
 $('loopPass').textContent='第 1 遍';pass=1;
 $('loopInfo').hidden=false;
}
function seekTo(t){
 if(loop&&(t<loop[0]||t>=loop[1])){
   const data=getData();
   if(data&&current===viewed)markLoop(data,section(data,t));
   else resetLoop();
 }
 seekAll(t);hit=-1;draw();
}
function practice(t){
 if(current!==viewed)load(viewed);
 seekTo(t);
}
function locate(t,data){
 if(!data?.sections.length||!$('paper').querySelector('.line[data-row]'))return;
 let i=last(data.time,v=>v<=t),rows=data.parts[part],row=rows.findIndex(r=>r.first>=0&&r.first<=i&&r.last>=i);
 if(row<0)return;
 let el=$('paper').querySelector(`[data-row="${row}"]`);
 if(!el)return;
 const [x,w,points]=rows[row].boxes[i-rows[row].first],k=last(points,v=>v[0]<=t);
 let pt=points[k],to=points[k+1]||[data.time[i+1]??data.end,x+w];
 const xx=pt[1]+(to[1]-pt[1])*Math.min(1,Math.max(0,(t-pt[0])/(to[0]-pt[0]||1)));
 const follow=$('follow').getAttribute('aria-pressed')==='true';
 if(i!==hit||line!==el){
   const changed=line!==el;
   if(line){line.querySelector('.shade')?.remove();line.querySelector('.cursor')?.remove()}
   line=el;hit=i;
   line.insertAdjacentHTML('beforeend',`<div class="shade" style="left:${x/11.9}%;width:${w/11.9}%"></div><div class="cursor"></div>`);
   if(document.activeElement!==$('jump'))$('jump').value=data.sections[section(data,t)][0];
   if(changed&&follow&&!p.paused){
     const rect=line.getBoundingClientRect();
     if(rect.top<document.querySelector('.toolbar').offsetHeight+6||rect.bottom>window.innerHeight-$('dock').offsetHeight-8)
       line.scrollIntoView({block:'center'});
   }
 }
 const chord=data.chords[last(data.chords,o=>o[0]<=t)];
 const pos=`第 ${i+1} 小节`+(chord&&chord[0]<=t?'　'+chord[1]:'');
 if($('position').textContent!==pos)$('position').textContent=pos;
 line.querySelector('.cursor').style.left=xx/11.9+'%';
 if(follow&&!p.paused){
   const pane=$('paper'),px=xx*line.clientWidth/1190,rel=px-pane.scrollLeft;
   if(rel<10||rel>pane.clientWidth-30)pane.scrollLeft=Math.max(0,px-55);
 }
}
function draw(){
 if(!current)return;
 const t=pendingSeek??p.currentTime;
 $('elapsed').textContent=clock(t);$('seek').value=t;
 if(current===viewed)locate(t,getData());
}
function sync(){
 document.querySelectorAll('[data-start]').forEach(b=>{
   let s=find(b.dataset.start),on=current===s&&requested;
   const label=on?'暂停':'播放';
   b.innerHTML=icon(on?'pause':'play')+label;
   b.setAttribute('aria-label',label+' '+s.title);
 });
 document.querySelectorAll('[data-row-song]').forEach(r=>r.classList.toggle('current',r.dataset.rowSong===current?.id));
 $('toggle').innerHTML=icon(requested?'pause':'play');$('toggle').setAttribute('aria-label',requested?'暂停':'播放');
}
// Each score owns its mix for this visit. Muting never stops a stem's clock.
const names=['人声旋律','节奏吉他','主奏吉他'];
const channels=[p,$('rhythm'),$('lead')],mixes=new Map(),solos=new Map();
// Phone browsers may only permit one active media element. Keep the same
// native player for streaming, custom mixes, speed changes and score sync.
const device=window.navigator||{};
const single=location.protocol!=='file:'&&(device.maxTouchPoints>0||
 /Android|Mobile|iPhone|iPad|HarmonyOS/i.test(device.userAgent||'')||
 window.matchMedia?.('(pointer: coarse)')?.matches);
let stems=[],mix=[],requested=false,waiting=false,playAttempt=0,watchdog;
let pendingSeek=null,mixTimer,mixRequest=0,mixURL='',retryLevels=null;
const trackCache=new Map();
function playStatus(message='',backup=false){
 $('playMessage').textContent=message;
 $('playState').hidden=!message;
 $('directAudio').hidden=!backup;
}
function buffering(){
 if(!requested||p.ended)return;
 playStatus('正在缓冲…');
 clearTimeout(watchdog);
 const before=p.currentTime;
 watchdog=setTimeout(()=>{
   if(requested&&p.currentTime===before)playStatus('加载较慢，可暂停后重试。',true);
 },8000);
}
function playing(){
 clearTimeout(watchdog);playStatus();
}
function mixStatus(text=''){
 $('mixState').textContent=text;$('mixState').hidden=!text;
}
function stopDownloads(keep=[]){
 for(const [i,entry] of trackCache){
   if(!entry.ready&&!keep.includes(i)){entry.controller.abort();trackCache.delete(i)}
 }
}
function cancelMix(){
 clearTimeout(mixTimer);mixRequest++;stopDownloads();trackCache.clear();
 if(mixURL.startsWith('blob:'))URL.revokeObjectURL(mixURL);
 mixURL='';mixStatus();retryLevels=null;$('mixRetry').hidden=true;
}
function trackData(song,i){
 if(trackCache.has(i))return trackCache.get(i).promise;
 const controller=new AbortController(),entry={controller,ready:false};
 const read=async()=>{
   const Decoder=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   if(!Decoder)throw Error('decoder');
   const r=await fetch(song.base+'.'+i+'.mp3',{signal:controller.signal});
   if(!r.ok)throw Error('track');
   const data=await r.arrayBuffer();
   if(controller.signal.aborted)throw Error('cancelled');
   const decoder=new Decoder(1,1,24000);
   // Some Android WebViews only support the callback overload.
   const audio=await new Promise((resolve,reject)=>{
     const result=decoder.decodeAudioData(data,resolve,reject);
     result?.then(resolve,reject);
   });
   const samples=audio.getChannelData(0);
   if(!samples.length)throw Error('empty track');
   return samples;
 };
 let timer;
 const deadline=new Promise((_,reject)=>{
   timer=setTimeout(()=>{controller.abort();reject(Error('timeout'))},60000);
 });
 entry.promise=Promise.race([read(),deadline]).then(data=>{
   entry.ready=true;return data;
 }).catch(err=>{
   if(trackCache.get(i)===entry)trackCache.delete(i);
   throw err;
 }).finally(()=>clearTimeout(timer));
 trackCache.set(i,entry);
 return entry.promise;
}
// Build a mono 16-bit PCM file only after a mix adjustment. Native playback
// keeps pitch correction, seeking and looping working at every speed.
function wavMix(tracks,levels){
 const frames=Math.min(...tracks.map(t=>t.length));
 const bytes=new ArrayBuffer(44+2*frames),view=new DataView(bytes);
 for(const [offset,label] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]){
   for(let i=0;i<label.length;i++)view.setUint8(offset+i,label.charCodeAt(i));
 }
 for(const [k,v] of [[4,36+frames*2],[16,16],[24,24000],[28,48000],[40,frames*2]])view.setUint32(k,v,true);
 for(const [k,v] of [[20,1],[22,1],[32,2],[34,16]])view.setUint16(k,v,true);
 const [a,b,c]=tracks,[x,y,z]=levels;
 for(let j=0;j<frames;j++){
   const sample=a[j]*x+(b?b[j]*y:0)+(c?c[j]*z:0);
   view.setInt16(44+j*2,Math.max(-32768,Math.min(32767,sample*32767)),true);
 }
 return new Blob([bytes],{type:'audio/wav'});
}
function replaceMix(url){
 const old=mixURL,resume=requested,t=pendingSeek??p.currentTime;
 if(old===url)return;
 pause();mixURL=url;
 p.src=url||current.base+'.mix.mp3';
 if(old.startsWith('blob:'))URL.revokeObjectURL(old);
 setSpeed();seekAll(t);
 if(resume)play();
}
// Native MP3 streams can start at the current position without downloading
// entire tracks. The empty URL selects the default ensemble.
function streamFor(song,active){
 if(active.length===song.tracks)return '';
 if(active.length===1)return song.base+'.'+active[0]+'.mp3';
 if(song.pairMix&&active.length===2)return song.base+'.omit'+(3-active[0]-active[1])+'.mp3';
 return null;
}
function failMix(){
 const previous=mix.map(m=>({...m}));
 const solo=solos.get(current.id);
 $('mixReset').onclick();
 retryLevels={previous,solo};$('mixRetry').hidden=false;
 mixStatus('分轨加载失败，已恢复合奏。可以重试或单独听一轨。');
 notify('分轨加载失败，已恢复合奏。');
}
$('mixRetry').onclick=()=>{
 if(!retryLevels)return;
 if(retryLevels.solo)solos.set(current.id,retryLevels.solo);
 retryLevels.previous.forEach((level,i)=>Object.assign(mix[i],level));applyMix();
};
function scheduleMix(){
 const id=++mixRequest;
 clearTimeout(mixTimer);
 retryLevels=null;$('mixRetry').hidden=true;
 const levels=mix.map(m=>m.muted?0:m.level/100);
 const active=levels.map((_,i)=>i).filter(i=>levels[i]>0);
 p.muted=!active.length;
 if(p.muted){stopDownloads();mixStatus();return}
 const level=levels[active[0]],url=streamFor(current,active);
 if(url!==null&&active.every(i=>levels[i]===level)){
   p.volume=level;
   if(level===1||Math.abs(p.volume-level)<.001){
     stopDownloads();mixStatus();replaceMix(url);return;
   }
 }
 stopDownloads(active);
 const song=current;
 mixStatus('正在准备自定义混音，当前音频会继续播放…');
 mixTimer=setTimeout(async()=>{
   try{
     let done=0;
     const data=await Promise.all(active.map(async i=>{
       const samples=await trackData(song,i);
       if(id===mixRequest)mixStatus('正在混音 · 已准备 '+(++done)+' / '+active.length+' 轨');
       return samples;
     }));
     if(id!==mixRequest)return;
     p.volume=1;
     replaceMix(URL.createObjectURL(wavMix(data,active.map(i=>levels[i]))));
     mixStatus();
   }catch{
     if(id!==mixRequest)return;
     failMix();
   }
 },180);
}
function applyMix(){
 mix.forEach(({level,muted},i)=>{
   const shown=muted?0:level;
   const selected=solos.get(current.id)?.index===i;
   $('solo'+i).textContent=selected?'还原':'单听';
   $('solo'+i).setAttribute('aria-pressed',String(selected));
   $('solo'+i).setAttribute('aria-label',selected?'还原之前的混音':'单听'+names[i]);
   if(!single){stems[i].volume=shown/100;stems[i].muted=muted}
   const button=$('mute'+i),input=$('level'+i);
   button.innerHTML=icon(muted?'muted':'speaker');
   button.title=(muted?'恢复':'静音')+names[i];
   button.setAttribute('aria-label',button.title);
   input.value=shown;input.setAttribute('aria-valuetext',muted?'静音':shown+'%');
   $('percent'+i).textContent=shown+'%';
   $('channel'+i).classList.toggle('silent',muted);
 });
 $('mixButton').classList.toggle('changed',mix.some(m=>m.muted||m.level!==100));
 if(single)scheduleMix();
}
channels.forEach((audio,i)=>{
 $('solo'+i).onclick=()=>{
   const active=solos.get(current.id);
   if(active?.index===i){
     active.before.forEach((m,j)=>Object.assign(mix[j],m));
     solos.delete(current.id);
   }else{
     const before=active?.before||mix.map(m=>({...m}));
     solos.set(current.id,{index:i,before});
     mix.forEach((m,j)=>{m.muted=j!==i});
   }
   applyMix();
 };
 $('level'+i).oninput=e=>{
   const value=Number(e.target.value);
   if(solos.get(current.id)?.index!==i||!value)solos.delete(current.id);
   if(value>0)mix[i].level=value;
   mix[i].muted=value===0;applyMix();
 };
 $('mute'+i).onclick=()=>{solos.delete(current.id);mix[i].muted=!mix[i].muted;applyMix()};
});
$('mixReset').onclick=()=>{
 solos.delete(current.id);
 mix.forEach(m=>{m.level=100;m.muted=false});applyMix();
};
function renderQueue(){
 $('queueCount').textContent=playlist.length+' 首';
 const list=$('queueList');
 list.innerHTML=playlist.map((s,i)=>`<li><button data-queue="${s.id}" aria-current="${s===current}">
   <span class="queueIndex">${s===current?icon('music'):i+1}</span>
   <span class="thumb">${cover(s)}</span>
   <span class="queueTitle"><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></span>
   <time>${clock(s.end)}</time></button></li>`).join('');
 const row=list.querySelector('[aria-current="true"]');
 if(row)list.scrollTop=Math.max(0,row.offsetTop-(list.clientHeight-row.offsetHeight)/2);
}
function showQueue(open){
 if(open)showMixer(false);
 $('queuePanel').hidden=!open;
 $('queueButton').setAttribute('aria-expanded',String(open));
 if(open)renderQueue();
}
$('queueButton').onclick=()=>showQueue($('queuePanel').hidden);
$('queueClose').onclick=()=>{showQueue(false);$('queueButton').focus()};
$('queueList').onclick=e=>{
 const row=e.target.closest('[data-queue]');
 const song=row&&playlist.find(s=>s.id===row.dataset.queue);
 if(!song)return;
 $('queueClose').onclick();
 if(viewed&&viewed!==song)location.hash=song.id;
 if(song!==current){
   const resume=requested;
   load(song,playlist);
   if(resume)play();
 }
};
function showMixer(open){
 if(open)showQueue(false);
 $('mixer').hidden=!open;
 $('mixButton').setAttribute('aria-expanded',String(open));
}
$('mixButton').onclick=()=>showMixer($('mixer').hidden);
$('mixClose').onclick=()=>{showMixer(false);$('mixButton').focus()};
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('#dock'))return;
 if(!$('mixer').hidden)showMixer(false);
 if(!$('queuePanel').hidden)showQueue(false);
});
function setSpeed(){
 for(const a of stems){
   a.defaultPlaybackRate=a.playbackRate=Number($('speed').value);
   a.preservesPitch=true;
 }
}
function seekAll(t){
 if(single&&!p.readyState){pendingSeek=t;return}
 pendingSeek=null;
 for(const a of stems)a.currentTime=t;
}
p.onloadedmetadata=()=>{if(pendingSeek!==null)seekAll(pendingSeek)};
function pause(){
 playAttempt++;playing();
 requested=false;waiting=false;
 for(const a of stems)a.pause();
 sync();
}
// Native media elements allow pitch-preserving speed changes even from file://.
// The melody is the clock, including when muted or resting.
function align(){
 if(!requested||waiting||p.paused||p.seeking)return;
 const t=p.currentTime;
 for(const a of stems){
   if(a!==p&&!a.seeking&&!a.ended&&Math.abs(a.currentTime-t)>.045)a.currentTime=t;
 }
}
function stall(){
 if(single){buffering();return}
 if(!requested||waiting||p.ended||stems.every(a=>a.readyState>=3||a.ended))return;
 waiting=true;
 for(const a of stems)a.pause();
}
function resume(){
 if(waiting&&requested&&stems.every(a=>a.readyState>=3||a.ended)){
   waiting=false;play();
 }
}
function alignPaused(){
 for(const a of stems)if(a!==p&&Math.abs(a.currentTime-p.currentTime)>.015)a.currentTime=p.currentTime;
}
function playbackError(err){
 if(!requested)return;
 pause();
 playStatus(err?.name==='NotAllowedError'?'浏览器阻止了播放，请再点一次播放。':'音频加载失败，请重试。',true);
}
for(const a of channels){
 a.onplay=()=>{if(!requested||!stems.includes(a))a.pause()};
 a.onwaiting=()=>{if(stems.includes(a))stall()};
 a.oncanplay=resume;
 a.onplaying=()=>{if(a===p&&requested)playing();align()};
 a.onerror=()=>{
   if(!stems.includes(a)||!a.error)return;
   if(single&&mixURL)failMix();else playbackError();
 };
}
function load(s,queue=order.includes(s)?order:songs){
 pause();cancelMix();pendingSeek=null;resetLoop();
 if(line){line.querySelector('.shade')?.remove();line.querySelector('.cursor')?.remove()}
 line=null;hit=-1;current=s;
 playlist=[...queue];
 if(!$('queuePanel').hidden)renderQueue();
 $('playing').href='#'+s.id;$('playing').innerHTML=`<div class="item">${item(s)}</div>`;
 $('duration').textContent=clock(s.end);$('seek').max=s.end;$('dock').hidden=false;
 stems=single?[p]:channels.slice(0,s.tracks);
 $('directAudio').href=s.base+'.mix.mp3';
 if(!mixes.has(s.id))mixes.set(s.id,Array.from({length:s.tracks},()=>({level:100,muted:false})));
 mix=mixes.get(s.id);
 channels.forEach((a,i)=>{
   $('channel'+i).hidden=i>=s.tracks;
   if(single&&i===0)a.src=s.base+'.mix.mp3';
   else if(!single&&i<s.tracks)a.src=s.base+'.'+i+'.mp3';
   else if(a.hasAttribute('src')){a.removeAttribute('src');a.load()}
 });
 setSpeed();applyMix();
 if($('position'))$('position').textContent='';
 sync();draw();
}
function play(){
 const attempt=++playAttempt;
 if(p.ended)seekAll(0);
 requested=true;waiting=false;
 alignPaused();
 if(single)buffering();
 try{
   if(p.error){const t=p.currentTime;p.load();if(t)seekAll(t)}
   Promise.all(stems.map(a=>a.play())).then(()=>{
     if(attempt===playAttempt&&requested&&!p.paused)playing();
   }).catch(e=>{
     if(attempt===playAttempt&&!waiting)playbackError(e);
   });
 }catch(e){playbackError(e)}
 sync();
}
function toggle(s){if(current!==s)load(s);if(!requested){hit=-1;play()}else pause()}
function step(d,resume=requested){
 const next=playlist[(playlist.indexOf(current)+d+playlist.length)%playlist.length];
 if(viewed&&viewed===current&&viewed!==next)location.hash=next.id;
 load(next,playlist);if(resume)play();
}
function checkLoop(){
 if(loop&&!p.paused&&!p.seeking&&pendingSeek===null&&p.currentTime>=loop[1])beginPass();
}
function tick(){
 checkLoop();
 draw();if(!p.paused)frame=requestAnimationFrame(tick);
}
p.onplay=()=>{
 if(!requested){p.pause();return}
 sync();line?.querySelector('.shade')?.remove();line?.querySelector('.cursor')?.remove();line=null;cancelAnimationFrame(frame);tick();
};
p.onpause=()=>{
 if(!p.paused)return;
 if(requested&&!waiting&&!p.ended)pause();
 cancelAnimationFrame(frame);sync();draw();
};
p.ontimeupdate=()=>{checkLoop();align();if(p.paused)draw()};
p.onended=()=>{if(!requested||!p.ended)return;pause();if(loop){beginPass();play()}else if($('continuous').getAttribute('aria-pressed')==='true')step(1,true);else sync()};
p.onseeked=draw;
$('directAudio').onclick=pause;
$('toggle').onclick=()=>toggle(current);
$('speed').onchange=setSpeed;
$('seek').oninput=e=>seekTo(Number(e.target.value));
function flip(id){let b=$(id),v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(v));return v}
$('continuous').onclick=()=>flip('continuous');
$('follow').onclick=()=>{if(flip('follow')&&current===viewed&&line)line.scrollIntoView({block:'center'})};
$('loop').onclick=()=>{
 if(loop){resetLoop();return}
 const data=getData();if(!data)return;
 if(current!==viewed)load(viewed);
 markLoop(data,section(data,pendingSeek??p.currentTime));seekTo(loop[0]);
};
$('jump').onchange=e=>{
 const data=getData(),x=Number(e.target.value);
 if(!data)return;
 practice(data.time[x]);
};
$('paper').onclick=e=>{
 if(feedback.active){
   const box=e.target.closest('[data-measure]');
   if(box)feedback.openBar(Number(box.dataset.measure));
   return;
 }
 const el=e.target.closest('[data-row]');if(!el)return;
 const r=getData().parts[part][+el.dataset.row],rect=el.getBoundingClientRect();
 const x=(e.clientX-rect.left)*1190/rect.width;
 const k=last(r.boxes,box=>box[0]<=x);
 practice(getData().time[r.first+k]);
};
document.addEventListener('click',async e=>{
 if(requested&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.target.closest('#browse a[href^="#BV"]'))pause();
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.start)toggle(find(b.dataset.start));
 if(b.dataset.part!==undefined){part=Number(b.dataset.part);paint()}
 if(b.dataset.like){
   const id=b.dataset.like;likes.has(id)?likes.delete(id):likes.add(id);
   try{localStorage.setItem('cifra-likes',JSON.stringify([...likes]))}catch{notify('收藏只在本次打开期间有效')}
   if(viewed)b.outerHTML=heart(viewed);else listSongs();
 }
 if(b.id==='share'){
   try{await navigator.clipboard.writeText(location.href);notify('已复制曲谱链接')}catch{notify('复制地址栏中的网址即可分享')}
 }
 if(b.id==='reset'){$('query').value='';if(favorites&&!likes.size)location.hash='library';listSongs()}
});
$('about').onclick=()=>$('help').showModal();
$('home').onclick=$('favs').onclick=()=>{page=1;$('query').value='';if(!viewed)listSongs()};
$('sort').onchange=$('query').oninput=()=>{page=1;listSongs()};
document.addEventListener('keydown',e=>{
 if($('report').open)return;
 if(e.key==='Escape'&&!$('queuePanel').hidden){$('queueClose').onclick();return}
 if(e.key==='Escape'&&!$('mixer').hidden){$('mixClose').onclick();return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$('help').open||e.target.closest('input,select,button'))return;
 if(e.key===' '&&(viewed||current)){e.preventDefault();toggle(viewed||current)}
 if(e.key==='/'&&!viewed){e.preventDefault();$('query').focus()}
});
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',pause);
window.addEventListener('pageshow',e=>{if(e.persisted)pause()});
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)));
$('context').textContent=preview?'本地预览 · 包含待确认曲谱':'Guitar Pro 弹唱谱';
const feedback=createFeedback();
route();
