
(()=>{
'use strict';
const MEMBER_KEY='parcanibul-members',SESSION_KEY='parcanibul-member';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function toast(t){const x=q('#toast');if(!x)return;x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2000)}
function close(){q('#customer-security-modal')?.remove()}
function modal(){
 close();
 document.body.insertAdjacentHTML('beforeend',`<div class="customer-security-modal" id="customer-security-modal"><div class="customer-security-box">
  <div class="customer-security-head"><div><small>HESAP GÜVENLİĞİ</small><h2>Şifremi Unuttum</h2><p>E-posta adresinizi ve yeni şifrenizi girin.</p></div><button type="button" data-cs-close>×</button></div>
  <label>E-posta<input type="email" data-cs-email placeholder="ornek@site.com"></label>
  <label>Yeni şifre<input type="password" data-cs-pass minlength="6" placeholder="En az 6 karakter"></label>
  <label>Yeni şifre tekrar<input type="password" data-cs-pass2 minlength="6"></label>
  <div class="customer-security-note">Bu proje şu anda tarayıcı tabanlı demo yapıdadır. Canlı sitede doğrulama kodu/e-posta bağlantısı sunucu üzerinden uygulanmalıdır.</div>
  <div class="customer-security-actions"><button class="customer-security-cancel" type="button" data-cs-close>Vazgeç</button><button class="customer-security-save" type="button" data-cs-save>Şifreyi yenile</button></div>
 </div></div>`);
 qa('[data-cs-close]').forEach(x=>x.onclick=close);
 q('[data-cs-save]').onclick=()=>{
   const email=q('[data-cs-email]').value.trim().toLowerCase(),p=q('[data-cs-pass]').value,p2=q('[data-cs-pass2]').value;
   if(!email)return toast('E-posta adresini girin');
   if(p.length<6)return toast('Şifre en az 6 karakter olmalı');
   if(p!==p2)return toast('Şifreler eşleşmiyor');
   const list=read(MEMBER_KEY,[]),m=list.find(x=>String(x.email||'').toLowerCase()===email);
   if(!m)return toast('Bu e-posta ile kayıtlı üyelik bulunamadı');
   m.password=p;write(MEMBER_KEY,list);
   const s=read(SESSION_KEY,null);if(s&&String(s.email||'').toLowerCase()===email){s.password=p;write(SESSION_KEY,s)}
   close();toast('Şifreniz yenilendi');
 };
}
document.addEventListener('click',e=>{if(e.target.closest('#forgot-password')){e.preventDefault();modal()}});
})();
