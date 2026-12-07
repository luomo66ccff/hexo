'use strict';

/*
 * Injects the synchronous first-paint Swarm Rebuild boot guard right after
 * <meta charset="UTF-8"> and adds the home header replay entry (t017).
 * Standalone pages under march7th/ are left untouched.
 */
const CHARSET_ANCHOR = '<meta charset="UTF-8">';
const SCROLL_ANCHOR = '<div id="scroll-down">';

const BOOT_SNIPPET = `<style id="lm-swarm-boot-critical">/* Inline before page assets as well as bundled; JavaScript opts into the guard. */
html.lm-swarm-pending body>:not(script):not(style):not(link):not(template):not(noscript){opacity:0!important;transition:none!important}
html.lm-swarm-restoring body>:not(script):not(style):not(link):not(template):not(noscript){transition:none!important}
#lm-swarm-boot{all:initial;position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#f3f0e9;color:#353535;font:500 12px/1.4 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;pointer-events:auto;contain:strict}
#lm-swarm-boot .lm-sb-center{position:relative;display:grid;place-items:center;width:220px;height:190px}
#lm-swarm-boot .lm-sb-mark{display:grid;place-items:center;width:60px;height:60px;border-radius:16px;background:#d7dade;color:#fff;font-size:30px;font-weight:700}
#lm-swarm-boot .lm-sb-cursor{position:absolute;width:24px;height:28px;animation:lm-swarm-boot-orbit 2.8s ease-in-out infinite;filter:drop-shadow(0 1px 1.5px #0004)}
#lm-swarm-boot .lm-sb-cursor.a{left:38px;top:28px;color:#f24e1e}
#lm-swarm-boot .lm-sb-cursor.b{right:30px;top:65px;color:#a259ff;animation-delay:-.9s}
#lm-swarm-boot .lm-sb-cursor.c{left:65px;bottom:20px;color:#1abcfe;animation-delay:-1.8s}
#lm-swarm-boot .lm-sb-label{position:absolute;top:161px;left:0;width:100%;text-align:center;color:#777}
#lm-swarm-boot .lm-sb-hud{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;box-sizing:border-box;max-width:calc(100vw - 16px);padding:6px 6px 6px 12px;border-radius:12px;background:rgba(30,30,30,.94);color:#cfcfcf;box-shadow:0 10px 30px #0004,inset 0 0 0 1px #ffffff12;white-space:nowrap}
#lm-swarm-boot button{all:unset;box-sizing:border-box;padding:7px 10px;border-radius:8px;background:#0d99ff;color:#fff;cursor:pointer;font:500 12px/1.2 Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
#lm-swarm-boot button:focus-visible{outline:2px solid #8fd0ff;outline-offset:3px}
html[data-theme=dark] #lm-swarm-boot{background:#17191d;color:#ddd}
@keyframes lm-swarm-boot-orbit{0%,100%{transform:translate(0,0) rotate(-8deg)}50%{transform:translate(18px,-14px) rotate(11deg)}}
@media(prefers-color-scheme:dark){html:not([data-theme=light]) #lm-swarm-boot{background:#17191d;color:#ddd}}
@media(prefers-reduced-motion:reduce){#lm-swarm-boot .lm-sb-cursor{animation:none}}
</style><script id="lm-swarm-boot-script">/* Synchronous, dependency-free first-paint cover. No JavaScript means no guard. */
(function(){
 'use strict';
 if(window.LuomoSwarmBoot)return;
 const html=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let epoch=0,pending=false,cancelled=false,reason='idle',timer=0,restoreFrame=0,node=null;
 const state=()=>({pending,epoch,cancelled,reason});
 const notify=()=>document.dispatchEvent(new CustomEvent('luomo:swarm-boot',{detail:state()}));
 function releaseVisual(id){
  if(id!==epoch)return false;
  clearTimeout(timer);timer=0;
  if(!pending&&!node&&!html.classList.contains('lm-swarm-pending'))return true;
  cancelAnimationFrame(restoreFrame);restoreFrame=0;
  html.classList.add('lm-swarm-restoring');html.classList.remove('lm-swarm-pending');
  if(document.body)for(const child of document.body.children)getComputedStyle(child).opacity;
  restoreFrame=requestAnimationFrame(()=>{if(id===epoch){html.classList.remove('lm-swarm-restoring');restoreFrame=0;}});
  if(node){node.remove();node=null;}
  pending=false;return true;
 }
 function cancel(why,id=epoch){
  if(id!==epoch)return false;
  cancelled=true;reason=why||'cancel';releaseVisual(id);notify();return true;
 }
 function covered(id){
  if(id!==epoch||cancelled)return false;
  releaseVisual(id);reason='covered';notify();return true;
 }
 function abort(why,skip){
  const id=epoch;cancel(why,id);
  try{
   if(skip){if(window.LuomoSwarm)window.LuomoSwarm.skip();else window.SwarmWeb?.skip();}
   else if(window.LuomoSwarm)window.LuomoSwarm.close(why);else window.SwarmWeb?.stop(why);
  }catch(_){/* The independent visual release already succeeded. */}
 }
 function front(id){if(id===epoch&&pending&&node)html.appendChild(node);}
 function arm(why){
  if(reduce.matches||document.hidden){cancel(reduce.matches?'reduced':'hidden');return epoch;}
  clearTimeout(timer);cancelAnimationFrame(restoreFrame);restoreFrame=0;
  if(node){node.remove();node=null;}
  epoch++;const id=epoch;pending=true;cancelled=false;reason=why||'load';
  // Register fail-open before adding any opacity guard or constructing its UI.
  timer=setTimeout(()=>{if(id===epoch&&pending)abort('timeout',false);},12000);
  try{
   const arrow='<path d="M2 1 L2 23 L8 17 L12 26 L16 24 L12 15 L21 15 Z" fill="currentColor" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>';
   node=document.createElement('div');node.id='lm-swarm-boot';
   node.innerHTML='<div class="lm-sb-center" aria-hidden="true"><div class="lm-sb-mark">S</div>'+['a','b','c'].map(c=>'<svg class="lm-sb-cursor '+c+'" viewBox="0 0 24 28">'+arrow+'</svg>').join('')+'<span class="lm-sb-label">光标施工队正在准备</span></div><div class="lm-sb-hud"><span role="status">Preparing the swarm…</span><button type="button">跳过渲染</button></div>';
   node.querySelector('button').addEventListener('click',()=>{if(id===epoch)abort('skip',true);});
   html.classList.remove('lm-swarm-restoring');html.appendChild(node);html.classList.add('lm-swarm-pending');notify();
  }catch(_){cancel('error',id);}
  return id;
 }
 window.LuomoSwarmBoot=Object.freeze({state,arm,cancel,covered,front,skip:()=>abort('skip',true)});
 window.addEventListener('error',event=>{
  const script=event.target;if(!pending||script?.localName!=='script'||!script.src)return;
  try{const url=new URL(script.src,location.href);if(url.origin===location.origin&&/\\/js\\/(swarm-web|luomo-swarm)\\.js$/.test(url.pathname))abort('asset-error',false);}catch(_){}
 },true);
 window.addEventListener('keydown',event=>{if(pending&&event.key==='Escape')abort('escape',false);},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel('hidden');if(!window.LuomoSwarm)window.SwarmWeb?.stop('hidden');}});
 window.addEventListener('pagehide',()=>{cancel('pagehide');if(!window.LuomoSwarm)window.SwarmWeb?.stop('pagehide');});
 window.addEventListener('pageshow',event=>{if(event.persisted)cancel('bfcache');});
 reduce.addEventListener('change',()=>{if(reduce.matches){cancel('reduced');if(!window.LuomoSwarm)window.SwarmWeb?.stop('reduced');}});
 document.addEventListener('pjax:send',()=>{if(!window.LuomoSwarm){window.SwarmWeb?.stop('navigation');cancel('navigation');arm('navigation');}});
 document.addEventListener('pjax:error',()=>{if(!window.LuomoSwarm)abort('error',false);});
 arm('load');
})();
</script>`;

const REPLAY_ENTRY = '<div class="lm-swarm-entry" hidden><button type="button" data-lm-swarm><span aria-hidden="true">↖</span><span>叫来光标施工队</span><small>Swarm Rebuild · 3×</small></button></div>';

hexo.extend.filter.register('after_render:html', function (html, locals) {
  if (typeof html !== 'string' || html.includes('id="lm-swarm-boot-critical"')) return html;
  const reqPath = String((locals && locals.path) || '');
  if (reqPath.startsWith('march7th/')) return html;
  const idx = html.indexOf(CHARSET_ANCHOR);
  if (idx === -1) return html;

  let out = html.slice(0, idx + CHARSET_ANCHOR.length) + BOOT_SNIPPET + html.slice(idx + CHARSET_ANCHOR.length);

  const page = locals && locals.page;
  if (page && page.__index === true && (!page.current || page.current === 1) && !out.includes('class="lm-swarm-entry"')) {
    const scroll = out.indexOf(SCROLL_ANCHOR);
    const infoEnd = scroll > 0 ? out.lastIndexOf('</div>', scroll) : -1;
    if (infoEnd > 0) out = out.slice(0, infoEnd) + REPLAY_ENTRY + out.slice(infoEnd);
  }
  return out;
}, 20);
