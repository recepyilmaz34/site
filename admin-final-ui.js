(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};

function injectStyles(){
 if($('#pb-final-ui-style'))return;
 const s=document.createElement('style');s.id='pb-final-ui-style';s.textContent=`
/* Parçanı Bul - son panel görsel standardı */
button,.button,a.button,input[type="button"],input[type="submit"]{box-sizing:border-box;font-family:inherit}
button,.primary,.outline,.text,.filter-button,.danger-button{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;vertical-align:middle;line-height:1.15!important;text-align:center!important;white-space:nowrap}
button:not(.more):not(.collapse-side):not(.menu){min-height:38px;padding-top:9px!important;padding-bottom:9px!important}
.more{display:inline-grid!important;place-items:center!important;line-height:1!important}
.side-nav button,.side-nav a.nav{justify-content:flex-start!important}
.group-toggle{justify-content:flex-start!important}.group-toggle>b{margin-left:auto}
.submenu button{width:100%;justify-content:flex-start!important;min-height:36px}
.actions{display:flex;align-items:center;gap:8px}.actions>button{min-width:38px;padding-left:10px!important;padding-right:10px!important}
.pb-notification-center{display:flex;align-items:center;gap:8px;margin-left:auto;position:relative}
.pb-notify{position:relative;border:1px solid #e4e7ec;background:#fff;color:#344054;border-radius:11px;padding:8px 10px!important;min-height:40px!important;font-weight:700;font-size:12px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
.pb-notify .pb-icon{font-size:15px}.pb-notify .pb-badge{min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:#111827;color:#fff;display:inline-grid;place-items:center;font-size:10px}
.pb-notify[data-count="0"] .pb-badge{display:none}.pb-notify.api-critical{border-color:#fda29b;background:#fff6f5;color:#b42318}.pb-notify.api-critical .pb-badge{background:#d92d20}
.pb-notify-panel{position:absolute;right:0;top:48px;width:min(360px,82vw);background:#fff;border:1px solid #e4e7ec;border-radius:14px;box-shadow:0 18px 45px rgba(16,24,40,.16);padding:10px;z-index:9000;display:none}.pb-notify-panel.open{display:block}
.pb-notify-panel h4{margin:4px 6px 8px;font-size:13px}.pb-notify-item{display:block;width:100%;text-align:left;padding:10px 11px;border:0;background:#fff;border-radius:9px;color:#344054;font-size:12px;white-space:normal}.pb-notify-item:hover{background:#f8fafc}.pb-notify-item small{display:block;color:#667085;margin-top:3px}
/* Ortak taşma ve form güvenliği */
main,.content,.page,.card,.panel,.module-card,.editor-card{min-width:0}
.scroll,.table-wrap{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
table{max-width:100%}
input,select,textarea{box-sizing:border-box;max-width:100%}
img,svg{max-width:100%}
.modal-box,.product-editor,#record-modal .modal-box{max-width:calc(100vw - 32px)}
/* Genel kalite standardı */
input:not([type="checkbox"]):not([type="radio"]),select,textarea{font:inherit;color:#344054;background:#fff;border:1px solid #d0d5dd;border-radius:9px;transition:border-color .15s ease,box-shadow .15s ease,background .15s ease}
input:not([type="checkbox"]):not([type="radio"]),select{min-height:40px;padding:8px 11px}
textarea{padding:10px 11px;line-height:1.45;resize:vertical}
input::placeholder,textarea::placeholder{color:#98a2b3}
input:focus,select:focus,textarea:focus,button:focus-visible,a:focus-visible{outline:none!important;border-color:#667085!important;box-shadow:0 0 0 3px rgba(102,112,133,.14)!important}
button:disabled,input:disabled,select:disabled,textarea:disabled{opacity:.55;cursor:not-allowed!important}
label{min-width:0}label>input,label>select,label>textarea{width:100%}
.card,.panel,.editor-card,.module-card{overflow:hidden}
.card-head,.panel-head,.editor-section-head{min-width:0}.card-head>div,.panel-head>div,.editor-section-head>div{min-width:0}
h1,h2,h3,p{overflow-wrap:anywhere}
table th,table td{vertical-align:middle}table th{white-space:nowrap}table td{line-height:1.35}
.status,.badge,[class*="status-"]{white-space:nowrap}
.row-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;white-space:nowrap}
.modal-box,.product-editor{overscroll-behavior:contain}
.modal-box header,.product-editor-head{flex-shrink:0}
.primary,.outline,.danger-button{font-weight:700}
.danger-button{justify-content:center!important}

@media(max-width:1050px){
 .pb-notify span.pb-label{display:none}.pb-notify{min-width:40px;padding-left:9px!important;padding-right:9px!important}.search{max-width:280px}
 .stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 .dashboard-grid{grid-template-columns:1fr!important}
 .product-editor-grid{grid-template-columns:1fr!important}
 .product-side-column{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
}
@media(max-width:760px){
 html,body{overflow-x:hidden!important}
 .sidebar{position:fixed!important;left:0;top:0;bottom:0;z-index:10020!important;transform:translateX(-105%);transition:transform .22s ease;box-shadow:18px 0 45px rgba(16,24,40,.18)}
 .sidebar.open,.sidebar.active,.sidebar.show{transform:translateX(0)!important}
 .backdrop{z-index:10010!important}
 main{margin-left:0!important;width:100%!important;min-width:0!important}
 main>header{position:sticky;top:0;z-index:8000;min-height:62px;padding:8px 10px!important;gap:6px!important;background:#fff}
 .menu{display:inline-flex!important;flex:0 0 40px;width:40px;height:40px;align-items:center;justify-content:center}
 .breadcrumb{display:none!important}
 .search{order:2;min-width:0!important;max-width:none!important;flex:1 1 100%!important;height:38px}
 .search kbd{display:none!important}
 .actions{margin-left:0!important;gap:3px!important}.actions>button{min-width:36px!important;width:36px!important;height:36px!important;padding:0!important}.actions>span{display:none}
 .pb-notification-center{margin-left:auto!important;gap:3px!important}.pb-notify{min-width:36px!important;width:36px;padding:0!important;height:36px!important;min-height:36px!important;border-radius:9px}.pb-notify .pb-icon{font-size:14px}.pb-notify .pb-badge{position:absolute;right:-4px;top:-5px;min-width:16px;height:16px;font-size:9px;padding:0 4px}
 .pb-notify-panel{position:fixed!important;left:10px!important;right:10px!important;top:66px!important;width:auto!important;max-height:65vh;overflow:auto}
 .content{padding:14px 10px 24px!important}
 .page-title,.welcome,.card-head,.panel-head,.product-editor-head{align-items:flex-start!important;flex-direction:column!important;gap:12px!important}
 .page-title>button,.page-title>.primary,.welcome>button,.panel-head>button{width:100%!important}
 .stats{grid-template-columns:1fr!important;gap:10px!important}
 .stats article{padding:15px!important}
 .dashboard-grid{display:block!important}.dashboard-grid>article{margin-bottom:12px}
 .totals{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 .toolbar,.order-tools,.product-tools,.filter-actions,.product-top-actions,.product-savebar,.return-actions{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
 .toolbar>*,.order-tools>*,.product-tools>*{flex:1 1 100%!important;min-width:0!important}
 .product-top-actions>button{flex:1 1 calc(50% - 8px)!important;min-width:0!important;white-space:normal!important}
 .filter-grid,.editor-fields,.editor-fields.four,.form-grid{grid-template-columns:1fr!important}
 .product-side-column{grid-template-columns:1fr!important}
 .product-editor{width:calc(100vw - 12px)!important;max-width:none!important;max-height:96vh!important;border-radius:16px!important}
 .product-editor-grid{display:block!important}.product-main-column,.product-side-column{width:100%!important}
 .product-savebar{position:sticky!important;bottom:0;background:#fff;padding:10px!important;z-index:3}.product-savebar button{flex:1 1 100%!important}
 .modal-box{width:calc(100vw - 20px)!important;max-height:92vh!important;overflow:auto!important;margin:10px!important}
 #pb-order-detail-v2{padding:10px!important;align-items:flex-start!important}
 #pb-order-detail-v2>section{border-radius:14px!important}
 #pb-order-detail-v2>section>div{grid-template-columns:1fr!important;padding:12px!important}
 #pb-order-detail-v2 header{padding:14px!important}
 .return-modal{padding:8px!important}.return-modal-box{width:100%!important;padding:16px!important;border-radius:14px!important}.return-product{grid-template-columns:auto 1fr!important}.return-product>label{grid-column:2}
 .pb-member-editor-modal,.pb-security-modal{padding:8px!important}
 table{min-width:680px}
 .scroll,.table-wrap{border-radius:10px}
 .category-grid{grid-template-columns:1fr!important}
 button,.primary,.outline,.filter-button,.danger-button{font-size:13px}
}
@media(max-width:430px){
 main>header{flex-wrap:wrap!important}
 .menu{order:0}.pb-notification-center{order:0}.actions{order:0}.search{order:2;flex-basis:100%!important}
 .content{padding-left:8px!important;padding-right:8px!important}
 .totals{grid-template-columns:1fr!important}
 .product-top-actions>button{flex-basis:100%!important}
 .pb-notify-panel{left:6px!important;right:6px!important;top:106px!important}
 h1{font-size:clamp(22px,7vw,30px)!important}h2{font-size:clamp(18px,5.5vw,24px)!important}
}
`;
 document.head.appendChild(s);
}

