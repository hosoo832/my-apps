// 몸만들기 — 오프라인 캐시
// 화면(HTML)은 인터넷이 되면 항상 최신으로, 안 되면 저장본으로.
// 사진·아이콘은 저장본 우선.
const VERSION='v4-2026-12-24';
const CORE=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png',  "img/bodyweight_walking_lunge-0.jpg",  "img/bodyweight_walking_lunge-1.jpg",  "img/butt_lift_bridge-0.jpg",  "img/butt_lift_bridge-1.jpg",  "img/calf_stretch_hands_against_wall-0.jpg",  "img/calf_stretch_hands_against_wall-1.jpg",  "img/dead_bug-0.jpg",  "img/dead_bug-1.jpg",  "img/glute_kickback-0.jpg",  "img/glute_kickback-1.jpg",  "img/hamstring_stretch-0.jpg",  "img/hamstring_stretch-1.jpg",  "img/incline_push_up-0.jpg",  "img/incline_push_up-1.jpg",  "img/isometric_chest_squeezes-0.jpg",  "img/isometric_chest_squeezes-1.jpg",  "img/plank-0.jpg",  "img/plank-1.jpg",  "img/pushups-0.jpg",  "img/pushups-1.jpg",  "img/side_bridge-0.jpg",  "img/side_bridge-1.jpg",  "img/single_leg_glute_bridge-0.jpg",  "img/single_leg_glute_bridge-1.jpg",  "img/sit_squats-0.jpg",  "img/sit_squats-1.jpg",  "img/standing_dumbbell_calf_raise-0.jpg",  "img/standing_dumbbell_calf_raise-1.jpg",  "img/superman-0.jpg",  "img/superman-1.jpg"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  const isPage=req.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/');
  if(isPage){
    e.respondWith(fetch(req).then(r=>{ const cp=r.clone(); caches.open(VERSION).then(c=>c.put(req,cp)); return r; })
      .catch(()=>caches.match(req).then(r=>r||caches.match('index.html'))));
    return;
  }
  // 사진·아이콘·글꼴: 저장본 우선, 없으면 받아서 저장
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
    if(r.ok||r.type==='opaque'){ const cp=r.clone(); caches.open(VERSION).then(c=>c.put(req,cp)); }
    return r;
  })));
});
