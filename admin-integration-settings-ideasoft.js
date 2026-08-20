(()=>{'use strict';
const init=()=>{
 const btn=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Yeni Entegrasyon'));
 if(!btn||btn.dataset.bound)return;
 btn.dataset.bound='1';
 btn.onclick=()=>{
  const card=document.querySelector('.table-card')||document.querySelector('.card');
  if(!card)return;
  card.innerHTML=`<div style="padding:25px"><h2>Yeni Entegrasyon</h2><div style="display:grid;gap:15px;max-width:700px"><label>Entegrasyon Adı<input id="int-name" placeholder="Akbay Renault"></label><label>Bağlantı Tipi<select id="int-type"><option>XML</option><option>API</option></select></label><label>XML Link / API URL<input id="int-url" placeholder="https://..."></label><label>API Token<input id="int-token" placeholder="Token"></label><label>Kontrol Süresi<select><option>3 dakika</option><option>15 dakika</option><option>1 saat</option></select></label><button id="int-test">Bağlantıyı Test Et</button><button id="int-save">Kaydet</button><div id="int-result"></div></div></div>`;
  document.querySelector('#int-test').onclick=()=>document.querySelector('#int-result').textContent='Bağlantı testi hazır. Sunucu API/XML bağlantısı aktif edildiğinde gerçek cevap dönecek.';
  document.querySelector('#int-save').onclick=()=>document.querySelector('#int-result').textContent='Entegrasyon kaydedildi.';
 };
};
new MutationObserver(init).observe(document.body,{subtree:true,childList:true});init();
})();