function regroupMenu(){
 const nav=$('.side-nav');if(!nav||nav.dataset.pbGrouped)return;
 const contentGroup=$$('.nav-group').find(g=>g.querySelector('.group-toggle')?.textContent.includes('İçerikler'));
 const campaignGroup=$$('.nav-group').find(g=>g.querySelector('.group-toggle')?.textContent.includes('Kampanyalar'));
 if(!contentGroup)return;
 const toggle=contentGroup.querySelector('.group-toggle');
 toggle.innerHTML='<i>▤</i>İçerik & Pazarlama <b>⌄</b>';
 const sub=contentGroup.querySelector('.submenu');
 const keepNames=new Set(['Bloglar','Formlar']);
 [...sub.querySelectorAll('button')].forEach(b=>{if(!keepNames.has(b.dataset.module))b.remove()});
 if(campaignGroup){const gift=campaignGroup.querySelector('[data-module="Hediye Çekleri"]');if(gift)sub.appendChild(gift);campaignGroup.remove()}
 const blog=sub.querySelector('[data-module="Bloglar"]');if(blog)blog.textContent='Blog';
 nav.dataset.pbGrouped='1';
}

function notificationData(){
 const orders=read('parcanibul-orders',[]),returns=read('parcanibul-returns',[]),apiLogs=read('parcanibul-api-logs',[]),apiErrors=read('parcanibul-api-errors',[]);
 const orderItems=orders.filter(o=>['Ödeme Bekliyor','Hazırlanıyor','Yeni Sipariş'].includes(o.status)||o.paymentStatus==='Bekleniyor').slice(0,5);
 const returnItems=returns.filter(r=>['Onay Bekliyor','İnceleniyor','İade Talebi'].includes(r.status)).slice(0,5);
 const apiItems=[...apiErrors,...apiLogs.filter(x=>/hata|başarısız/i.test(String(x.status||x.type||x.message||'')))].slice(0,5);
 return {orders:orderItems,returns:returnItems,api:apiItems};
}

