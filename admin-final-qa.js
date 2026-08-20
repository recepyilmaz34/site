(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function style(){if($('#pb-final-qa-style'))return;const s=document.createElement('style');s.id='pb-final-qa-style';s.textContent=`
/* Son kalite kontrol: hizalama, dokunma alanı, modal ve mobil güvenliği */
:root{--pb-control-h:40px}
button,input,select,textarea{font-family:inherit}
button{max-width:100%}
button:not(.more):not(.menu):not(.collapse-side){min-height:var(--pb-control-h)}
input:not([type=checkbox]):not([type=radio]),select{min-height:var(--pb-control-h)}
.page-title,.card-head,.panel-head,.editor-section-head,.product-editor-head{min-width:0}
.page-title>div,.card-head>div,.panel-head>div,.editor-section-head>div,.product-editor-head>div{min-width:0}
.page-title h1,.card-head h2,.panel-head h2,.editor-section-head h3{margin-top:0}
.scroll,.table-wrap{overscroll-behavior-inline:contain;scrollbar-gutter:stable}
.scroll table,.table-wrap table{width:100%}
td,th{box-sizing:border-box}
.modal,.return-modal,.pb-member-editor-modal,.pb-security-modal,#pb-order-detail-v2{overscroll-behavior:contain}
.modal-box,.return-modal-box,.pb-member-editor-card,.pb-security-card{box-sizing:border-box}
input[type=checkbox],input[type=radio]{accent-color:#111827}
@media (pointer:coarse){button,.nav,.submenu button,a.nav{min-height:44px}.more{min-width:40px;min-height:40px}}
@media(max-width:760px){
 :root{--pb-control-h:44px}
 input:not([type=checkbox]):not([type=radio]),select,textarea{font-size:16px!important}
 .page-title,.card-head,.panel-head{width:100%}
 .page-title>*,.card-head>*,.panel-head>*{max-width:100%}
 .scroll,.table-wrap{width:100%;max-width:100vw}
 .modal-box,.return-modal-box,.pb-member-editor-card,.pb-security-card{max-width:calc(100vw - 16px)!important}
 .modal-box form,.product-editor form{min-width:0}
 .row-actions{justify-content:flex-start;flex-wrap:wrap}
 .product-savebar{gap:8px!important}
 .product-savebar button{min-width:0!important}
}
@media(max-width:430px){
 .page-title h1{line-height:1.15}
 .pb-notification-center{flex-shrink:0}
 .actions{flex-shrink:0}
}
`;
document.head.appendChild(s)}
function normalize(){
 $$('button').forEach(b=>{const t=(b.textContent||'').trim();if(!b.getAttribute('type')&&!b.closest('form'))b.type='button';if(!b.getAttribute('title')&&t.length>24)b.title=t;if(!b.getAttribute('aria-label')&&t)b.setAttribute('aria-label',t)});
 $$('input,select,textarea').forEach(el=>{if(!el.getAttribute('aria-label')){const lab=el.closest('label');const txt=lab?.childNodes?.[0]?.textContent?.trim();if(txt)el.setAttribute('aria-label',txt)}});
 $$('.modal-box,.return-modal-box,.pb-member-editor-card,.pb-security-card').forEach(m=>m.setAttribute('role','dialog'));
 $$('table').forEach(t=>{if(t.closest('.scroll,.table-wrap'))return;const p=t.parentElement;if(!p)return;const w=document.createElement('div');w.className='table-wrap';p.insertBefore(w,t);w.appendChild(t)});
}
function mobileSidebar(){const menu=$('#menu'),side=$('#sidebar'),back=$('#backdrop');if(!menu||!side)return;if(menu.dataset.pbQaBound)return;menu.dataset.pbQaBound='1';menu.addEventListener('click',()=>side.classList.toggle('open'));back?.addEventListener('click',()=>side.classList.remove('open'));$$('.side-nav button,.side-nav a').forEach(x=>x.addEventListener('click',()=>{if(innerWidth<=760&&!x.classList.contains('group-toggle'))side.classList.remove('open')}));}
function init(){style();normalize();mobileSidebar()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
new MutationObserver(()=>normalize()).observe(document.body,{subtree:true,childList:true});
})();