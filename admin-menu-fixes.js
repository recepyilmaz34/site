/* Parçanı Bul - sol menü ve alt modül bağlantı/işlev katmanı */
(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const STORE='parcanibul-admin-generic-modules';
const special=new Set(['Markalar','Ödemeler','Kargo Ayarları','Mail Yönetimi','Mail Ayarları','Sipariş İstatistikleri','Ziyaret İstatistikleri','Ürün İstatistikleri','Raporlar']);
const sections={
'Varyant Sistemi':'KATALOG','Ürün Özelleştirme':'KATALOG','Ek Bilgiler':'KATALOG','Ek Özellikler':'KATALOG','SEO+ Etiketleri':'KATALOG','Koleksiyon':'KATALOG','Filtreler':'KATALOG',
'Taslak Sipariş':'SİPARİŞLER','İptal ve İade':'SİPARİŞLER','Aktif Sepetler':'SİPARİŞLER','Sepet Hatırlatma':'SİPARİŞLER','Kişisel Tedarikçiler':'SİPARİŞLER','Risk Kriterleri':'SİPARİŞLER',
'Sayfalar':'İÇERİKLER','Bloglar':'İÇERİKLER','Anketler':'İÇERİKLER','Formlar':'İÇERİKLER','İçerik Ayarları':'İÇERİKLER',
'Üye/Bayi Grupları':'ÜYE VE BAYİLER','Destek Talepleri':'ÜYE VE BAYİLER',
'Hediye Çekleri':'KAMPANYALAR','Promosyonlar':'KAMPANYALAR','Puan Sistemi':'KAMPANYALAR','Puan Geçmişi':'KAMPANYALAR','Pos Kampanyaları':'KAMPANYALAR','Paket Oluşturucu':'KAMPANYALAR','Satın Alma Limiti':'KAMPANYALAR','Hızlı Satın Al':'KAMPANYALAR',
'Entegrasyonlar':'ENTEGRASYONLAR','Idea Output':'ENTEGRASYONLAR','API':'ENTEGRASYONLAR',
'Kullanıcılar':'AYARLAR','Tasarım Ayarları':'AYARLAR','SMS Ayarları':'AYARLAR','İşlem Kuyruğu':'AYARLAR','Yapay Zeka Araçları':'YÖNETİM','Uygulamalar':'YÖNETİM'};
const seeds={
'Varyant Sistemi':[['Araç Modeli','Clio / Megane / Kangoo','Aktif'],['Motor Tipi','1.0 TCe / 1.5 dCi','Aktif']],
'Ürün Özelleştirme':[['Şasi Numarası','Metin alanı','Aktif'],['Plaka Bilgisi','Metin alanı','Aktif']],
'Ek Bilgiler':[['OEM Numarası','Metin','Aktif'],['Uyumlu Araçlar','Çoklu seçim','Aktif']],
'Ek Özellikler':[['Yakıt Tipi','Araç bilgisi','Aktif'],['Motor Hacmi','Teknik özellik','Aktif']],
'SEO+ Etiketleri':[['Renault yedek parça','SEO','Aktif'],['Dacia yedek parça','SEO','Aktif']],
'Koleksiyon':[['Çok Satanlar','Ürün koleksiyonu','Aktif'],['Yeni Gelenler','Ürün koleksiyonu','Aktif']],
'Filtreler':[['Araç Modeli','34 seçenek','Aktif'],['Motor Tipi','19 seçenek','Aktif']],
'Taslak Sipariş':[['TS-1001','Üyeliksiz müşteri','Bekliyor'],['TS-1002','Bayi siparişi','Bekliyor']],
'İptal ve İade':[['IA-1001','Sipariş iadesi','İnceleniyor'],['IA-1002','İptal talebi','Onaylandı']],
'Aktif Sepetler':[['Misafir sepeti','2 ürün','Aktif'],['Üye sepeti','4 ürün','Aktif']],
'Sepet Hatırlatma':[['1 saat sonra','E-posta','Aktif'],['24 saat sonra','E-posta','Aktif']],
'Kişisel Tedarikçiler':[['Ana Tedarikçi','Renault / Dacia','Aktif']],
'Risk Kriterleri':[['Yüksek tutarlı sipariş','10.000 TL üzeri','Aktif']],
'Sayfalar':[['Hakkımızda','Kurumsal sayfa','Aktif'],['Teslimat ve İade','Bilgilendirme','Aktif']],
'Bloglar':[['Yedek Parça Rehberi','Blog yazısı','Aktif']],
'Anketler':[['Müşteri Memnuniyeti','5 soru','Aktif']],
'Formlar':[['İletişim Formu','Standart form','Aktif']],
'İçerik Ayarları':[['Varsayılan SEO','Site içeriği','Aktif']],
'Üye/Bayi Grupları':[['Bireysel Müşteriler','Perakende','Aktif'],['Toptan Bayiler','Bayi','Aktif']],
'Destek Talepleri':[['DT-1001','Ürün uyumluluğu','Açık']],
'Hediye Çekleri':[['HEDIYE500','500 TL','Aktif']],
'Promosyonlar':[['YAZ10','%10 indirim','Aktif']],
'Puan Sistemi':[['Sipariş puanı','100 TL = 1 puan','Aktif']],
'Puan Geçmişi':[['Örnek müşteri','+25 puan','Tamamlandı']],
'Pos Kampanyaları':[['3 Taksit','Kredi kartı','Aktif']],
'Paket Oluşturucu':[['Bakım Paketi','Yağ + filtre','Aktif']],
'Satın Alma Limiti':[['Stok koruma limiti','10 adet','Aktif']],
'Hızlı Satın Al':[['Tek tık satın al','Ürün detay','Aktif']],
'Entegrasyonlar':[['Pazaryeri bağlantıları','Bağlantı','Pasif']],
'Idea Output':[['Ürün XML çıktısı','XML','Aktif']],
'API':[['Mağaza API','REST','Pasif']],
'Kullanıcılar':[['Recep Yılmaz','Yönetici','Aktif']],
'Tasarım Ayarları':[['Tema','Parçanı Bul','Aktif']],
'SMS Ayarları':[['Sipariş bildirimi','SMS şablonu','Pasif']],
'İşlem Kuyruğu':[['Ürün senkronizasyonu','Sistem görevi','Hazır']],
'Yapay Zeka Araçları':[['Ürün açıklaması oluştur','AI aracı','Aktif']],
'Uygulamalar':[['Mağaza uygulamaları','Uygulama merkezi','Aktif']]};
const read=()=>{try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch{return {}}},write=v=>localStorage.setItem(STORE,JSON.stringify(v));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const notify=m=>{if(typeof window.toast==='function')window.toast(m);else alert(m)};
function ensurePage(){const page=$('#module-page');if(!page)return null;$$('.page').forEach(p=>p.classList.toggle('active',p===page));return page}
function rowsFor(name){const all=read();if(!all[name]){all[name]=(seeds[name]||[[name+' kaydı','Yönetim kaydı','Aktif']]).map(r=>[...r]);write(all)}return all[name]}
function saveRows(name,rows){const all=read();all[name]=rows;write(all)}
function exportCsv(name,rows){const csv=[['BAŞLIK','TÜR / DETAY','DURUM'],...rows].map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download=name.toLocaleLowerCase('tr-TR').replaceAll(' ','-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
function header(page,name,desc){page.dataset.genericModule=name;page.removeAttribute('data-statistics');$('#module-title').textContent=name;$('#module-section').textContent=sections[name]||'YÖNETİM';$('#module-description').textContent=desc;const add=$('#module-add');if(add){add.hidden=false;add.textContent='＋ Yeni kayıt'}}
function statusBadge(v){const c=/Aktif|Hazır|Onaylandı|Tamamlandı/.test(v)?'stokta':/Pasif|Kapalı/.test(v)?'tukendi':'dusuk';return `<span class="status ${c}">${esc(v)}</span>`}

function renderContent(name){const page=ensurePage(),rows=rowsFor(name);if(!page)return;header(page,name,`${name} içeriklerini oluşturun, yayınlayın ve düzenleyin.`);const toolbar=page.querySelector('.toolbar'),card=page.querySelector('.table-card')||page.querySelector('.card');toolbar.innerHTML=`<label>⌕<input id="generic-module-search" placeholder="Başlık veya içerik ara"></label><select id="generic-module-status"><option value="">Tüm durumlar</option><option>Aktif</option><option>Pasif</option></select><button class="outline" id="generic-module-export">↓ Dışa aktar</button>`;card.innerHTML=`<div class="scroll"><table><thead><tr><th>BAŞLIK</th><th>İÇERİK TÜRÜ</th><th>DURUM</th><th>SON GÜNCELLEME</th><th></th></tr></thead><tbody id="module-body">${rows.map((r,i)=>`<tr data-generic-index="${i}"><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${statusBadge(r[2])}</td><td>Bugün</td><td><button class="outline" data-generic-edit="${i}">Düzenle</button> <button class="danger-button" data-generic-delete="${i}">Sil</button></td></tr>`).join('')}</tbody></table></div>`;bindTableTools(name,rows)}
function renderCampaign(name){const page=ensurePage(),rows=rowsFor(name);if(!page)return;header(page,name,`${name} kurallarını, tarihlerini ve kullanım durumlarını yönetin.`);const toolbar=page.querySelector('.toolbar'),card=page.querySelector('.table-card')||page.querySelector('.card');toolbar.innerHTML=`<label>⌕<input id="generic-module-search" placeholder="Kampanya ara"></label><select id="generic-module-status"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option></select><button class="outline" id="generic-module-export">↓ Dışa aktar</button>`;card.innerHTML=`<div class="stats" style="padding:18px"><article><div class="stat-title">TOPLAM</div><div class="stat-value"><div><strong>${rows.length}</strong></div></div></article><article><div class="stat-title">AKTİF</div><div class="stat-value"><div><strong>${rows.filter(r=>r[2]==='Aktif').length}</strong></div></div></article><article><div class="stat-title">PASİF</div><div class="stat-value"><div><strong>${rows.filter(r=>r[2]==='Pasif').length}</strong></div></div></article></div><div class="scroll"><table><thead><tr><th>KAMPANYA / KOD</th><th>KURAL</th><th>DURUM</th><th>KULLANIM</th><th></th></tr></thead><tbody id="module-body">${rows.map((r,i)=>`<tr data-generic-index="${i}"><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${statusBadge(r[2])}</td><td>0 kullanım</td><td><button class="outline" data-generic-edit="${i}">Düzenle</button> <button class="danger-button" data-generic-delete="${i}">Sil</button></td></tr>`).join('')}</tbody></table></div>`;bindTableTools(name,rows)}
function renderIntegration(name){const page=ensurePage(),rows=rowsFor(name);if(!page)return;header(page,name,`${name} bağlantılarını ve veri aktarım durumlarını yönetin.`);const toolbar=page.querySelector('.toolbar'),card=page.querySelector('.table-card')||page.querySelector('.card');toolbar.innerHTML=`<label>⌕<input id="generic-module-search" placeholder="Entegrasyon ara"></label><select id="generic-module-status"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option></select><button class="outline" id="generic-module-export">↓ Dışa aktar</button>`;card.innerHTML=`<div class="scroll"><table><thead><tr><th>ENTEGRASYON</th><th>TİP</th><th>DURUM</th><th>SON SENKRON</th><th></th></tr></thead><tbody id="module-body">${rows.map((r,i)=>`<tr data-generic-index="${i}"><td><b>${esc(r[0])}</b><small style="display:block">Parçanı Bul bağlantısı</small></td><td>${esc(r[1])}</td><td>${statusBadge(r[2])}</td><td>Henüz çalıştırılmadı</td><td><button class="outline" data-integration-test="${i}">Bağlantıyı test et</button> <button class="outline" data-generic-edit="${i}">Ayarlar</button></td></tr>`).join('')}</tbody></table></div>`;bindTableTools(name,rows)}
function renderSettings(name){const page=ensurePage(),rows=rowsFor(name);if(!page)return;header(page,name,`${name} yapılandırmasını ve yönetim tercihlerini düzenleyin.`);const toolbar=page.querySelector('.toolbar'),card=page.querySelector('.table-card')||page.querySelector('.card');toolbar.innerHTML=`<label>⌕<input id="generic-module-search" placeholder="Ayar ara"></label><select id="generic-module-status"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option><option>Hazır</option></select><button class="outline" id="generic-module-export">↓ Dışa aktar</button>`;card.innerHTML=`<div class="scroll"><table><thead><tr><th>AYAR</th><th>DEĞER / YETKİ</th><th>DURUM</th><th></th></tr></thead><tbody id="module-body">${rows.map((r,i)=>`<tr data-generic-index="${i}"><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${statusBadge(r[2])}</td><td><button class="outline" data-generic-edit="${i}">Düzenle</button></td></tr>`).join('')}</tbody></table></div>`;bindTableTools(name,rows)}
function renderGeneric(name){const page=ensurePage(),rows=rowsFor(name);if(!page)return;header(page,name,`${name} kayıtlarını görüntüleyin, ekleyin, düzenleyin ve yönetin.`);const toolbar=page.querySelector('.toolbar'),card=page.querySelector('.table-card')||page.querySelector('.card');toolbar.innerHTML=`<label>⌕<input id="generic-module-search" placeholder="${esc(name)} içinde ara"></label><select id="generic-module-status"><option value="">Tüm durumlar</option><option>Aktif</option><option>Pasif</option><option>Açık</option><option>Bekliyor</option></select><button class="outline" id="generic-module-export">↓ Dışa aktar</button>`;card.innerHTML=`<div class="scroll"><table><thead><tr><th>BAŞLIK</th><th>TÜR / DETAY</th><th>DURUM</th><th></th></tr></thead><tbody id="module-body">${rows.map((r,i)=>`<tr data-generic-index="${i}"><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${statusBadge(r[2])}</td><td><button class="outline" data-generic-edit="${i}">Düzenle</button> <button class="danger-button" data-generic-delete="${i}">Sil</button></td></tr>`).join('')}</tbody></table></div>`;bindTableTools(name,rows)}
function bindTableTools(name,rows){const apply=()=>{const q=($('#generic-module-search')?.value||'').toLocaleLowerCase('tr-TR'),s=$('#generic-module-status')?.value||'';$$('#module-body tr').forEach(tr=>{const ok=tr.textContent.toLocaleLowerCase('tr-TR').includes(q)&&(!s||tr.textContent.includes(s));tr.hidden=!ok})};$('#generic-module-search')?.addEventListener('input',apply);$('#generic-module-status')?.addEventListener('change',apply);$('#generic-module-export')?.addEventListener('click',()=>exportCsv(name,rows));const add=$('#module-add');if(add)add.onclick=()=>{const title=prompt(`${name} - kayıt başlığı`);if(!title)return;const detail=prompt('Tür / detay','Yeni kayıt')||'Yeni kayıt';rows.push([title,detail,'Aktif']);saveRows(name,rows);render(name);notify('Kayıt eklendi')}}
function render(name){if(special.has(name))return;const sec=sections[name];if(sec==='İÇERİKLER')return renderContent(name);if(sec==='KAMPANYALAR')return renderCampaign(name);if(sec==='ENTEGRASYONLAR')return renderIntegration(name);if(sec==='AYARLAR')return renderSettings(name);return renderGeneric(name)}

document.addEventListener('click',e=>{
const module=e.target.closest('[data-module]');if(module){const name=module.dataset.module;setTimeout(()=>{if(!special.has(name))render(name)},25)}
const edit=e.target.closest('[data-generic-edit]');if(edit){const name=$('#module-page')?.dataset.genericModule;if(!name)return;const rows=rowsFor(name),i=+edit.dataset.genericEdit;const title=prompt('Başlık',rows[i][0]);if(title===null)return;const detail=prompt('Tür / detay',rows[i][1]);if(detail===null)return;const status=prompt('Durum',rows[i][2]);if(status===null)return;rows[i]=[title,detail,status];saveRows(name,rows);render(name);notify('Kayıt güncellendi')}
const del=e.target.closest('[data-generic-delete]');if(del){const name=$('#module-page')?.dataset.genericModule;if(!name)return;const rows=rowsFor(name),i=+del.dataset.genericDelete;if(confirm('Bu kaydı silmek istiyor musunuz?')){rows.splice(i,1);saveRows(name,rows);render(name);notify('Kayıt silindi')}}
const test=e.target.closest('[data-integration-test]');if(test){const name=$('#module-page')?.dataset.genericModule||'Entegrasyon';notify(`${name} bağlantı testi başarılı (demo)`)}
});
})();