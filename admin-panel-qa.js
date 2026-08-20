(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

function isMobile(){return window.matchMedia('(max-width:760px)').matches}
function closeSidebar(){const s=$('.sidebar'),b=$('.backdrop');if(!s)return;s.classList.remove('open','active','show');b?.classList.remove('open','active','show');document.body.classList.remove('menu-open')}
function openSidebar(){const s=$('.sidebar'),b=$('.backdrop');if(!s)return;s.classList.add('open');b?.classList.add('open');document.body.classList.add('menu-open')}
function bindMobileMenu(){
 const menu=$('#menu'),backdrop=$('.backdrop');
 if(menu&&!menu.dataset.pbQa){menu.dataset.pbQa='1';menu.addEventListener('click',e=>{if(!isMobile())return;e.preventDefault();const s=$('.sidebar');s?.classList.contains('open')?closeSidebar():openSidebar()})}
 if(backdrop&&!backdrop.dataset.pbQa){backdrop.dataset.pbQa='1';backdrop.addEventListener('click',()=>isMobile()&&closeSidebar())}
 $$('.side-nav [data-page],.side-nav [data-module],.side-nav a.nav').forEach(el=>{if(el.dataset.pbQaNav)return;el.dataset.pbQaNav='1';el.addEventListener('click',()=>{if(isMobile()&&!el.classList.contains('group-toggle'))setTimeout(closeSidebar,40)})})
}
function normalizeScrollableTables(){
 $$('table').forEach(t=>{if(t.closest('.scroll,.table-wrap'))return;const p=t.parentElement;if(!p||p.dataset.pbTableWrap)return;const w=document.createElement('div');w.className='scroll pb-auto-scroll';w.dataset.pbTableWrap='1';p.insertBefore(w,t);w.appendChild(t)})
}
function improveDialogs(){
 $$('[role="dialog"],.modal,.return-modal,.pb-member-editor-modal,.pb-security-modal,#pb-order-detail-v2').forEach(m=>{if(m.dataset.pbQaDialog)return;m.dataset.pbQaDialog='1';m.setAttribute('aria-modal','true');if(!m.getAttribute('role'))m.setAttribute('role','dialog')})
}
function closeTopLayer(){
 const notify=$('#pb-notify-panel.open');if(notify){notify.classList.remove('open');return true}
 const candidates=['#pb-order-detail-v2','.pb-member-editor-modal','.pb-security-modal','.return-modal','#product-modal','#record-modal'];
 for(const sel of candidates){const el=$(sel);if(!el)continue;const visible=getComputedStyle(el).display!=='none'&&(el.classList.contains('open')||el.style.display==='flex'||el.style.display==='block'||sel.includes('modal'));if(!visible)continue;const close=el.querySelector('[data-close-order-v2],.modal-close,[data-close],button[aria-label*="Kapat"],button[aria-label="Kapat"]');if(close){close.click();return true}if(sel==='#pb-order-detail-v2'){el.style.display='none';return true}if(el.classList.contains('open')){el.classList.remove('open');return true}}
 return false
}
function bindKeyboard(){if(document.documentElement.dataset.pbQaKeyboard)return;document.documentElement.dataset.pbQaKeyboard='1';document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(closeTopLayer())e.preventDefault();else if(isMobile())closeSidebar()}})}
function polishActions(){
 $$('.row-actions,td:last-child').forEach(x=>{if(x.querySelector('button'))x.style.whiteSpace='nowrap'});
 $$('button').forEach(b=>{if(!b.title&&b.textContent.trim().length>18)b.title=b.textContent.trim()})
}
function init(){bindMobileMenu();normalizeScrollableTables();improveDialogs();bindKeyboard();polishActions()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
new MutationObserver(()=>{bindMobileMenu();normalizeScrollableTables();improveDialogs();polishActions()}).observe(document.body,{subtree:true,childList:true});
window.addEventListener('resize',()=>{if(!isMobile())closeSidebar()});
})();