(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}},write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const ADDR_KEY='parcanibul-member-addresses';
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const notify=m=>typeof window.toast==='function'?window.toast(m):alert(m);
function goPage(name){document.querySelector(`[data-page="${name}"]`)?.click()}
function goModule(name){document.querySelector(`[data-module="${name}"]`)?.click()}
function openOrderByRef(ref){
 goPage('orders');
 setTimeout(()=>{
   const rows=$$('#orders-body tr');const row=rows.find(r=>r.textContent.includes(ref));
   if(row){row.querySelector('.order-id')?.click()||row.click();row.scrollIntoView({block:'center',behavior:'smooth'});return}
   const s=$('#order-search');if(s){s.value=ref;s.dispatchEvent(new Event('input',{bubbles:true}))}
 },120);
}
function openCustomerByEmail(email){
 goPage('customers');
 setTimeout(()=>{
   const s=$('#pbmc-search')||$('#customer-search');if(s){s.value=email;s.dispatchEvent(new Event('input',{bubbles:true}))}
   setTimeout(()=>{const b=$('[data-pbmc-open]');if(b)b.click()},80);
 },120);
}
function addressEditor(email,name){
 let modal=$('#pb-address-editor');if(!modal){modal=document.createElement('div');modal.id='pb-address-editor';modal.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.58);z-index:100100;display:none;align-items:flex-start;justify-content:center;padding:24px;overflow:auto';document.body.appendChild(modal)}
 const all=read(ADDR_KEY,{}),list=Array.isArray(all[email])?all[email]:[];
 modal.innerHTML=`<section style="width:min(760px,96vw);background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 28px 80px rgba(0,0,0,.28)"><header style="display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid #e4e7ec"><div><small>MÜŞTERİ ADRESLERİ</small><h2 style="margin:4px 0 0">${esc(name||email)}</h2></div><button data-close-address style="width:38px;height:38px;border:0;border-radius:10px">×</button></header><div id="pb-address-list" style="padding:18px;display:grid;gap:12px">${list.map((a,i)=>row(a,i)).join('')||row({},0)}</div><footer style="display:flex;justify-content:space-between;gap:8px;padding:14px 18px;border-top:1px solid #e4e7ec"><button data-add-address class="outline">＋ Adres Ekle</button><div style="display:flex;gap:8px"><button data-close-address class="outline">Vazgeç</button><button data-save-address class="primary">Adresleri Kaydet</button></div></footer></section>`;
 modal.style.display='flex';
 modal.onclick=e=>{if(e.target===modal||e.target.closest('[data-close-address]'))modal.style.display='none'};
 $('[data-add-address]',modal).onclick=()=>$('#pb-address-list',modal).insertAdjacentHTML('beforeend',row({},Date.now()));
 $('[data-save-address]',modal).onclick=()=>{const vals=$$('[data-address-row]',modal).map(r=>({title:$('[name="title"]',r).value.trim(),address:$('[name="address"]',r).value.trim(),district:$('[name="district"]',r).value.trim(),city:$('[name="city"]',r).value.trim(),postalCode:$('[name="postalCode"]',r).value.trim(),type:$('[name="type"]',r).value})).filter(a=>a.title||a.address||a.city);all[email]=vals;write(ADDR_KEY,all);modal.style.display='none';notify('Müşteri adresleri güncellendi.')};
}
function row(a,i){return `<div data-address-row="${i}" style="border:1px solid #e4e7ec;border-radius:12px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px"><label style="grid-column:1/-1">Adres Başlığı<input name="title" value="${esc(a.title||'')}"></label><label>Tür<select name="type"><option${a.type==='Teslimat'?' selected':''}>Teslimat</option><option${a.type==='Fatura'?' selected':''}>Fatura</option><option${a.type==='Teslimat & Fatura'?' selected':''}>Teslimat & Fatura</option></select></label><label>Şehir<input name="city" value="${esc(a.city||'')}"></label><label>İlçe<input name="district" value="${esc(a.district||'')}"></label><label>Posta Kodu<input name="postalCode" value="${esc(a.postalCode||'')}"></label><label style="grid-column:1/-1">Adres<textarea name="address" rows="3">${esc(a.address||'')}</textarea></label></div>`}
function enhanceMemberModal(){
 const modal=$('#pbmc-modal.open');if(!modal)return;
 const form=$('#pbmc-form',modal);if(!form||form.dataset.pbCross)return;form.dataset.pbCross='1';
 const email=form.querySelector('[name="email"]')?.value||'';const name=form.querySelector('[name="name"]')?.value||'';
 const addrSection=[...$$('.pbmc-section',modal)].find(x=>x.querySelector('h3')?.textContent.includes('Kayıtlı Adresler'));
 if(addrSection&&!addrSection.querySelector('[data-edit-addresses]')){const b=document.createElement('button');b.type='button';b.className='outline';b.dataset.editAddresses='1';b.textContent='Adresleri Düzenle';b.style.marginTop='10px';b.onclick=()=>addressEditor(email,name);addrSection.appendChild(b)}
 const orderSection=[...$$('.pbmc-section',modal)].find(x=>x.querySelector('h3')?.textContent.includes('Son Siparişler'));
 if(orderSection){[...orderSection.children].forEach(div=>{if(div.tagName!=='DIV'||div.dataset.pbOrderLink)return;const ref=div.querySelector('b')?.textContent.trim();if(!ref)return;div.dataset.pbOrderLink='1';div.style.cursor='pointer';div.title='Sipariş detayını aç';div.onclick=()=>{$('#pbmc-modal')?.classList.remove('open');openOrderByRef(ref)}})}
}
function enhanceOrderModal(){
 const modal=$('#pb-order-detail-v2');if(!modal||getComputedStyle(modal).display==='none'||modal.dataset.pbCross)return;modal.dataset.pbCross='1';
 const customer=[...$$('section',modal)].find(s=>s.querySelector('h3')?.textContent.trim()==='Müşteri');if(!customer)return;
 const email=[...customer.querySelectorAll('p')].map(x=>x.textContent.trim()).find(x=>x.includes('@'));if(!email)return;
 const b=document.createElement('button');b.className='outline';b.textContent='Müşteri Kartını Aç';b.style.width='100%';b.style.marginTop='10px';b.onclick=()=>{modal.style.display='none';openCustomerByEmail(email)};customer.appendChild(b)
}
function enhanceReturnDetail(){
 const title=$('#module-title');if(!title||title.textContent!=='İptal ve İade')return;const card=$('#module-page .module-card');if(!card||card.dataset.pbReturnCross)return;
 const h2=card.querySelector('h2');if(!h2||!h2.textContent.includes('İade Talebi'))return;card.dataset.pbReturnCross='1';
 const info=[...card.querySelectorAll('article')].find(a=>a.querySelector('h3')?.textContent==='Sipariş Bilgileri');if(info){const ref=[...info.querySelectorAll('p')].find(p=>p.textContent.includes('Referans:'))?.textContent.replace('Referans:','').trim();if(ref){const b=document.createElement('button');b.className='outline';b.textContent='Sipariş Detayını Aç';b.style.marginTop='8px';b.onclick=()=>openOrderByRef(ref);info.appendChild(b)}}
 const cust=[...card.querySelectorAll('article')].find(a=>a.querySelector('h3')?.textContent==='Müşteri Bilgileri');if(cust){const email=[...cust.querySelectorAll('p')].map(p=>p.textContent.trim()).find(x=>x.includes('@'));if(email){const b=document.createElement('button');b.className='outline';b.textContent='Müşteri Kartını Aç';b.style.marginTop='8px';b.onclick=()=>openCustomerByEmail(email);cust.appendChild(b)}}
}
function init(){enhanceMemberModal();enhanceOrderModal();enhanceReturnDetail()}
new MutationObserver(init).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']});setTimeout(init,300);
})();