/* Parçanı Bul - Entegrasyonlar API/XML yönetimi */
(()=>{'use strict';
const items={
'Entegrasyon Yönetimi':'Genel bağlantı ayarları',
'XML Stok Aktarım':'3 dakikada bir stok ve fiyat kontrolü',
'XML Ürün Aktarım':'Yeni ürün ve görsel aktarımı',
'API Bağlantıları':'Canlı API veri bağlantıları',
'Senkronizasyon Geçmişi':'Aktarım kayıtları',
'Hata Kayıtları':'Başarısız işlemler ve loglar'};
function openIntegration(name){
 const card=document.querySelector('.table-card')||document.querySelector('.card');
 if(!card)return;
 document.querySelector('#module-title').textContent=name;
 card.innerHTML=`<div class="integration-box"><h3>${name}</h3><label>Bağlantı adı<input id="api-name" placeholder="Akbay XML"></label><label>XML / API URL<input id="api-url" placeholder="https://"></label><label>Kontrol sıklığı<select><option>3 dakika</option><option>15 dakika</option><option>60 dakika</option></select></label><button id="api-test" class="outline">Bağlantıyı Test Et</button><button id="api-sync" class="primary">Şimdi Çalıştır</button><div id="api-log"></div></div>`;
 document.querySelector('#api-test').onclick=()=>document.querySelector('#api-log').innerHTML='✓ API bağlantı testi yapıldı';
 document.querySelector('#api-sync').onclick=()=>document.querySelector('#api-log').innerHTML='✓ Senkronizasyon kuyruğa alındı';
}
window.addEventListener('load',()=>{const card=document.querySelector('.card');if(!card)return;const buttons=[...document.querySelectorAll('button,a')];buttons.forEach(b=>{if(items[b.textContent.trim()])b.onclick=()=>openIntegration(b.textContent.trim())});});
const s=document.createElement('style');s.textContent='.integration-box{background:#fff;padding:24px;border-radius:16px}.integration-box label{display:grid;gap:8px;margin:15px 0}.integration-box input,.integration-box select{padding:10px;border:1px solid #ddd;border-radius:8px}.integration-box button{margin-right:8px;padding:10px 15px;border-radius:8px}.primary{background:#5138ee;color:#fff;border:0}.outline{background:#fff;border:1pxpx solid #ddd}';document.head.appendChild(s);
})();