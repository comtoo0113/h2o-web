/* H2O 게임즈 — 하위 페이지 공용: 위 메뉴 · 사진 크게 보기 · 소식 그리기 */
(()=>{
const nav=document.querySelector('.nav');
const onS=()=>nav&&nav.classList.toggle('solid',scrollY>24);onS();addEventListener('scroll',onS,{passive:true});

/* 폰 · 키보드 없는 태블릿(터치만)에선 PC 게임 시식 단추(.btn.try[data-pc] — 서울탈출 · 조선좀비)를 막고 글을 바꿈. 기울기 볼은 그대로 */
const touch=matchMedia('(hover: none) and (pointer: coarse)');
const pcTry=[...document.querySelectorAll('.btn.try[data-pc]')].map(a=>[a,a.getAttribute('href'),a.textContent]);
const syncTry=()=>pcTry.forEach(([a,h,t])=>{const off=touch.matches;a.classList.toggle('pc-off',off);
  if(off){a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.textContent='시식은 PC에서 할 수 있어요'}else{a.setAttribute('href',h);a.removeAttribute('aria-disabled');a.textContent=t}});
syncTry();touch.addEventListener('change',syncTry);

/* 사진 크게 보기 — .ph[data-big] 를 누르면. 같은 [data-gal] 묶음 안에서 앞뒤로 */
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<div class="lb-f"><img alt=""></div><p></p><button class="x" aria-label="닫기">×</button><button class="pv" aria-label="앞 사진">‹</button><button class="nx" aria-label="다음 사진">›</button>';
document.body.append(lb);
const lbF=lb.querySelector('.lb-f'),lbImg=lb.querySelector('img'),lbCap=lb.querySelector('p');
let list=[],idx=0,back=null,lbT=0,lbAt=0;
/* 빈 틀 ⑤ — 누르면 바로 제 크기 틀(작은 사진이 받아져 있으면 그걸 먼저 깔고), 0.3초 안에 안 오면 옅은 물결, 큰 사진이 오면 서서히. 앞 사진은 바로 감춤 */
function lbDone(){clearTimeout(lbT);const left=lbAt?400-(performance.now()-lbAt):0;
  setTimeout(()=>{lbF.classList.remove('sk');lbImg.classList.add('in');lbF.setAttribute('aria-busy','false')},Math.max(0,left))}
lbImg.addEventListener('load',()=>{if(lbImg.naturalWidth)lbF.style.setProperty('--r',lbImg.naturalWidth/lbImg.naturalHeight);lbDone()});
lbImg.addEventListener('error',()=>{clearTimeout(lbT);lbF.classList.remove('sk');lbF.setAttribute('aria-busy','false')});
function show(i){idx=(i+list.length)%list.length;const el=list[idx];
  const th=el.querySelector('img'),ok=th&&th.complete&&th.naturalWidth;
  clearTimeout(lbT);lbAt=0;lbF.classList.remove('sk');lbImg.classList.remove('in');
  lbF.style.setProperty('--r',ok?th.naturalWidth/th.naturalHeight:16/9);
  lbF.style.backgroundImage=ok?`url("${th.currentSrc||th.src}")`:'';
  lbImg.src=el.dataset.big;lbImg.alt=el.dataset.cap||'';lbCap.textContent=el.dataset.cap||'';
  if(lbImg.complete&&lbImg.naturalWidth){lbImg.style.transition='none';lbImg.classList.add('in');void lbImg.offsetWidth;lbImg.style.transition=''}
  else{lbF.setAttribute('aria-busy','true');lbT=setTimeout(()=>{lbF.style.setProperty('--sk-d',-Math.round(performance.now()%1800)+'ms');lbF.classList.add('sk');lbAt=performance.now()},300)}
  lb.querySelector('.pv').style.display=lb.querySelector('.nx').style.display=list.length>1?'':'none'}
function open(el){const grp=el.closest('[data-gal]')||document;list=[...grp.querySelectorAll('.ph[data-big]')];back=el;show(list.indexOf(el));
  lb.classList.add('open');document.body.classList.add('lb-open');lb.querySelector('.x').focus({preventScroll:true})}
function close(){lb.classList.remove('open');document.body.classList.remove('lb-open');if(back)back.focus({preventScroll:true})}
document.querySelectorAll('.ph[data-big]').forEach(p=>{p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label',(p.dataset.cap||'사진')+' 크게 보기')});
document.addEventListener('click',e=>{const p=e.target.closest('.ph[data-big]');if(p)open(p)});
document.addEventListener('keydown',e=>{
  if(lb.classList.contains('open')){if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(idx-1);else if(e.key==='ArrowRight')show(idx+1);return}
  if(e.key==='Enter'&&document.activeElement&&document.activeElement.matches('.ph[data-big]'))open(document.activeElement)});
lb.addEventListener('click',e=>{if(e.target.closest('.pv'))show(idx-1);else if(e.target.closest('.nx'))show(idx+1);else if(e.target===lb||e.target.closest('.x'))close()});

/* 차례 칸 — 내려서 위 메뉴 밑으로 지나가면 단추들이 오른쪽 세로 목록으로 하나씩 날아가 붙고, 다시 올라오면 제자리로.
   오른쪽 목록을 눌러 이동 · 지금 읽는 절 표시. 900 이하 화면에선 그대로, 움직임 줄이기 설정이면 날지 않고 바로 */
const src=document.querySelector('.toc,.pick[data-dock]');
if(src){
  const links=[...src.querySelectorAll('a[href^="#"]')];
  const dock=document.createElement('nav');dock.className='toc-dock';dock.setAttribute('aria-label','차례');
  links.forEach(a=>{const it=document.createElement('a');it.href=a.getAttribute('href');it.append(document.createElement('i'));const sp=document.createElement('span');sp.textContent=a.textContent;it.append(sp);dock.append(it)});
  document.body.append(dock);
  const items=[...dock.children],secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  const wide=matchMedia('(min-width:901px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
  const c0=getComputedStyle(links[0]),chip={borderColor:c0.borderTopColor,backgroundColor:c0.backgroundColor},bare={borderColor:'rgba(255,255,255,0)',backgroundColor:'rgba(255,255,255,0)'};
  let docked=false,gen=0;
  const stop=els=>els.forEach(e=>e.getAnimations({subtree:true}).forEach(a=>a.cancel()));
  function settle(){stop(items);stop(links);src.classList.remove('fly');dock.classList.toggle('show',docked);dock.classList.toggle('panel',docked);src.classList.toggle('gone',docked)}
  /* 내릴 땐 오른쪽 목록 단추가, 올릴 땐 본래 단추가 지금 보이는 자리에서 제자리로 날아감 → 끝자리는 늘 정확 */
  function fly(want,anim){
    if(want===docked)return;docked=want;const g=++gen;
    if(!anim||calm.matches){settle();return}
    const from=(want?links:items).map(e=>e.getBoundingClientRect());
    settle();
    const movers=want?items:links;
    if(!want)src.classList.add('fly');
    const nat=movers.map(e=>e.getBoundingClientRect()),done=[];
    movers.forEach((m,k)=>{
      const f=from[k],n=nat[k],d=(want?k:movers.length-1-k)*26;
      done.push(m.animate([Object.assign({transform:`translate(${f.left-n.left}px,${f.top-n.top}px)`},want?chip:bare),Object.assign({transform:'none'},want?bare:chip)],
        {duration:640,delay:d,easing:'cubic-bezier(.2,.75,.15,1)',fill:'backwards'}).finished);
      if(want)done.push(m.firstElementChild.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:300,delay:d+380,easing:'ease-out',fill:'backwards'}).finished);
    });
    Promise.all(done).then(()=>{if(g===gen)src.classList.remove('fly')},()=>{});
  }
  let ticking=false;
  function check(anim){
    ticking=false;
    const top=src.getBoundingClientRect().top;
    fly(wide.matches&&(docked?top<96:top<72),anim);
    if(!docked)return;
    let cur=0;const line=innerHeight*.38;
    secs.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<line)cur=k});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=secs.length-1;
    items.forEach((it,k)=>it.classList.toggle('on',k===cur));
  }
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>check(true))}},{passive:true});
  addEventListener('resize',()=>check(false));
  check(false);

  /* 좁은 화면(900 이하 · 오른쪽 목록 자리 없음) — 차례 단추가 위 메뉴 밑을 지나가면 메뉴 바로 밑에 긴 띠가 생기고
     단추들이 위에서 하나씩 내려옴. 다시 올라가면 거꾸로 하나씩 올라가 사라짐. 띠는 옆으로 밀어 넘김 · 지금 읽는 절 표시 */
  const narrow=matchMedia('(max-width:900px)');
  const bar=document.createElement('nav');bar.className='toc-bar';bar.setAttribute('aria-label','차례');
  const row=document.createElement('div');row.className='tb-row';bar.append(row);
  links.forEach(a=>{const it=document.createElement('a');it.href=a.getAttribute('href');it.textContent=a.textContent;row.append(it)});
  document.body.append(bar);
  const bits=[...row.children];
  let barOn=false,bgen=0,bcur=-1;
  const place=()=>{const h=nav?nav.getBoundingClientRect().bottom:0;bar.style.top=Math.max(0,Math.round(h))+'px';
    document.documentElement.style.setProperty('--tbh',Math.round(Math.max(0,h)+bar.offsetHeight+8)+'px')};
  function barShow(want,anim){
    if(want===barOn)return;barOn=want;const g=++bgen;
    stop([bar,...bits]);
    if(want){place();bar.classList.add('show');row.scrollLeft=0}
    if(!anim||calm.matches){bar.classList.toggle('show',want);return}
    if(want){
      bar.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:260,easing:'cubic-bezier(.2,.75,.15,1)'});
      bits.forEach((it,k)=>it.animate([{transform:'translateY(-150%)',opacity:0},{transform:'none',opacity:1}],
        {duration:420,delay:90+k*55,easing:'cubic-bezier(.2,.75,.15,1)',fill:'backwards'}));
    }else{
      const n=bits.length,last=[];
      bits.forEach((it,k)=>last.push(it.animate([{transform:'none',opacity:1},{transform:'translateY(-150%)',opacity:0}],
        {duration:220,delay:(n-1-k)*30,easing:'ease-in',fill:'forwards'}).finished));
      last.push(bar.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:240,delay:(n-1)*30+120,easing:'ease-in',fill:'forwards'}).finished);
      Promise.all(last).then(()=>{if(g===bgen){bar.classList.remove('show');stop([bar,...bits])}},()=>{});
    }
  }
  let bt=false;
  function bcheck(anim){
    bt=false;
    if(!narrow.matches){if(barOn)barShow(false,false);return}
    const nb=nav?nav.getBoundingClientRect().bottom:0,top=src.getBoundingClientRect().bottom;
    barShow(barOn?top<nb+24:top<nb,anim);
    if(!barOn)return;
    let k0=0;const line=innerHeight*.38;
    secs.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<line)k0=k});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k0=secs.length-1;
    bits.forEach((it,k)=>it.classList.toggle('on',k===k0));
    if(k0!==bcur){bcur=k0;const it=bits[k0];row.scrollTo({left:it.offsetLeft-(row.clientWidth-it.offsetWidth)/2,behavior:anim&&!calm.matches?'smooth':'auto'})}
  }
  addEventListener('scroll',()=>{if(!bt){bt=true;requestAnimationFrame(()=>bcheck(true))}},{passive:true});
  addEventListener('resize',()=>{place();bcheck(false)});
  /* 글꼴(Pretendard)이 늦게 오면 메뉴가 3줄→2줄로 줄어듦 — 메뉴 높이가 바뀔 때마다 띠 자리 · 건너뛸 여백 다시 잡기 */
  if(nav&&window.ResizeObserver)new ResizeObserver(()=>place()).observe(nav);
  place();bcheck(false);
}