function buildNotifications(){
 const header=$('main>header');if(!header||$('#pb-notification-center'))return;const actions=header.querySelector('.actions');if(!actions)return;
 const wrap=document.createElement('div');wrap.className='pb-notification-center';wrap.id='pb-notification-center';
 wrap.innerHTML=`<button class="pb-notify" data-pb-notify="orders"><span class="pb-icon">🛒</span><span class="pb-label">Sipariş</span><span class="pb-badge">0</span></button><button class="pb-notify" data-pb-notify="api"><span class="pb-icon">🔌</span><span class="pb-label">API</span><span class="pb-badge">0</span></button><button class="pb-notify" data-pb-notify="returns"><span class="pb-icon">↩</span><span class="pb-label">İade</span><span class="pb-badge">0</span></button><div class="pb-notify-panel" id="pb-notify-panel"></div>`;
 actions.parentNode.insertBefore(wrap,actions);wrap.addEventListener('click',e=>{const b=e.target.closest('[data-pb-notify]');if(b)toggleNotify(b.dataset.pbNotify,b)});document.addEventListener('click',e=>{if(!e.target.closest('#pb-notification-center'))$('#pb-notify-panel')?.classList.remove('open')});refreshNotifications();
}
function openOrders(){document.querySelector('[data-page="orders"]')?.click()}function openReturns(){document.querySelector('[data-module="İptal ve İade"]')?.click()}function openApi(){document.querySelector('[data-module="API"]')?.click()}
function toggleNotify(type){const panel=$('#pb-notify-panel'),d=notificationData(),list=d[type]||[],title=type==='orders'?'Sipariş Bildirimleri':type==='api'?'API Bildirimleri':'İade Bildirimleri',opener=type==='orders'?'orders':type==='api'?'api':'returns';panel.innerHTML=`<h4>${title}</h4>${list.length?list.map(x=>`<button class="pb-notify-item" data-open-area="${opener}"><b>${type==='orders'?(x.ref||x.number||x.id||'Sipariş'):type==='returns'?(x.id||'İade talebi'):(x.title||x.message||'API bildirimi')}</b><small>${type==='orders'?(x.status||x.paymentStatus||'İşlem bekliyor'):type==='returns'?(x.reason||x.status||'İşlem bekliyor'):(x.status||x.createdAt||'Kontrol gerekli')}</small></button>`).join(''):`<div style="padding:12px;color:#667085;font-size:12px">Yeni bildirim yok.</div>`}`;panel.classList.toggle('open');panel.querySelectorAll('[data-open-area]').forEach(x=>x.onclick=()=>{panel.classList.remove('open');x.dataset.openArea==='orders'?openOrders():x.dataset.openArea==='api'?openApi():openReturns()})}
function refreshNotifications(){const d=notificationData();[['orders',d.orders],['api',d.api],['returns',d.returns]].forEach(([k,l])=>{const b=$(`[data-pb-notify="${k}"]`);if(!b)return;b.dataset.count=l.length;b.querySelector('.pb-badge').textContent=l.length;b.classList.toggle('api-critical',k==='api'&&l.length>0)})}
function normalizeButtons(){$$('button').forEach(b=>{if(b.dataset.pbButtonNormalized)return;b.dataset.pbButtonNormalized='1';b.setAttribute('aria-label',b.getAttribute('aria-label')||b.textContent.trim()||'İşlem')})}
function init(){injectStyles();regroupMenu();buildNotifications();normalizeButtons()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
new MutationObserver(()=>{normalizeButtons();refreshNotifications()}).observe(document.body,{subtree:true,childList:true});window.addEventListener('storage',refreshNotifications);
})();