/* The original renderer owns its shadow-root HUD, rulers, cursors and tools. */
(function(){
 'use strict';
 if(window.LuomoSwarm)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let autoRoot=null,autoEpoch=-1,queued=null,activeEpoch=null,starts=0,autoStarts=0,last={phase:'idle',active:false,starts:0,autoStarts:0};
 const boot=()=>window.LuomoSwarmBoot;
 const epoch=()=>boot()?.state().epoch??0;
 const valid=id=>{const b=boot()?.state();return !b||(b.epoch===id&&!b.cancelled);};
 const transitioning=()=>document.documentElement.matches('.lm-vt-page,.lm-swapping,.lm-vt-theme');
 function clearQueue(ticket=queued){
  if(!ticket)return;ticket.observer?.disconnect();cancelAnimationFrame(ticket.raf);window.removeEventListener('swarmweb:state',ticket.ready);if(queued===ticket)queued=null;
 }
 function publish(s,id){
  if(boot()&&id!==epoch())return;
  if(s.phase==='building')boot()?.front(id);
  else if(s.phase==='error'||s.phase==='releasing')boot()?.cancel(s.reason||'error',id);
  else if(s.phase==='live'){if(s.reason==='skip')boot()?.cancel('skip',id);else boot()?.covered(id);}
  last={...s,epoch:id,starts,autoStarts,active:!['idle','live','error'].includes(s.phase)};
  document.dispatchEvent(new CustomEvent('luomo:swarm-state',{detail:last}));
 }
 function stop(reason){
  clearQueue();const id=activeEpoch??epoch();
  const host=window.__swarmRebuild?.app?.view.host;
  if(host){host.inert=true;host.style.setProperty('pointer-events','none','important');}
  try{window.SwarmWeb?.stop(reason);}finally{activeEpoch=null;boot()?.cancel(reason,id);}
 }
 function begin(mode,id){
  if(document.hidden||reduce.matches){boot()?.cancel(document.hidden?'hidden':'reduced',id);return;}
  if(!valid(id))return;
  const state=window.SwarmWeb?.state();if(state&&!['idle','live','error'].includes(state.phase))return;
  if(!window.SwarmWeb){publish({phase:'error',reason:'renderer-unavailable',interactive:true},id);return;}
  activeEpoch=id;
  starts++;if(mode==='auto')autoStarts++;
  try{
   window.SwarmWeb.start({speed:3,autoLive:true,buildExtraMs:1000,fadeMs:350,fullPage:true,autoTour:true,finishAtBottom:true,persistPointers:true,token:'blog-'+id+'-'+starts,
    onState:s=>{if(activeEpoch===id)publish(s,id);},
    onCovered:()=>{if(activeEpoch===id&&valid(id))boot()?.covered(id);}
   });
  }catch(error){activeEpoch=null;publish({phase:'error',reason:'renderer-error',error:String(error.message||error),interactive:true},id);}
 }
 function queue(mode,root,id=epoch()){
  clearQueue();if(!root||!valid(id))return;
  const ticket={root,epoch:id,observer:null,raf:0};queued=ticket;
  const ready=()=>{
   if(queued!==ticket)return;
   if(!valid(id)){clearQueue(ticket);return;}
   if(root!==document.querySelector('#body-wrap')||transitioning())return;
   const phase=window.SwarmWeb?.state().phase;if(phase&&!['idle','live','error'].includes(phase))return;
   cancelAnimationFrame(ticket.raf);ticket.raf=requestAnimationFrame(()=>{
    ticket.raf=0;if(queued!==ticket)return;
    if(!valid(id)){clearQueue(ticket);return;}
    if(root!==document.querySelector('#body-wrap')||transitioning())return;
    clearQueue(ticket);begin(mode,id);
   });
  };
  ticket.ready=ready;window.addEventListener('swarmweb:state',ready);ticket.observer=new MutationObserver(ready);ticket.observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});ready();
 }
 function replay(){
  stop('replay');const id=boot()?.arm('manual')??0,root=document.querySelector('#body-wrap');
  autoRoot=root;autoEpoch=id;queue('manual',root,id);
 }
 function skip(){
  const id=epoch();clearQueue();boot()?.cancel('skip',id);
  if(window.__swarmRebuild?.app)window.SwarmWeb?.skip();
  else publish({phase:'live',reason:'skip',skipped:true,complete:false,tailActive:false,interactive:true},id);
 }
 function init(){
  document.querySelectorAll('[data-lm-swarm]').forEach(button=>{if(button.dataset.swarmReady)return;button.dataset.swarmReady='true';button.parentElement.hidden=false;button.addEventListener('click',replay);});
  const root=document.querySelector('#body-wrap'),id=epoch();if(!root||(autoRoot===root&&autoEpoch===id))return;
  autoRoot=root;autoEpoch=id;
  if(reduce.matches||document.hidden){boot()?.cancel(document.hidden?'hidden':'reduced',id);return;}
  if(valid(id))queue('auto',root,id);
 }
 document.addEventListener('luomo:swarm-boot',event=>{if(event.detail.cancelled&&queued?.epoch===event.detail.epoch)clearQueue();});
 document.addEventListener('pjax:send',()=>{stop('navigation');boot()?.arm('navigation');autoRoot=null;autoEpoch=-1;});
 document.addEventListener('pjax:complete',init);document.addEventListener('pjax:error',()=>stop('error'));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('hidden')});window.addEventListener('pagehide',()=>stop('navigation'));
 window.addEventListener('pageshow',event=>{if(event.persisted){stop('bfcache');document.querySelectorAll('swarm-rebuild').forEach(host=>host.remove());}});
 reduce.addEventListener('change',()=>{if(reduce.matches)stop('reduced')});
 window.LuomoSwarm={skip,close:reason=>stop(typeof reason==='string'?reason:'api'),replay,state:()=>({...last,epoch:epoch(),boot:boot()?.state()??null})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
