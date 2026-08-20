(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SPECIAL_PAGES={
 'İptal ve İade':()=>{const btn=$('[data-module="İptal ve İade"]');if(btn){btn.dispatchEvent(new CustomEvent('pb:returns-open',{bubbles:true}))}},
 'Kargo Yönetimi':()=>{},
};
function openGroup(toggle){const group=toggle.closest('.nav-group');if(!group)return;const was=group.classList.contains('open');$$('.nav-group.open').forEach(g=>{if(g!==group)g.classList.remove('open')});group.classList.toggle('open',!was);toggle.setAttribute('aria-expanded',String(!was));}
function pageClick(btn){const id=btn.dataset.page;if(!id)return false;const page=document.getElementById(id);if(!page)return false;$$('.page').forEach(p=>p.classList.toggle('active',p===page));$$('.nav.active').forEach(n=>n.classList.remove('active'));btn.classList.add('active');const crumb=$('.breadcrumb');if(crumb)crumb.textContent=btn.textContent.trim();return true}
function moduleFallback(btn){const name=btn.dataset.module;if(!name)return false;const page=$('#module-page');if(!page)return false;setTimeout(()=>{
 if(!page.classList.contains('active')){$$('.page').forEach(p=>p.classList.toggle('active',p===page))}
 const title=$('#module-title');if(title&&!title.textContent.trim())title.textContent=name;
},60);return true}
function bind(){
 $$('.group-toggle').forEach(t=>{if(t.dataset.pbMenuBound)return;t.dataset.pbMenuBound='1';t.setAttribute('aria-expanded',String(t.closest('.nav-group')?.classList.contains('open')));t.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openGroup(t)})});
 $$('[data-page]').forEach(b=>{if(b.dataset.pbPageHealth)return;b.dataset.pbPageHealth='1';b.addEventListener('click',()=>setTimeout(()=>pageClick(b),0))});
 $$('[data-module]').forEach(b=>{if(b.dataset.pbModuleHealth)return;b.dataset.pbModuleHealth='1';b.addEventListener('click',()=>moduleFallback(b))});
}
function verify(){
 const issues=[];$$('.side-nav [data-page]').forEach(b=>{if(!document.getElementById(b.dataset.page))issues.push('Sayfa bulunamadı: '+b.dataset.page)});
 $$('.side-nav [data-module]').forEach(b=>{if(!b.dataset.module)issues.push('Modül adı boş')});
 window.PB_ADMIN_MENU_HEALTH={checkedAt:new Date().toISOString(),items:$$('.side-nav [data-page],.side-nav [data-module]').length,issues};
}
function init(){bind();verify()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
new MutationObserver(()=>{bind();verify()}).observe(document.body,{childList:true,subtree:true});
})();