/* 소식 — data=[{v,g:[[소제목,[줄…]]]}] 를 접는 칸으로. 처음 first 개, 「더 보기」마다 20 개씩 */
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY=/^(F\d{0,2}|[A-Z0-9?]|Enter|Esc|Tab|Shift|Ctrl|Space)$/;
const line=s=>esc(s).replace(/\[([^\]]{1,24})\]/g,(m,k)=>KEY.test(k)?`<kbd>${k}</kbd>`:`「${k}」`);
window.renderNews=(el,data,first=10,label='판')=>{
  let shown=0;
  const box=document.createElement('div');box.className='news';el.append(box);
  const row=document.createElement('div');row.className='more-row';
  const btn=document.createElement('button');btn.className='btn';row.append(btn);el.append(row);
  function add(n){const part=data.slice(shown,shown+n);
    box.insertAdjacentHTML('beforeend',part.map((e,i)=>`<details${shown+i===0?' open':''}><summary><b>${esc(e.v)}</b><span>${esc(e.g.map(x=>x[0]).join(' · '))}</span></summary><div class="nb">`+
      e.g.map(([t,ls])=>`<h4>${esc(t)}</h4><ul>${ls.map(l=>`<li>${line(l)}</li>`).join('')}</ul>`).join('')+`</div></details>`).join(''));
    shown+=part.length;const left=data.length-shown;
    row.style.display=left>0?'':'none';btn.textContent=`이전 소식 더 보기 (남은 ${left}${label})`}
  btn.onclick=()=>add(20);add(first);
};
})();
