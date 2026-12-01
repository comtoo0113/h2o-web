/* 빈 틀(스켈레톤) — 사진 · 영상 첫 그림이 화면에 들어오고 0.3초 안에 안 오면, 그 자리 그대로 사진 색을 띤 옅은 물결 틀을 보이고
   다 오면 서서히 바꿈(한 번 뜨면 최소 0.4초). 10초 넘으면 물결을 멈춤. 움직임 줄이기 설정이면 물결 없음.
   자리마다 ON 에서 켜고 끔: hero ① 게임 쪽 맨 위 · gal ② 게임 쪽 사진 모음 · vids ③ 영상 쪽 · dlg ④ 첫 화면 상세 창.
   색 표 C 는 tools/sk_colors.py 가 채움(사진마다 가장 넓게 덮는 색) */
(()=>{
const ON={hero:1,gal:1,vids:1,dlg:1};
const C={"assets/joseon/boss_jangsu.webp":"#493e2b","assets/joseon/boss_jangsu_s.webp":"#493e2b","assets/joseon/eupnae.webp":"#505d39","assets/joseon/eupnae_s.webp":"#505d39","assets/joseon/farm_fight.webp":"#364520","assets/joseon/farm_fight_s.webp":"#3d4823","assets/joseon/field.webp":"#7696bd","assets/joseon/field_s.webp":"#7696bd","assets/joseon/forest.webp":"#342b19","assets/joseon/forest_s.webp":"#342b18","assets/joseon/inventory.webp":"#51462f","assets/joseon/inventory_s.webp":"#51462f","assets/joseon/jail.webp":"#463f28","assets/joseon/jail_s.webp":"#463f28","assets/joseon/magic.webp":"#7796bd","assets/joseon/magic_s.webp":"#7897bd","assets/joseon/map.webp":"#323129","assets/joseon/map_s.webp":"#323129","assets/joseon/night_street.webp":"#10161f","assets/joseon/night_street_s.webp":"#121418","assets/joseon/night_village.webp":"#0d0a08","assets/joseon/night_village_s.webp":"#0d0a08","assets/joseon/river.webp":"#728faf","assets/joseon/river_s.webp":"#728faf","assets/joseon/sanseong.webp":"#515c2b","assets/joseon/sanseong_s.webp":"#515c2b","assets/joseon/skills.webp":"#b99c6b","assets/joseon/skills_s.webp":"#b99c6c","assets/joseon/talk.webp":"#352212","assets/joseon/talk_s.webp":"#352211","assets/joseon/v_boss_p.webp":"#493e2a","assets/joseon/v_field_p.webp":"#7b99bd","assets/joseon/v_fight_p.webp":"#7394bd","assets/joseon/v_magic_p.webp":"#7695bc","assets/joseon/v_night_p.webp":"#0b0806","assets/seoul/01_shelter.webp":"#27292c","assets/seoul/01_shelter_s.webp":"#27292c","assets/seoul/02_market.webp":"#03050a","assets/seoul/02_market_s.webp":"#03050a","assets/seoul/03_stash.webp":"#060607","assets/seoul/03_stash_s.webp":"#060607","assets/seoul/04_map.webp":"#273226","assets/seoul/04_map_s.webp":"#0e1b12","assets/seoul/05_parts.webp":"#020202","assets/seoul/05_parts_s.webp":"#020202","assets/seoul/06_deco.webp":"#665f52","assets/seoul/06_deco_s.webp":"#665f52","assets/seoul/07_hospital.webp":"#0c0c0a","assets/seoul/07_hospital_s.webp":"#0c0c0a","assets/seoul/08_mall.webp":"#2e2b26","assets/seoul/08_mall_s.webp":"#2e2b26","assets/seoul/09_roof.webp":"#5e5f63","assets/seoul/09_roof_s.webp":"#5d5f62","assets/seoul/10_bridge.webp":"#414242","assets/seoul/10_bridge_s.webp":"#414242","assets/seoul/11_tunnel.webp":"#080a18","assets/seoul/11_tunnel_s.webp":"#070a18","assets/seoul/12_school.webp":"#0c0a08","assets/seoul/12_school_s.webp":"#0c0a08","assets/seoul/13_site.webp":"#534739","assets/seoul/13_site_s.webp":"#35312d","assets/seoul/14_base.webp":"#0c0a08","assets/seoul/14_base_s.webp":"#0c0a08","assets/seoul/15_loot.webp":"#040303","assets/seoul/15_loot_s.webp":"#030303","assets/seoul/16_throw.webp":"#2d2a26","assets/seoul/16_throw_s.webp":"#2d2a25","assets/seoul/17_gas.webp":"#191b0f","assets/seoul/17_gas_s.webp":"#1a1e12","assets/seoul/v_enemies_p.webp":"#11120d","assets/seoul/v_guns_p.webp":"#15191e","assets/seoul/v_loop_p.webp":"#16191e","assets/seoul/v_seoul_p.webp":"#080b0f","assets/seoul/v_shelter_p.webp":"#b1a69a","assets/tilt/duo.webp":"#161d2f","assets/tilt/duo_s.webp":"#161d2f","assets/tilt/menu.webp":"#0b0e18","assets/tilt/menu_s.webp":"#0b0e18","assets/tilt/start.webp":"#141c2d","assets/tilt/start_s.webp":"#ddc89a","assets/tilt/tilt.webp":"#0e131e","assets/tilt/tilt_s.webp":"#0e131e"};
if(!('IntersectionObserver' in window)||!window.PerformanceObserver)return;

const st=document.createElement('style');
st.textContent=
'.ph.sk{background:color-mix(in srgb,color-mix(in srgb,var(--sk-c,#3a2a55) 20%,#0d0919) 93%,#fff)}'+
'.ph.sk::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.07) 50%,transparent);'+
  'transform:translateX(-100%);animation:sk-wave 1.8s ease-in-out infinite;animation-delay:var(--sk-d,0ms);will-change:transform}'+
'.ph.sk-still::before,.ph.sk-in::before{animation:none;opacity:0;transition:opacity .25s}'+
'.ph.sk-img img{transition:opacity .25s ease,transform .5s cubic-bezier(.2,.75,.2,1)}'+
'.ph.sk-img.sk-on img{opacity:0}'+
'@keyframes sk-wave{to{transform:translateX(100%)}}'+
'@media (prefers-reduced-motion:reduce){.ph.sk::before{display:none}}';
document.head.append(st);

/* 영상 첫 그림(poster)은 load 알림이 없어서 — 받기를 마친 파일 주소를 모아 봄 */
const got=new Set(),wait=new Map();
try{new PerformanceObserver(l=>{for(const e of l.getEntries()){got.add(e.name);const w=wait.get(e.name);if(w){wait.delete(e.name);w.forEach(f=>f())}}})
  .observe({type:'resource',buffered:true})}catch(e){return}
const onGot=(u,f)=>{if(got.has(u))return f();if(!wait.has(u))wait.set(u,[]);wait.get(u).push(f)};
const key=s=>(s||'').replace(/^(\.\.\/)+/,'');
const kind=ph=>ph.closest('#dlg')?'dlg':ph.closest('.hero')?'hero':/\/videos\.html$/.test(location.pathname)?'vids':/\/games\//.test(location.pathname)?'gal':null;

function on(ph,im,v){
  const t0=performance.now();
  const c=C[key(im?im.getAttribute('src'):v.getAttribute('poster'))];if(c)ph.style.setProperty('--sk-c',c);
  ph.style.setProperty('--sk-d',-Math.round(t0%1800)+'ms');   /* 모든 틀 같은 박자 */
  ph.classList.add('sk','sk-on');if(im)ph.classList.add('sk-img');ph.setAttribute('aria-busy','true');
  const still=setTimeout(()=>ph.classList.add('sk-still'),10000);
  let ended=false;
  const off=()=>{if(ended)return;ended=true;clearTimeout(still);
    setTimeout(()=>{ph.classList.add('sk-in');ph.classList.remove('sk-on');ph.setAttribute('aria-busy','false');
      setTimeout(()=>ph.classList.remove('sk','sk-img','sk-in','sk-still'),300)},Math.max(0,400-(performance.now()-t0)))};
  if(im){im.addEventListener('load',off,{once:true});
    im.addEventListener('error',()=>{ended=true;clearTimeout(still);ph.classList.add('sk-still');ph.classList.remove('sk-on');ph.setAttribute('aria-busy','false')},{once:true})}
  else onGot(v.poster,off);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const g=e.target._skGo;if(g)g()}));
function watch(ph){
  if(ph._skW)return;ph._skW=1;
  const k=kind(ph);if(!k||!ON[k])return;
  const im=ph.querySelector('img'),v=im?null:ph.querySelector('video');
  if(!im&&!(v&&v.getAttribute('poster')))return;
  const ready=()=>im?(im.complete&&im.naturalWidth>0):got.has(v.poster);
  if(ready())return;
  ph._skGo=()=>{if(!ready())setTimeout(()=>{if(!ready())on(ph,im,v)},300)};
  io.observe(ph);
}
document.querySelectorAll('.ph').forEach(watch);
/* 상세 창처럼 나중에 그려 넣는 칸 */
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches('.ph'))watch(n);n.querySelectorAll('.ph').forEach(watch)})))
  .observe(document.body,{childList:true,subtree:true});
})();
