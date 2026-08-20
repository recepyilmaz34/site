/* Parçanı Bul - müşteri sepeti canlı takip */
(()=>{'use strict';
const CART='parcanibul-cart',ACTIVE='parcanibul-active-carts',SESSION='parcanibul-cart-session';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return []}};
const money=v=>Number(String(v??0).replace(/[^0-9,.-]/g,'').replace(',','.'))||0;
let sid=sessionStorage.getItem(SESSION);if(!sid){sid='AC-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);sessionStorage.setItem(SESSION,sid)}
function member(){try{return JSON.parse(localStorage.getItem('parcanibul-member')||'null')}catch{return null}}
function address(){try{return JSON.parse(localStorage.getItem('parcanibul-address')||'null')}catch{return null}}
function sync(){const cart=read(CART),list=read(ACTIVE),m=member(),a=address(),now=Date.now();const items=Array.isArray(cart)?cart:[];const total=items.reduce((s,x)=>s+money(x.price)*Number(x.quantity||1),0);const name=m?.memberName||a?.name||a?.fullName||'';const email=m?.memberEmail||a?.email||'';const existing=list.find(x=>x.id===sid);const rec={id:sid,visitor:name?`Üye · ${name}`:'Misafir ziyaretçi',name,email,phone:a?.phone||'',itemCount:items.reduce((s,x)=>s+Number(x.quantity||1),0),productCount:items.length,total,lastActivity:now,updatedAt:new Date(now).toISOString(),page:location.pathname.split('/').pop()||'index.html',items:items.map(x=>({product:x.product||x.name||'Ürün',code:x.code||'',quantity:Number(x.quantity||1),price:x.price||0}))};const next=list.filter(x=>x.id!==sid&&now-Number(x.lastActivity||0)<1000*60*60*24);if(items.length)next.unshift(existing?{...existing,...rec}:rec);localStorage.setItem(ACTIVE,JSON.stringify(next));window.dispatchEvent(new CustomEvent('parcanibul-active-carts-updated'))}
['click','change','input'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(sync,100),{passive:true}));window.addEventListener('storage',e=>{if(e.key===CART)sync()});sync();setInterval(sync,10000);
})();