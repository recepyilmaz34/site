const products=[{id:2400805,name:'Megane 4-IV Motor Üst Conta Takım 1.6 Sce H4M (2016-2019)',code:'101010025R',category:'Motor Malzemeleri',brand:'Renault Mais',price:6730,stock:100},{id:2400806,name:'Megane 3-III Alt Conta Keçe Takımı 1.4 16V H4J',code:'101010160R',category:'Motor Malzemeleri',brand:'Renault Mais',price:3580,stock:100},{id:2400807,name:'Megane 4-IV Talisman Trafic 3-III Motor Alt Keçe Takımı 1.6 Dci R9M',code:'101010216R',category:'Motor Malzemeleri',brand:'Renault Mais',price:6185,stock:100},{id:2400808,name:'Duster 2-II Jogger Motor Alt Keçe Conta Takımı 1.0 Tce H4D',code:'101011410R-3',category:'Motor Malzemeleri',brand:'Renault Mais',price:5530,stock:100},{id:2400809,name:'Clio 5-V Captur 2-II Motor Alt Keçe Conta Takımı 1.0 Tce H4D',code:'101011410R',category:'Motor Malzemeleri',brand:'Renault Mais',price:5530,stock:100},{id:2400810,name:'Lodgy Dokker Clio 4-IV Captur Motor Üst Conta Takımı 0.9 Tce H4B',code:'101012042R-3',category:'Motor Malzemeleri',brand:'Renault Mais',price:6700,stock:100},{id:2400811,name:'Clio 5-V Captur 2-II Motor Üst Conta Takımı 1.3 Tce H5H',code:'101013014R-1',category:'Motor Malzemeleri',brand:'Mais',price:18585,stock:100},{id:2400812,name:'Megane 4-IV Üst Motor Conta Takım 1.6 16V H4M',code:'101013490R',category:'Motor Malzemeleri',brand:'Renault Mais',price:10700,stock:100},{id:2400813,name:'Master 3-III Krank Arka Keçe Oring Takım 2.3 Dci M9T',code:'101013580R',category:'Motor Malzemeleri',brand:'Renault Mais',price:3790,stock:100},{id:2400814,name:'Megane 4-IV Duster 3-III Motor Üst Conta Takımı 1.0 Tce H4D',code:'101018398R-2',category:'Motor Malzemeleri',brand:'Renault Mais',price:8825,stock:3},{id:2400815,name:'Master 3-III Yağ Karteri 2.3 Dci M9T',code:'110171128R',category:'Motor Malzemeleri',brand:'Renault Mais',price:3240,stock:0},{id:2400816,name:'Renault Dacia Lastikli Karter Tapa Pulu Contası',code:'110265505R',category:'Filtre & Yağ Bakım',brand:'Renault Mais',price:115,stock:100}];
const orders=[{id:'192614',ref:'ORDER-26229WmOD05068310',name:'Yusuf Esen',ini:'YE',email:'yusuf@example.com',date:'17 Ağu 22:35',amount:'400,00 TL',status:'Hazırlanıyor',payment:'Kredi Kartı'},{id:'192612',ref:'EC3579FE2176118122',name:'Mithat Akar',ini:'MA',email:'mithat@example.com',date:'17 Ağu 22:28',amount:'971,73 TL',status:'Kargoda',payment:'Kredi Kartı'},{id:'192610',ref:'ORDER-26229WSNG05066369',name:'Muhittin Kağan Kara',ini:'MK',email:'muhittin@example.com',date:'17 Ağu 22:16',amount:'1.285,00 TL',status:'Hazırlanıyor',payment:'Havale / EFT'},{id:'192609',ref:'ORDER-26229WHQ05056392',name:'Ali Danabaş',ini:'AD',email:'ali@example.com',date:'17 Ağu 22:07',amount:'665,00 TL',status:'Ödeme Bekliyor',payment:'Kredi Kartı'},{id:'192608',ref:'ORDER-26229VOBJ05018704',name:'Atilla Yıldırım',ini:'AY',email:'atilla@example.com',date:'17 Ağu 21:39',amount:'2.805,00 TL',status:'Ödeme Hatası',payment:'Kredi Kartı'},{id:'192607',ref:'ORDER-26229VI5HO5018761',name:'Cemal Can',ini:'CC',email:'cemal@example.com',date:'17 Ağu 21:07',amount:'3.210,00 TL',status:'Tamamlandı',payment:'Kapıda Ödeme'}];
const customers=[['Mehmet Yılmaz','MY','mehmet@example.com','0532 123 45 67',8,'₺12.480','12 Mar 2025'],['Ayşe Demir','AD','ayse@example.com','0541 224 19 80',4,'₺5.940','28 May 2025'],['Emre Kaya','EK','emre@example.com','0535 618 24 10',11,'₺18.720','04 Haz 2025'],['Selin Aksoy','SA','selin@example.com','0553 881 02 34',3,'₺3.299','19 Tem 2025']];
const categories=[['◈','Togg Yedek Parça',6],['◇','Aracınız İçin Tüm Parçalar',1],['◉','Bijon, Jant ve Egzoz Aksamı',126],['◈','Yakıt Deposu ve Yakıt Hortumu',523],['⌁','Elektrik, Akü ve Sigorta Kutusu',310],['⌁','Gösterge, Silecek ve Airbag',739],['▤','İç Döşeme, Torpido ve Kapı',1620],['☼','Aydınlatma, Far ve Stop',2185],['▰','Kaporta, Tampon ve Cam Izgara',4217],['❄','Kalorifer ve Klima',888],['◉','Ön Takım, Aks, Fren ve Direksiyon',5975],['⚙','Şanzıman, Debriyaj ve Volan',1219],['⌁','Turbo, EGR ve Hava Filtresi',846],['✦','Ateşleme, Buji ve Enjektör',1536],['◈','Filtre, Yağ Bakım ve Triger',1609],['❄','Radyatör, Hortum ve Fan Grubu',1364],['⚙','Motor Malzemeleri',2712],['◇','Dacia Yedek Parça',97],['◇','Renault Yedek Parça',29]];
const brands=['Renault Mais','Mais','Bosch','Valeo','Mann','MGA','Motrio','SNR NTN','SKF','TRW','Elf','Purflux','Mahle','Dayco','Gates','Sachs','Monroe','Hella','NGK','Denso','Delphi','Ferodo','Pierburg','Victor Reinz','Wagenburg','Walburg','Yerli Kaporta','Orjinal Yedek Parça'];
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),slug=s=>s.toLocaleLowerCase('tr').replaceAll(' ','-'),money=n=>n.toLocaleString('tr-TR',{style:'currency',currency:'TRY'}),stock=s=>s===0?'Tükendi':s<10?'Düşük stok':'Stokta';
$$('[data-module="Fatura Ayarları"],[data-module="Fatura Tasarlama"]').forEach(item=>item.remove());
$('#products').innerHTML=`<div class="page-title product-page-title"><div><small>KATALOG</small><h1>Ürünler</h1><p>Ürünlerinizi, fiyatlarını, stoklarını ve yayın durumlarını yönetin.</p></div></div><div class="product-top-actions"><button class="primary" data-open-product>⊕ Ürün Ekle</button><button class="outline">↕ Vitrin Düzeni</button><button class="outline">▣ Ürün Butonları</button><button class="outline">◉ Çoklu Güncelleme</button><button class="outline">Daha Fazla⌄</button></div><article class="card product-list-panel"><div class="tabs"><button class="active">Tümü</button></div><div class="product-tools"><button class="filter-button" id="product-filter-toggle">☷ <span>Filtreler</span><b>⌄</b></button><label class="order-search">⌕<input id="product-search" placeholder="Stok kodu veya ürün adına göre arama yapabilirsiniz."></label></div><div class="product-filter-drawer" id="product-filter-drawer"><div class="filter-grid"><label>Ürün ID<input id="product-filter-id"></label><label>Marka<select id="product-brand-filter"><option value="">Tümü</option></select></label><label>Kategori<select id="product-category"><option value="">Tüm kategoriler</option></select></label><label>Stok Durumu<select id="product-status"><option value="">Tüm stoklar</option><option>Stokta</option><option>Düşük stok</option><option>Tükendi</option></select></label><label>Ürün Durumu<select id="product-active-filter"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option></select></label><label>Fiyat Aralığı<div class="range"><input id="product-min-price" type="number" placeholder="En az"><input id="product-max-price" type="number" placeholder="En çok"></div></label><label>Stok Kodu<input id="product-code-filter"></label><label>Barkod<input id="product-barcode-filter"></label><label>SEO Durumu<select id="product-seo-filter"><option value="">Tümü</option><option>Tamamlandı</option><option>Eksik</option></select></label></div><div class="filter-actions"><button class="outline" id="clear-product-filter">Vazgeç</button><button class="primary" id="apply-product-filter">Ara</button></div></div><div class="product-pager"><span id="product-count"></span><div><select><option>20</option><option>50</option><option>100</option></select><button>‹</button><button class="current">1</button><button>2</button><button>3</button><button>›</button></div></div><div class="scroll"><table class="products-table"><thead><tr><th><input type="checkbox"></th><th>GÖRSEL</th><th>ADI ↕</th><th>MARKA</th><th>KATEGORİ</th><th>STOK ↕</th><th>DURUM ↕</th><th>SEO</th><th>FİYAT (KDV HARİÇ) ↕</th><th></th></tr></thead><tbody id="products-body"></tbody></table></div></article>`;
$('#product-modal').innerHTML=`<div class="modal-box product-editor"><div class="product-editor-head"><button class="modal-close back-button">← Ürünler</button><div><small>ÜRÜN DÜZENLEME</small><h2 id="modal-title">Yeni ürün ekle</h2></div><div class="product-head-actions"><button type="button" class="outline">▣ Ürünü Kopyala</button><button type="button" class="outline">↗ Sitede Görüntüle</button><button type="button" class="outline">✦ Analiz Et</button></div></div><form id="product-form"><input type="hidden" id="product-id"><div class="product-editor-grid"><div class="product-main-column"><article class="editor-card"><label>Adı *<input id="product-name" required></label><label>Detay<textarea id="product-description" rows="8" placeholder="Ürün açıklamasını yazın"></textarea></label><div class="seo-score"><span>SEO Sonuçları</span><b>5/7 kriter başarılı</b><i>%71</i></div></article><article class="editor-card"><div class="editor-section-head"><h3>Resimler</h3><small>Ürün resimlerini sıralamak için sürükleyip bırakın.</small></div><div class="product-images"><div class="product-image-cover"><span>GÖRSEL</span><b>Vitrin</b><button type="button">✎</button></div><button type="button" class="add-product-image">▧<span>Resim Ekle</span></button></div></article><article class="editor-card"><div class="editor-section-head"><h3>Fiyatlar</h3><button type="button">⚙</button></div><div class="editor-fields four"><label>Fiyat 1 *<input id="product-price" type="number" min="0" step="0.01" required></label><label>Para Birimi<select><option>TL</option><option>USD</option><option>EUR</option></select></label><label>İndirim<input id="product-discount" type="number" value="0"></label><label>KDV (%)<input id="product-tax" type="number" value="20"></label></div><label class="inline-check"><input id="product-tax-included" type="checkbox" checked> Fiyata KDV dahil</label></article><article class="editor-card"><h3>Stok</h3><div class="editor-fields four"><label>Stok Kodu<input id="product-code" required></label><label>Barkod<input id="product-barcode"></label><label>Stok<input id="product-stock" type="number" min="0" required></label><label>Birim<select id="product-unit"><option>Adet</option><option>Takım</option><option>Paket</option></select></label></div></article><article class="editor-card"><div class="editor-section-head"><div><h3>Varyantlar</h3><small>Aynı ürünün farklı seçeneklerini tek ürün altında yönetin.</small></div><button type="button" class="outline">＋ Varyant Ekle</button></div><label>Varyant Grubu<select id="product-variant"><option>Varyant yok</option><option>Araç Modeli</option><option>Motor Tipi</option><option>Üretim Yılı</option></select></label></article></div><aside class="product-side-column"><article class="editor-card"><div class="editor-section-head"><h3>SEO Bilgileri</h3><button type="button">Düzenle</button></div><label>SEO Başlığı<input id="product-seo"></label><label>SEO Açıklaması<textarea id="product-seo-description" rows="4"></textarea></label><div class="seo-preview"><small>parcanibul.com/urun/...</small><b>Ürün başlığı</b><p>Arama motorlarında görünecek ürün açıklaması.</p></div></article><article class="editor-card"><h3>Durumu</h3><label class="switch-label">Aktif <input id="product-active" type="checkbox" checked></label></article><article class="editor-card"><h3>Vitrin Düzeni</h3><select id="product-showcase"><option>Vitrin Seçin</option><option>Ana Sayfa</option><option>Çok Satanlar</option><option>Yeni Ürünler</option></select></article><article class="editor-card"><div class="editor-section-head"><h3>Kategori</h3><button type="button">＋</button></div><select id="product-cat"></select><div class="selected-tags" id="product-category-tags"></div></article><article class="editor-card"><div class="editor-section-head"><h3>Marka</h3><button type="button">＋</button></div><select id="product-brand"></select></article><article class="editor-card"><h3>Dijital Ürün</h3><label class="switch-label">Dijital ürün olarak sat <input type="checkbox"></label></article></aside></div><div class="product-savebar"><button type="button" class="danger-button" id="modal-delete-product">Sil</button><button type="button" class="outline modal-close">Vazgeç</button><button class="primary">Değişiklikleri Kaydet</button></div></form></div>`;
function page(id){$$('.page').forEach(x=>x.classList.toggle('active',x.id===id));$$('.nav[data-page],.submenu [data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===id));$('.breadcrumb').textContent={dashboard:'Dashboard',products:'Ürünler',categories:'Kategoriler',brands:'Markalar',orders:'Siparişler',customers:'Müşteriler',analytics:'Analizler',shipping:'Kargo',settings:'Ayarlar','mail-settings':'Mail Ayarları',commerce:'Ödeme & Ticaret','module-page':$('#module-title')?.textContent||'Yönetim'}[id]||'Dashboard';localStorage.setItem('parcanibul-current-page',id);history.replaceState(null,'',`#${id}`);$('#sidebar').classList.remove('open');$('#backdrop').classList.remove('show');scrollTo(0,0)}
$$('.nav[data-page],.submenu [data-page]').forEach(x=>x.onclick=()=>page(x.dataset.page));$$('.group-toggle').forEach(x=>x.onclick=()=>x.closest('.nav-group').classList.toggle('open'));$$('[data-page-link]').forEach(x=>x.onclick=()=>page(x.dataset.pageLink));$('#menu').onclick=()=>{$('#sidebar').classList.add('open');$('#backdrop').classList.add('show')};$('#backdrop').onclick=()=>{$('#sidebar').classList.remove('open');$('#backdrop').classList.remove('show')};$('.collapse-side').onclick=()=>document.body.classList.toggle('sidebar-collapsed');
const moduleDescriptions={'Sayfalar':'Mağazanızdaki kurumsal ve bilgilendirme sayfalarını yönetin.','Bloglar':'Blog yazılarını oluşturun ve yayın durumlarını yönetin.','Anketler':'Müşteri anketlerini ve sonuçlarını yönetin.','Formlar':'İletişim ve bilgi toplama formlarını düzenleyin.','Üye/Bayi Grupları':'Müşteri ve bayi gruplarına özel kuralları yönetin.','Destek Talepleri':'Müşterilerden gelen destek taleplerini takip edin.','Hediye Çekleri':'Hediye çeklerini oluşturun ve kullanımlarını izleyin.','Promosyonlar':'İndirim kodları ve promosyonları yönetin.','Entegrasyonlar':'Harici servis ve pazaryeri bağlantılarını yönetin.','API':'API erişimi ve bağlantı ayarlarını yönetin.','Kullanıcılar':'Panel kullanıcılarını ve yetkilerini yönetin.','Kargo Ayarları':'Kargo firmalarını, ücretleri ve teslimat kurallarını yönetin.','Mail Yönetimi':'Otomatik e-posta bildirimlerini yönetin.','SMS Ayarları':'SMS şablonları ve gönderim ayarlarını yönetin.'};
function openModule(name,button){const special={'Markalar':'brands','Sipariş İstatistikleri':'analytics','Ziyaret İstatistikleri':'analytics','Ürün İstatistikleri':'analytics','Raporlar':'analytics','Kargo Ayarları':'shipping','Kargo':'shipping','Mail Yönetimi':'mail-settings','Mail Ayarları':'mail-settings','Ödemeler':'commerce'};if(special[name]){page(special[name]);if(special[name]==='analytics')renderAnalyticsMode(name);$$('[data-module]').forEach(x=>x.classList.toggle('active',x===button));return}$('#module-title').textContent=name;$('#module-section').textContent=button.closest('.nav-group')?.querySelector('.group-toggle')?.textContent.trim().replace('⌄','')||'YÖNETİM';$('#module-description').textContent=moduleDescriptions[name]||`${name} kayıtlarını görüntüleyin, ekleyin ve düzenleyin.`;page('module-page');$$('[data-module]').forEach(x=>x.classList.toggle('active',x===button));renderModule(name)}
const moduleProfiles={
'Varyant Sistemi':[['VARYANT GRUBU','SEÇENEKLER','ÜRÜN SAYISI','DURUM'],[['Araç Modeli','Clio, Megane, Kangoo, Duster','2.418','Aktif'],['Motor Tipi','1.0 TCe, 1.3 TCe, 1.5 dCi','1.706','Aktif'],['Üretim Yılı','2000–2026','4.125','Aktif']]],
'Ürün Özelleştirme':[['ÖZELLEŞTİRME','TÜR','ÜRÜN SAYISI','DURUM'],[['Şasi numarası','Metin alanı','126','Aktif'],['Plaka bilgisi','Metin alanı','42','Aktif'],['Montaj tercihi','Seçim kutusu','18','Pasif']]],
'Ek Bilgiler':[['BAŞLIK','ALAN TÜRÜ','SIRALAMA','DURUM'],[['OEM Numarası','Metin','1','Aktif'],['Uyumlu Araçlar','Çoklu seçim','2','Aktif'],['Montaj Konumu','Seçim','3','Aktif']]],
'Ek Özellikler':[['ÖZELLİK','GRUP','DEĞER SAYISI','DURUM'],[['Motor Hacmi','Teknik özellik','12','Aktif'],['Yakıt Tipi','Araç bilgisi','4','Aktif'],['Kasa Tipi','Araç bilgisi','9','Aktif']]],
'SEO+ Etiketleri':[['ETİKET','KULLANIM','SON GÜNCELLEME','DURUM'],[['Renault orijinal yedek parça','1.248 ürün','17 Ağu 2026','Aktif'],['Dacia yedek parça','894 ürün','16 Ağu 2026','Aktif'],['OEM parça','462 ürün','12 Ağu 2026','Aktif']]],
'Koleksiyon':[['KOLEKSİYON','ÜRÜN SAYISI','YAYIN TARİHİ','DURUM'],[['Çok Satan Renault Parçaları','48','17 Ağu 2026','Aktif'],['Bakım Ürünleri','35','10 Ağu 2026','Aktif'],['Yeni Gelenler','72','08 Ağu 2026','Aktif']]],
'Filtreler':[['FİLTRE','SEÇENEK SAYISI','KATEGORİ','DURUM'],[['Araç Modeli','34','Tüm kategoriler','Aktif'],['Üretim Yılı','27','Tüm kategoriler','Aktif'],['Motor Tipi','19','Motor Malzemeleri','Aktif']]],
'Taslak Sipariş':[['REF NO','MÜŞTERİ','OLUŞTURULMA','TOPLAM'],[['TS-2026-104','Mehmet Kaya','17 Ağu 22:41','1.840,00 TL'],['TS-2026-103','Ayşe Demir','17 Ağu 20:16','725,00 TL'],['TS-2026-102','Üyeliksiz ziyaretçi','17 Ağu 18:02','3.250,00 TL']]],
'İptal ve İade':[['TALEP NO','SİPARİŞ','MÜŞTERİ','DURUM'],[['IA-1042','#192580','Ömer Çelik','İnceleniyor'],['IA-1041','#192541','Selin Acar','Onaylandı'],['IA-1040','#192502','Burak Koç','Tamamlandı']]],
'Aktif Sepetler':[['ZİYARETÇİ','ÜRÜN','SEPET TUTARI','SON HAREKET'],[['Üye #2418','3 ürün','2.460,00 TL','2 dk önce'],['Misafir ziyaretçi','1 ürün','890,00 TL','8 dk önce'],['Üye #1862','5 ürün','4.125,00 TL','14 dk önce']]],
'Sepet Hatırlatma':[['KAMPANYA','ALICI','GÖNDERİM','DURUM'],[['Sepetini unutma','128 kişi','Her 30 dakika','Aktif'],['İkinci hatırlatma','42 kişi','24 saat sonra','Aktif'],['Son fırsat','18 kişi','72 saat sonra','Pasif']]],
'Kişisel Tedarikçiler':[['TEDARİKÇİ','ÜRÜN SAYISI','İLETİŞİM','DURUM'],[['Renault Mais','1.428','Bursa depo','Aktif'],['Motrio Türkiye','386','İstanbul depo','Aktif'],['MGA Otomotiv','244','Ankara depo','Aktif']]],
'Risk Kriterleri':[['KRİTER','KURAL','AKSİYON','DURUM'],[['Yüksek tutarlı sipariş','10.000 TL üzeri','Manuel onay','Aktif'],['Çoklu başarısız ödeme','3 deneme','Siparişi beklet','Aktif'],['Farklı teslimat adresi','Yeni müşteri','Kontrol et','Aktif']]],
'Sayfalar':[['SAYFA ADI','URL','SON GÜNCELLEME','DURUM'],[['Hakkımızda','/hakkimizda','16 Ağu 2026','Yayında'],['Teslimat ve İade','/teslimat-iade','14 Ağu 2026','Yayında'],['Gizlilik Politikası','/gizlilik','10 Ağu 2026','Yayında']]],
'Bloglar':[['YAZI BAŞLIĞI','KATEGORİ','YAYIN TARİHİ','DURUM'],[['Doğru yedek parça nasıl seçilir?','Rehber','15 Ağu 2026','Yayında'],['Renault bakım periyotları','Bakım','09 Ağu 2026','Taslak'],['OEM numarası nedir?','Bilgi','02 Ağu 2026','Yayında']]],
'Anketler':[['ANKET','YANIT','BİTİŞ TARİHİ','DURUM'],[['Alışveriş deneyimi','284','31 Ağu 2026','Aktif'],['Kargo memnuniyeti','176','25 Ağu 2026','Aktif'],['Ürün bulunabilirliği','92','20 Ağu 2026','Kapalı']]],
'Formlar':[['FORM','ALAN SAYISI','YANIT','DURUM'],[['İletişim formu','5','128','Aktif'],['Parça talep formu','8','346','Aktif'],['Toptan satış başvurusu','10','42','Aktif']]],
'İçerik Ayarları':[['AYAR','DEĞER','BÖLÜM','DURUM'],[['Varsayılan meta başlık','Parçanı Bul','SEO','Aktif'],['Blog yorumları','Kapalı','Blog','Pasif'],['İçerik önbelleği','60 dakika','Performans','Aktif']]],
'Üye/Bayi Grupları':[['GRUP','ÜYE SAYISI','İSKONTO','DURUM'],[['Bireysel Müşteriler','12.486','%0','Aktif'],['Servisler','184','%12','Aktif'],['Toptan Bayiler','46','%20','Aktif']]],
'Destek Talepleri':[['TALEP NO','KONU','MÜŞTERİ','DURUM'],[['DT-2418','Ürün uyumluluğu','Ahmet Yılmaz','Açık'],['DT-2417','Kargo takibi','Elif Kaya','Yanıtlandı'],['DT-2416','İade talebi','Can Demir','Kapalı']]],
'Hediye Çekleri':[['KOD','TUTAR','KULLANIM','DURUM'],[['PARCA500','500 TL','18 / 50','Aktif'],['HOSGELDIN250','250 TL','124 / 500','Aktif'],['SERVIS1000','1.000 TL','8 / 20','Aktif']]],
'Promosyonlar':[['PROMOSYON','KURAL','KULLANIM','DURUM'],[['Bakım setinde %10','Bakım kategorisi','186','Aktif'],['1500 TL üzeri kargo','Sepet toplamı','842','Aktif'],['İkinci ürüne %5','Seçili ürünler','64','Pasif']]],
'Puan Sistemi':[['KURAL','KAZANIM','GEÇERLİLİK','DURUM'],[['Her 100 TL alışveriş','1 puan','12 ay','Aktif'],['Üyelik hediyesi','25 puan','Tek sefer','Aktif'],['Ürün yorumu','5 puan','Aylık 5 kez','Aktif']]],
'Puan Geçmişi':[['ÜYE','İŞLEM','PUAN','TARİH'],[['Mehmet Yılmaz','Sipariş #192614','+40','17 Ağu 2026'],['Ayşe Demir','Hediye çeki','−25','17 Ağu 2026'],['Ali Kaya','Ürün yorumu','+5','16 Ağu 2026']]],
'Pos Kampanyaları':[['KAMPANYA','BANKA','TAKSİT','DURUM'],[['Peşin fiyatına 3 taksit','VakıfBank','3','Aktif'],['6 taksit fırsatı','World','6','Aktif'],['Ticari kart kampanyası','Tüm bankalar','9','Pasif']]],
'Paket Oluşturucu':[['PAKET','ÜRÜN SAYISI','PAKET FİYATI','DURUM'],[['Clio bakım paketi','4','2.490 TL','Aktif'],['Megane filtre seti','3','1.840 TL','Aktif'],['Duster ağır bakım','7','6.950 TL','Taslak']]],
'Satın Alma Limiti':[['KURAL','ÜRÜN/KATEGORİ','LİMİT','DURUM'],[['Motor yağı limiti','Motor Yağları','12 adet','Aktif'],['Kampanyalı ürün','Seçili ürünler','2 adet','Aktif'],['Toptan sipariş','Bayi grubu','100 adet','Pasif']]],
'Hızlı Satın Al':[['KANAL','BUTON METNİ','HEDEF','DURUM'],[['WhatsApp','Hemen Sipariş Ver','0532 ••• •• ••','Aktif'],['Tek tıkla satın al','Şimdi Al','Ödeme sayfası','Aktif'],['Telefonla sipariş','Bizi Arayın','0850 ••• •• ••','Pasif']]],
'Entegrasyonlar':[['ENTEGRASYON','TÜR','SON SENKRONİZASYON','DURUM'],[['Google Merchant Center','Ürün aktarımı','17 Ağu 22:40','Aktif'],['Meta Catalog','Ürün aktarımı','17 Ağu 22:35','Aktif'],['VakıfBank Sanal POS','Ödeme','17 Ağu 22:10','Aktif']]],
'Idea Output':[['ÇIKTI','FORMAT','GÜNCELLEME','DURUM'],[['Ürün XML','XML','Her 30 dakika','Aktif'],['Stok ve fiyat','CSV','Her saat','Aktif'],['Sipariş aktarımı','JSON','Anlık','Aktif']]],
'API':[['ANAHTAR','YETKİ','SON KULLANIM','DURUM'],[['Mağaza API','Okuma / Yazma','17 Ağu 22:44','Aktif'],['Stok entegrasyonu','Ürün / Stok','17 Ağu 22:41','Aktif'],['Raporlama','Salt okunur','17 Ağu 21:58','Aktif']]],
'Kullanıcılar':[['KULLANICI ADI','ROLÜ','E-POSTA','DURUM'],[['magazaadmin','Admin','admin@example.com','Aktif'],['siparisyonetici','Sipariş Yöneticisi','siparis@example.com','Aktif'],['katalogyonetici','Katalog Yöneticisi','katalog@example.com','Aktif'],['destekyonetici','Destek Yöneticisi','destek@example.com','Aktif']]],
'Tasarım Ayarları':[['BÖLÜM','TEMA','SON GÜNCELLEME','DURUM'],[['Aktif tema','Parçanı Bul','16 Ağu 2026','Yayında'],['Mobil görünüm','Duyarlı tasarım','16 Ağu 2026','Aktif'],['Özel CSS','Mağaza özelleştirmeleri','14 Ağu 2026','Aktif']]],
'SMS Ayarları':[['ŞABLON','TETİKLEYİCİ','SON GÖNDERİM','DURUM'],[['Sipariş alındı','Yeni sipariş','17 Ağu 22:35','Aktif'],['Kargoya verildi','Kargo durumu','17 Ağu 21:44','Aktif'],['Şifre yenileme','Kullanıcı talebi','16 Ağu 18:12','Aktif']]],
'İşlem Kuyruğu':[['İŞLEM','TÜR','OLUŞTURULMA','DURUM'],[['Ürün stok senkronizasyonu','Entegrasyon','17 Ağu 22:44','Tamamlandı'],['Toplu fiyat güncelleme','Katalog','17 Ağu 22:40','Çalışıyor'],['Sipariş XML çıktısı','Sipariş','17 Ağu 22:38','Bekliyor']]],
'Yapay Zeka Araçları':[['ARAÇ','KULLANIM ALANI','SON KULLANIM','DURUM'],[['Ürün açıklaması oluştur','Katalog','17 Ağu 2026','Aktif'],['SEO başlığı öner','SEO','16 Ağu 2026','Aktif'],['Görsel arka planı temizle','Ürün görseli','15 Ağu 2026','Aktif']]],
'Uygulamalar':[['UYGULAMA','KATEGORİ','KURULUM','DURUM'],[['Sürat eKargo','Kargo','12 Tem 2026','Kurulu'],['Google Analytics 4','Analiz','04 Haz 2026','Kurulu'],['LiveChatAI','Destek','18 May 2026','Kurulu']]]};
function renderModule(name){let profile=moduleProfiles[name]||[['BAŞLIK','TÜR','SON GÜNCELLEME','DURUM'],[[`${name} ayarı`,'Sistem','17 Ağu 2026','Aktif'],[`${name} kuralı`,'Yönetim','15 Ağu 2026','Aktif'],[`${name} kaydı`,'Standart','12 Ağu 2026','Pasif']]],cols=profile[0],rows=profile[1],head=$('#module-page thead tr');head.innerHTML=cols.map(c=>`<th>${c}</th>`).join('')+'<th></th>';$('#module-body').innerHTML=rows.map((row,ri)=>`<tr data-record="${ri}">${row.map((v,i)=>`<td>${i===0?`<strong>${v}</strong>`:i===row.length-1?`<span class="status ${/pasif|kapalı|hata/i.test(v)?'tükendi':'stokta'}">${v}</span>`:v}</td>`).join('')}<td><div class="row-actions"><button class="more module-record" aria-label="Kaydı aç">✎</button><button class="more danger module-delete" aria-label="Kaydı sil">⌫</button></div></td></tr>`).join('');$('#module-search').value='';renderModuleFilters(name,cols,rows);$$('#module-body tr').forEach((tr,i)=>{tr.querySelector('.module-record').onclick=e=>{e.stopPropagation();openRecord(rows[i],false,cols,tr)};tr.querySelector('.module-delete').onclick=e=>{e.stopPropagation();confirmDelete(rows[i][0],()=>tr.remove())};tr.onclick=()=>openRecord(rows[i],false,cols,tr)});}
function renderModuleFilters(name,cols,rows){let statusValues=[...new Set(rows.map(r=>r[r.length-1]))],dateColumn=cols.find(c=>/TARİH|GÜNCELLEME|OLUŞTURULMA|GÖNDERİM/.test(c));$('#module-filter-grid').innerHTML=`<label>Anahtar kelime<input data-mf="text" placeholder="${name} içinde ara"></label><label>Durum<select data-mf="status"><option value="">Tümü</option>${statusValues.map(v=>`<option>${v}</option>`).join('')}</select></label><label>Kayıt türü<select data-mf="type"><option value="">Tümü</option>${[...new Set(rows.map(r=>r[1]))].map(v=>`<option>${v}</option>`).join('')}</select></label><label>${dateColumn||'Tarih'}<div class="range"><input data-mf="start" type="date"><input data-mf="end" type="date"></div></label><label>Sıralama<select data-mf="sort"><option value="">Varsayılan</option><option value="az">A’dan Z’ye</option><option value="za">Z’den A’ya</option></select></label><label>Kayıt gösterimi<select><option>25 kayıt</option><option>50 kayıt</option><option>100 kayıt</option></select></label>`;$('#module-filter-drawer').classList.remove('open')}
function filterModuleRows(){let q=(($('#module-search')?.value||'')+' '+($('[data-mf="text"]')?.value||'')).trim().toLocaleLowerCase('tr'),status=$('[data-mf="status"]')?.value||'',type=$('[data-mf="type"]')?.value||'',rows=[...$$('#module-body tr')];rows.forEach(row=>{let cells=row.querySelectorAll('td'),txt=row.textContent.toLocaleLowerCase('tr');row.hidden=!!((q&&!txt.includes(q))||(status&&!row.textContent.includes(status))||(type&&cells[1]?.textContent.trim()!==type))});let sort=$('[data-mf="sort"]')?.value;if(sort)rows.sort((a,b)=>(sort==='az'?1:-1)*a.textContent.localeCompare(b.textContent,'tr')).forEach(r=>$('#module-body').append(r))}
let activeRecordRow=null;function openRecord(row=[],isNew=false,cols=[],sourceRow=null){activeRecordRow=sourceRow;let title=isNew?`Yeni ${$('#module-title').textContent} kaydı`:(row[0]||'Kayıt detayı');$('#record-title').textContent=title;$('#record-section').textContent=$('#module-title').textContent.toLocaleUpperCase('tr');let fields=isNew?['Başlık','Tür','Açıklama','Durum']:cols;$('#record-fields').innerHTML=fields.map((c,i)=>`<label>${c}${/DURUM/.test(c)?`<select><option>Aktif</option><option>Pasif</option><option>Taslak</option></select>`:/AÇIKLAMA|İÇERİK/.test(c)?`<textarea rows="5">${row[i]||''}</textarea>`:`<input value="${String(row[i]||'').replaceAll('"','&quot;')}">`}</label>`).join('');$('#record-delete').hidden=isNew;$('#record-modal').classList.add('open')}
$('#module-page .toolbar').insertAdjacentHTML('afterbegin','<button class="outline module-filter-toggle" id="module-filter-toggle">☷ Filtreler <b>⌄</b></button>');$('#module-page .toolbar').insertAdjacentHTML('afterend','<div class="module-filter-drawer" id="module-filter-drawer"><div class="module-filter-grid" id="module-filter-grid"></div><div class="filter-actions"><button class="outline" id="module-filter-clear">Temizle</button><button class="primary" id="module-filter-apply">Ara</button></div></div>');document.body.insertAdjacentHTML('beforeend','<div class="modal" id="record-modal"><div class="modal-box record-box"><div class="modal-head"><div><small id="record-section">KAYIT DETAYI</small><h2 id="record-title">Kayıt</h2></div><button class="record-close">×</button></div><div class="record-fields" id="record-fields"></div><div class="modal-actions"><button class="danger-button" id="record-delete" type="button">Kaydı sil</button><button class="outline record-close">Kapat</button><button class="primary" id="record-save">Değişiklikleri kaydet</button></div></div></div>');
$$('[data-module]').forEach(x=>x.onclick=()=>openModule(x.dataset.module,x));$('#module-add').onclick=()=>openRecord([],true);$('#module-search').oninput=filterModuleRows;$('#module-filter-toggle').onclick=()=>{$('#module-filter-drawer').classList.toggle('open');$('#module-filter-toggle').classList.toggle('active')};$('#module-filter-apply').onclick=()=>{filterModuleRows();$('#module-filter-drawer').classList.remove('open')};$('#module-filter-clear').onclick=()=>{$$('#module-filter-grid input').forEach(x=>x.value='');$$('#module-filter-grid select').forEach(x=>x.selectedIndex=0);$('#module-search').value='';filterModuleRows()};$$('.record-close').forEach(x=>x.onclick=()=>$('#record-modal').classList.remove('open'));$('#record-modal').onclick=e=>{if(e.target.id==='record-modal')e.currentTarget.classList.remove('open')};$('#record-save').onclick=()=>{$('#record-modal').classList.remove('open');toast('Kayıt güncellendi')};$('#record-delete').onclick=()=>{let name=$('#record-title').textContent;confirmDelete(name,()=>{activeRecordRow?.remove();$('#record-modal').classList.remove('open')})};
const recentOrderRow=o=>`<tr><td><strong>#PB-${o.id}</strong></td><td><div class="person"><span>${o.ini}</span><div><strong>${o.name}</strong><small>2 ürün</small></div></div></td><td>${o.date}</td><td><strong>${o.amount}</strong></td><td><span class="status ${slug(o.status)}">${o.status}</span></td><td><button class="more">⋯</button></td></tr>`;
const orderStatuses=['Onay Bekliyor','Onaylandı','Kargoya Verildi','İptal Edildi','Teslim Edildi','Tedarik Sürecinde','Hazırlanıyor','Ödeme Bekleniyor','İade Edildi','Kişisel Sipariş Durumu 1','Kişisel Sipariş Durumu 2','Kişisel Sipariş Durumu 3'];orders.forEach(o=>o.status=({'Kargoda':'Kargoya Verildi','Tamamlandı':'Teslim Edildi','Ödeme Bekliyor':'Ödeme Bekleniyor','Ödeme Hatası':'İptal Edildi'}[o.status]||o.status));const orderRow=o=>`<tr data-order-id="${o.id}"><td><input type="checkbox" aria-label="${o.id} numaralı siparişi seç"></td><td><button class="order-id">${o.id}</button></td><td><span class="ref-no">${o.ref}</span></td><td><div class="order-person"><strong>${o.name}</strong><small>${o.email}</small></div></td><td><label class="order-status-field" data-status="${o.status}"><i></i><select class="order-status-select" data-id="${o.id}" aria-label="${o.id} sipariş durumu">${orderStatuses.map(s=>`<option${s===o.status?' selected':''}>${s}</option>`).join('')}</select><span>⋮</span></label></td><td>${o.payment}</td><td>${o.date}</td><td><strong>${o.amount}</strong></td><td><button class="more">⋯</button></td></tr>`;
let activeOrderStatus='';
function renderOrders(f=activeOrderStatus){activeOrderStatus=f;let q=($('#order-search')?.value||'').toLocaleLowerCase('tr'),pay=$('#payment-filter')?.value||'',id=$('#filter-id')?.value||'',name=($('#filter-name')?.value||'').toLocaleLowerCase('tr'),filterStatus=$('#filter-status')?.value||'',min=+($('#filter-min')?.value||0),max=+($('#filter-max')?.value||0),list=orders.filter(x=>{let amount=Number(x.amount.replaceAll('.','').replace(',','.').replace(/[^0-9.]/g,''));return(!f||x.status===f)&&(!filterStatus||x.status===filterStatus)&&(!pay||x.payment===pay)&&(!id||x.id.includes(id))&&(!name||x.name.toLocaleLowerCase('tr').includes(name))&&(!min||amount>=min)&&(!max||amount<=max)&&(x.name+x.email+x.ref+x.id).toLocaleLowerCase('tr').includes(q)});$('#orders-body').innerHTML=list.map(orderRow).join('')||'<tr><td colspan="9" class="empty-row">Aramanızla eşleşen sipariş bulunamadı.</td></tr>';$('#order-count').textContent=`${list.length} sipariş gösteriliyor`;$('#recent-orders').innerHTML=orders.slice(0,4).map(recentOrderRow).join('')}
$('#orders-body').addEventListener('change',e=>{let select=e.target.closest('.order-status-select');if(!select)return;let order=orders.find(o=>o.id===select.dataset.id);if(!order)return;order.status=select.value;select.closest('.order-status-field').dataset.status=select.value;toast(`Sipariş ${order.id}: ${select.value}`)});function renderProducts(){let q=$('#product-search').value.toLocaleLowerCase('tr'),c=$('#product-category').value,s=$('#product-status').value,brand=$('#product-brand-filter')?.value||'',active=$('#product-active-filter')?.value||'',id=$('#product-filter-id')?.value||'',code=($('#product-code-filter')?.value||'').toLocaleLowerCase('tr'),min=+($('#product-min-price')?.value||0),max=+($('#product-max-price')?.value||0),list=products.filter(p=>(p.name+p.code+p.brand).toLocaleLowerCase('tr').includes(q)&&(!c||p.category===c)&&(!s||stock(p.stock)===s)&&(!brand||p.brand===brand)&&(!active||(p.active===false?'Pasif':'Aktif')===active)&&(!id||String(p.id).includes(id))&&(!code||p.code.toLocaleLowerCase('tr').includes(code))&&(!min||p.price>=min)&&(!max||p.price<=max));$('#product-count').textContent=`${list.length} ürün gösteriliyor`;$('#products-body').innerHTML=list.map(p=>`<tr class="product-row" data-id="${p.id}"><td><input type="checkbox" aria-label="${p.name} ürününü seç"></td><td><span class="product-thumb">▧</span></td><td><div class="product-name-cell"><strong>${p.name}</strong><small>SKU: ${p.code}</small></div></td><td>${p.brand}</td><td>${p.category}</td><td><strong>${p.stock}</strong></td><td><span class="status ${p.active===false?'tükendi':'stokta'}">${p.active===false?'Pasif':'Aktif'}</span></td><td><span class="seo-percent">%${p.seo?86:54}</span></td><td><strong>${money(p.price/1.2)}</strong></td><td><div class="row-actions"><button class="more edit" data-id="${p.id}" title="Düzenle">✎</button><button class="more danger delete-product" data-id="${p.id}" title="Sil">⌫</button></div></td></tr>`).join('')||'<tr><td colspan="10" class="empty-row">Aramanızla eşleşen ürün bulunamadı.</td></tr>';$$('.product-row').forEach(x=>x.onclick=e=>{if(!e.target.closest('button,input'))openProduct(products.find(p=>p.id===+x.dataset.id))});$$('.edit').forEach(x=>x.onclick=()=>openProduct(products.find(p=>p.id===+x.dataset.id)));$$('.delete-product').forEach(x=>x.onclick=()=>{let p=products.find(p=>p.id===+x.dataset.id);confirmDelete(p.name,()=>{products.splice(products.indexOf(p),1);renderProducts()})})}
function renderCustomers(){let q=$('#customer-search').value.toLocaleLowerCase('tr');$('#customers-body').innerHTML=customers.filter(c=>c.join('').toLocaleLowerCase('tr').includes(q)).map(c=>`<tr><td><div class="person"><span>${c[1]}</span><strong>${c[0]}</strong></div></td><td>${c[2]}<br><small>${c[3]}</small></td><td><strong>${c[4]}</strong></td><td><strong>${c[5]}</strong></td><td>${c[6]}</td><td><button class="more">⋯</button></td></tr>`).join('')}
function renderCategories(){$('#category-grid').innerHTML=categories.map((c,i)=>`<article><span class="cat-icon">${c[0]}</span><div><h3>${c[1]}</h3><p>${c[2]} ürün</p></div><button class="more danger delete-category" data-index="${i}" title="Sil">⌫</button></article>`).join('');$$('.delete-category').forEach(x=>x.onclick=()=>{let c=categories[+x.dataset.index];confirmDelete(c[1],()=>{categories.splice(+x.dataset.index,1);renderCategories()})})}
function openProduct(p){sessionStorage.setItem('parcanibul-open-product',p?.id||'new');$('#modal-title').textContent=p?p.name:'Yeni ürün ekle';$('#product-id').value=p?.id||'';$('#product-name').value=p?.name||'';$('#product-code').value=p?.code||'';$('#product-cat').value=p?.category||'Motor Malzemeleri';$('#product-price').value=p?.price||'';$('#product-stock').value=p?.stock??'';$('#product-barcode').value=p?.barcode||p?.code||'';$('#product-brand').value=p?.brand||brands?.[0]||'';$('#product-tax').value=p?.tax||20;$('#product-discount').value=p?.discount||0;$('#product-active').checked=p?.active!==false;$('#product-seo').value=p?.seo||p?.name||'';$('#product-description').value=p?.description||'';$('#product-seo-description').value=p?.seoDescription||'';$('#product-unit').value=p?.unit||'Adet';$('#product-variant').value=p?.variant||'Varyant yok';$('#product-category-tags').innerHTML=p?`<span>${p.category}<button type="button">×</button></span>`:'';$('#modal-delete-product').hidden=!p;$('#product-modal').classList.add('open')}
function closeProduct(){sessionStorage.removeItem('parcanibul-open-product');$('#product-modal').classList.remove('open')}$$('[data-open-product]').forEach(x=>x.onclick=()=>openProduct());$$('.modal-close').forEach(x=>x.onclick=closeProduct);$('#product-modal').onclick=e=>{if(e.target.id==='product-modal')closeProduct()};
const productButton=t=>[...$$('#product-modal button')].find(x=>x.textContent.trim().includes(t));
productButton('Ürünü Kopyala').onclick=()=>{let source=products.find(p=>p.id===+$('#product-id').value);if(!source)return toast('Önce kayıtlı bir ürün seçin');let copy={...source,id:Date.now(),name:source.name+' - Kopya',code:source.code+'-K'};products.unshift(copy);renderProducts();openProduct(copy);toast('Ürün kopyalandı')};
productButton('Sitede Görüntüle').onclick=()=>{let name=encodeURIComponent($('#product-name').value);window.open(`index.html?urun=${name}`,'_blank')};
productButton('Analiz Et').onclick=()=>{let name=$('#product-name').value,hasCode=$('#product-code').value.length>3,hasSeo=$('#product-seo').value.length>20,score=55+(name.length>35?15:0)+(hasCode?15:0)+(hasSeo?15:0);$('.seo-score b').textContent=`${Math.round(score/14)} / 7 kriter başarılı`;$('.seo-score i').textContent=`%${score}`;$('.seo-score').classList.add('analyzed');toast('Ürün analizi tamamlandı')};
productButton('Düzenle').onclick=()=>{$('#product-seo').focus();$('#product-seo').scrollIntoView({behavior:'smooth',block:'center'});toast('SEO alanları düzenlemeye açıldı')};
function chooseProductImage(){let input=document.createElement('input');input.type='file';input.accept='image/*';input.onchange=()=>{let file=input.files[0];if(!file)return;let reader=new FileReader();reader.onload=()=>{let cover=$('.product-image-cover');cover.style.backgroundImage=`url(${reader.result})`;cover.style.backgroundSize='cover';cover.style.backgroundPosition='center';cover.querySelector('span').textContent='';toast('Ürün resmi eklendi')};reader.readAsDataURL(file)};input.click()}
$('.add-product-image').onclick=chooseProductImage;$('.product-image-cover button').onclick=chooseProductImage;
productButton('Varyant Ekle').onclick=()=>{let select=$('#product-variant');select.value='Araç Modeli';select.focus();toast('Varyant alanı açıldı')};
$$('.product-side-column .editor-section-head button').forEach(btn=>{if(btn.textContent.trim()==='+')btn.onclick=()=>{let section=btn.closest('.editor-card'),isBrand=section.querySelector('#product-brand'),name=prompt(isBrand?'Yeni marka adı':'Yeni kategori adı');if(!name)return;if(isBrand){brands.unshift(name);$('#product-brand').insertAdjacentHTML('afterbegin',`<option selected>${name}</option>`)}else{categories.push(['◇',name,0]);$('#product-cat').insertAdjacentHTML('afterbegin',`<option selected>${name}</option>`);$('#product-category-tags').insertAdjacentHTML('beforeend',`<span>${name}<button type="button">×</button></span>`)}toast(isBrand?'Marka eklendi':'Kategori eklendi')}});
$('.editor-card .editor-section-head button').onclick??=()=>toast('Fiyat ayarları açıldı');
$('#product-category-tags').onclick=e=>{if(e.target.tagName==='BUTTON'){e.target.closest('span').remove();toast('Kategori seçimi kaldırıldı')}};
$('#product-form').onsubmit=e=>{e.preventDefault();let id=+$('#product-id').value,data={name:$('#product-name').value,description:$('#product-description').value,code:$('#product-code').value,barcode:$('#product-barcode').value,brand:$('#product-brand').value,category:$('#product-cat').value,price:+$('#product-price').value,stock:+$('#product-stock').value,tax:+$('#product-tax').value,discount:+$('#product-discount').value,active:$('#product-active').checked,seo:$('#product-seo').value,seoDescription:$('#product-seo-description').value,unit:$('#product-unit').value,variant:$('#product-variant').value};id?Object.assign(products.find(p=>p.id===id),data):products.unshift({id:Date.now(),...data});renderProducts();closeProduct();toast(id?'Ürün güncellendi':'Yeni ürün eklendi');page('products')};
function toast(t){$('#toast').textContent=t+' ✓';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function confirmDelete(name,onConfirm){if(confirm(`“${name}” kaydını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`)){onConfirm();toast('Kayıt silindi')}}
$('#product-search').oninput=renderProducts;$('#product-category').onchange=renderProducts;$('#product-status').onchange=renderProducts;$('#customer-search').oninput=renderCustomers;$('#order-search').oninput=()=>renderOrders();$('#filter-toggle').onclick=()=>{$('#filter-drawer').classList.toggle('open');$('#filter-toggle').classList.toggle('active')};$('#apply-filter').onclick=()=>{renderOrders();$('#filter-drawer').classList.remove('open');$('#filter-toggle').classList.remove('active')};$('#clear-filter').onclick=()=>{$$('#filter-drawer input').forEach(x=>x.value='');$$('#filter-drawer select').forEach(x=>x.selectedIndex=0);renderOrders();$('#filter-drawer').classList.remove('open');$('#filter-toggle').classList.remove('active')};$$('#order-tabs button').forEach(x=>x.onclick=()=>{$$('#order-tabs button').forEach(b=>b.classList.remove('active'));x.classList.add('active');renderOrders(x.dataset.status)});$('#add-category').onclick=()=>{let n=prompt('Kategori adı');if(n){categories.push(['◇',n,0]);renderCategories();toast('Kategori eklendi')}};
const key='parcanibul-settings',set=JSON.parse(localStorage.getItem(key)||'{}');$('#installment').value=set.installmentText||$('#installment').value;$('#default-desi').value=set.defaultDesi||1;$('#aras-rate').value=set.shippingRates?.aras??65;$('#surat-rate').value=set.shippingRates?.surat??70;$('#yurtici-rate').value=set.shippingRates?.yurtici??75;$('#settings-form').onsubmit=e=>{e.preventDefault();localStorage.setItem(key,JSON.stringify({installmentText:$('#installment').value,defaultDesi:+$('#default-desi').value,shippingRates:{aras:+$('#aras-rate').value,surat:+$('#surat-rate').value,yurtici:+$('#yurtici-rate').value}}));$('#saved').style.display='inline';toast('Ayarlar kaydedildi')};

// IdeaSoft benzeri, aynı sayfada açılan kullanışlı mağaza ayarları.
const usefulSettings=[
 {id:'store',icon:'⚙',title:'Ek Ayarlar',description:'Site temel ayarlarınızı yönetin.',fields:[['Mağaza adı','storeName','text','Parçanı Bul'],['Site adresi','siteUrl','url','https://parcanibul.com'],['Destek e-postası','supportEmail','email','destek@parcanibul.com'],['Müşteri hizmetleri telefonu','supportPhone','tel',''],['Varsayılan dil','language','select','Türkçe|English|Deutsch'],['Saat dilimi','timezone','select','Europe/Istanbul|Europe/London|Europe/Berlin']]},
 {id:'seo',icon:'⌕',title:'SEO ve GEO Ayarları',description:'Arama motoru ve yapay zekâ görünürlüğünü yönetin.',fields:[['Site başlığı','seoTitle','text','Parçanı Bul | Oto Yedek Parça'],['Meta açıklaması','seoDescription','textarea','Renault ve Dacia araçlar için güvenilir yedek parça.'],['Arama motoru indekslemesi','searchIndex','toggle','true'],['Yapay zekâ araçlarına görünürlük','aiVisibility','toggle','true'],['Google doğrulama kodu','googleVerify','text',''],['Sosyal paylaşım görseli','socialImage','url','']]},
 {id:'payment',icon:'▣',title:'Ödeme Ayarları',description:'Ödeme yöntemlerini, sanal POS ve tahsilat bilgilerini yönetin.',fields:[['Kredi kartı','creditCard','toggle','false'],['Havale / EFT','bankTransfer','toggle','false'],['Kapıda ödeme','cashOnDelivery','toggle','false'],['Test modu','paymentTestMode','toggle','true'],['Sanal POS / ödeme sağlayıcısı','paymentProvider','select','Seçiniz|iyzico|PayTR|ParamPOS|Garanti BBVA Sanal POS|Akbank Sanal POS|Yapı Kredi Sanal POS|Diğer'],['Üye işyeri / mağaza numarası','merchantId','text',''],['API anahtarı','paymentApiKey','password',''],['Gizli anahtar','paymentSecret','password',''],['Terminal / POS numarası','terminalId','text',''],['Başarılı ödeme dönüş adresi','paymentSuccessUrl','url',''],['Başarısız ödeme dönüş adresi','paymentFailureUrl','url',''],['İzin verilen maksimum taksit','maxInstallment','number',''],['Minimum sipariş tutarı (TL)','minimumOrder','number',''],['Ödeme bekleme süresi (saat)','paymentTimeout','number',''],['Havale alıcı / firma adı','bankAccountName','text',''],['Banka adı','bankName','text',''],['IBAN','bankIban','text',''],['Havale indirim oranı (%)','transferDiscount','number',''],['Kapıda ödeme hizmet bedeli (TL)','cashOnDeliveryFee','number',''],['Ödeme sayfası bilgilendirme metni','paymentNotice','textarea','']]},
 {id:'company',icon:'▥',title:'Tanımlamalar',description:'Kurumsal ve fatura bilgilerinizi düzenleyin.',fields:[['Firma unvanı','companyName','text',''],['Vergi dairesi','taxOffice','text',''],['Vergi numarası','taxNumber','text',''],['MERSİS numarası','mersis','text',''],['Firma adresi','companyAddress','textarea',''],['Satış sözleşmesi e-postası','contractEmail','email','']]},
 {id:'currency',icon:'₺',title:'Döviz Kurları',description:'Ürün fiyatlarında kullanılacak kurları yönetin.',fields:[['Ana para birimi','baseCurrency','select','TRY|USD|EUR'],['USD satış kuru','usdRate','number','40.50'],['EUR satış kuru','eurRate','number','47.20'],['Kurları otomatik güncelle','autoCurrency','toggle','false'],['Fiyat yuvarlama','roundPrices','select','Yuvarlama yok|1 TL|5 TL|10 TL'],['Kur farkı marjı (%)','currencyMargin','number','0']]},
 {id:'registration',icon:'♙',title:'Üye Kayıt Formu',description:'Müşteri kayıt alanlarını ve zorunlulukları yönetin.',fields:[['Telefon alanı zorunlu','phoneRequired','toggle','true'],['TC kimlik alanını göster','identityVisible','toggle','false'],['Doğum tarihi alanını göster','birthdayVisible','toggle','false'],['E-posta doğrulaması','emailVerification','toggle','true'],['KVKK onayı zorunlu','privacyRequired','toggle','true'],['Yeni üye grubu','newMemberGroup','select','Bireysel Müşteriler|Servisler|Toptan Bayiler']]},
 {id:'analytics',icon:'⌁',title:'Pazarlama ve Analiz Araçları',description:'Ölçüm ve reklam hesaplarınızı bağlayın.',fields:[['Google Analytics ölçüm kimliği','gaId','text',''],['Google Tag Manager kimliği','gtmId','text',''],['Meta Pixel kimliği','metaPixel','text',''],['Google Ads dönüşüm kimliği','googleAds','text',''],['Pazarlama çerezleri','marketingCookies','toggle','false'],['Dönüşüm takibi','conversionTracking','toggle','true']]}
];
const settingsRoot=$('#settings');
function settingsField(field,values){const [label,name,type,initial]=field,value=values[name]??initial;if(type==='toggle')return `<label class="setting-switch"><span><b>${label}</b><small>${value==='true'||value===true?'Etkin':'Kapalı'}</small></span><input name="${name}" type="checkbox" ${value==='true'||value===true?'checked':''}></label>`;if(type==='textarea')return `<label>${label}<textarea name="${name}" rows="4">${value||''}</textarea></label>`;if(type==='select')return `<label>${label}<select name="${name}">${initial.split('|').map(option=>`<option ${option===value?'selected':''}>${option}</option>`).join('')}</select></label>`;return `<label>${label}<input name="${name}" type="${type}" value="${value??''}" ${type==='number'?'step="0.01"':''}></label>`}
function renderPaymentSettings(){const all=JSON.parse(localStorage.getItem('parcanibul-useful-settings')||'{}'),data=all.payment||{},banks=data.bankAccounts||[];settingsRoot.innerHTML=`<div class="settings-detail-head"><button class="outline" id="settings-back">← Genel Ayarlar</button><div><small>GENEL AYARLAR</small><h1>Ödeme Ayarları</h1><p>POS hesaplarını ve müşterilerinize sunacağınız ödeme yöntemlerini yönetin.</p></div></div><form id="payment-settings-form" class="payment-config"><section class="card payment-section"><div class="payment-section-head"><div><span>▣</span><div><h2>POS Yönetimi</h2><p>Ödeme sağlayıcısından aldığınız kurulum bilgilerini girin.</p></div></div><label class="mini-switch">Aktif <input name="creditCard" type="checkbox" ${data.creditCard?'checked':''}></label></div><div class="useful-settings-grid"><label>Ödeme sağlayıcısı<select name="paymentProvider"><option>Seçiniz</option>${['iyzico','PayTR','Paratika','Akbank','Garanti BBVA','QNB Finansbank','Halkbank','İş Bankası','Vakıfbank','Yapı Kredi','Diğer'].map(x=>`<option ${data.paymentProvider===x?'selected':''}>${x}</option>`).join('')}</select></label><label>POS ortamı<select name="paymentEnvironment"><option ${data.paymentEnvironment==='Test'?'selected':''}>Test</option><option ${data.paymentEnvironment==='Canlı'?'selected':''}>Canlı</option></select></label><label>Üye işyeri / mağaza numarası<input name="merchantId" value="${data.merchantId||''}"></label><label>Terminal / POS numarası<input name="terminalId" value="${data.terminalId||''}"></label><label>API anahtarı<input name="paymentApiKey" type="password" value="${data.paymentApiKey||''}"></label><label>Gizli anahtar<input name="paymentSecret" type="password" value="${data.paymentSecret||''}"></label><label>Başarılı ödeme dönüş adresi<input name="paymentSuccessUrl" type="url" value="${data.paymentSuccessUrl||''}"></label><label>Başarısız ödeme dönüş adresi<input name="paymentFailureUrl" type="url" value="${data.paymentFailureUrl||''}"></label><label>Maksimum taksit<input name="maxInstallment" type="number" value="${data.maxInstallment||''}"></label><label>Minimum sipariş tutarı (TL)<input name="minimumOrder" type="number" value="${data.minimumOrder||''}"></label></div></section><section class="card payment-section"><div class="payment-section-head"><div><span>↔</span><div><h2>Havale ve EFT</h2><p>Müşterilerin ödeme yapabileceği banka hesaplarını ekleyin.</p></div></div><label class="mini-switch">Aktif <input name="bankTransfer" type="checkbox" ${data.bankTransfer?'checked':''}></label></div><div id="payment-bank-list" class="payment-repeat-list">${banks.map((b,i)=>paymentBankRow(b,i)).join('')}</div><button type="button" class="outline" id="add-payment-bank">＋ Banka hesabı ekle</button></section><section class="card payment-section"><div class="payment-section-head"><div><span>⌂</span><div><h2>Kapıda Ödeme</h2><p>Nakit ve kredi kartı seçeneklerini kargo firmalarına göre tanımlayın.</p></div></div><label class="mini-switch">Aktif <input name="cashOnDelivery" type="checkbox" ${data.cashOnDelivery?'checked':''}></label></div><div class="useful-settings-grid"><label>Ödeme şekli<select name="codType"><option ${data.codType==='Nakit'?'selected':''}>Nakit</option><option ${data.codType==='Kredi Kartı'?'selected':''}>Kredi Kartı</option><option ${data.codType==='Nakit ve Kredi Kartı'?'selected':''}>Nakit ve Kredi Kartı</option></select></label><label>Kargo firması<select name="codCarrier"><option>Seçiniz</option>${['Aras Kargo','Sürat Kargo','Yurtiçi Kargo','MNG Kargo','PTT Kargo','UPS'].map(x=>`<option ${data.codCarrier===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Hizmet bedeli (TL)<input name="cashOnDeliveryFee" type="number" value="${data.cashOnDeliveryFee||''}"></label><label>Maksimum sipariş tutarı (TL)<input name="codMaximum" type="number" value="${data.codMaximum||''}"></label></div></section><section class="card payment-section"><div class="payment-section-head"><div><span>↕</span><div><h2>Ödeme Sistemi Sıralaması</h2><p>Ön yüzde gösterilecek ödeme sırasını belirleyin.</p></div></div></div><div class="payment-order">${['Kredi Kartı','Havale / EFT','Kapıda Ödeme Nakit','Kapıda Ödeme Kredi Kartı','iyzico ile Öde','Alışveriş Kredisi'].map((x,i)=>`<label><span>☷</span>${x}<input name="order_${i}" type="number" min="1" value="${data['order_'+i]||i+1}"></label>`).join('')}</div></section><div class="payment-settings-note"><b>Yayına hazırlık notu</b><span>Gerçek API anahtarları, canlı site bağlanırken tarayıcı yerine güvenli sunucuda saklanacaktır.</span></div><div class="settings-savebar payment-savebar"><button type="button" class="outline" id="settings-cancel">Vazgeç</button><button class="primary">Değişiklikleri kaydet</button></div></form>`;$('#settings-back').onclick=$('#settings-cancel').onclick=()=>{sessionStorage.removeItem('parcanibul-open-setting');renderUsefulSettings()};$('#add-payment-bank').onclick=()=>$('#payment-bank-list').insertAdjacentHTML('beforeend',paymentBankRow({},Date.now()));$('#payment-bank-list').onclick=e=>{if(e.target.matches('.remove-payment-bank'))e.target.closest('.payment-bank-row').remove()};$('#payment-settings-form').onsubmit=e=>{e.preventDefault();const form=e.currentTarget,saved={};new FormData(form).forEach((v,k)=>saved[k]=v);['creditCard','bankTransfer','cashOnDelivery'].forEach(k=>saved[k]=form.elements[k].checked);saved.bankAccounts=[...form.querySelectorAll('.payment-bank-row')].map(row=>({bank:row.querySelector('[data-bank]').value,title:row.querySelector('[data-title]').value,iban:row.querySelector('[data-iban]').value,branch:row.querySelector('[data-branch]').value}));all.payment=saved;localStorage.setItem('parcanibul-useful-settings',JSON.stringify(all));toast('Ödeme ayarları kaydedildi')}}
function paymentBankRow(bank={},index){return `<div class="payment-bank-row"><label>Banka<select data-bank><option>Seçiniz</option>${['Akbank','Garanti BBVA','Halkbank','İş Bankası','QNB Finansbank','Vakıfbank','Yapı Kredi','Ziraat Bankası','Diğer'].map(x=>`<option ${bank.bank===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Hesap sahibi<input data-title value="${bank.title||''}"></label><label>IBAN<input data-iban value="${bank.iban||''}" placeholder="TR__ ____ ____ ____ ____ ____ __"></label><label>Şube / hesap no<input data-branch value="${bank.branch||''}"></label><button type="button" class="remove-payment-bank" aria-label="Banka hesabını sil">×</button></div>`}
function renderUsefulSettings(openId){if(openId==='payment'){renderPaymentSettings();return}const all=JSON.parse(localStorage.getItem('parcanibul-useful-settings')||'{}'),active=usefulSettings.find(x=>x.id===openId);settingsRoot.innerHTML=active?`<div class="settings-detail-head"><button class="outline" id="settings-back">← Genel Ayarlar</button><div><small>GENEL AYARLAR</small><h1>${active.title}</h1><p>${active.description}</p></div></div><form class="card useful-settings-form" id="useful-settings-form"><div class="useful-form-title"><span>${active.icon}</span><div><h2>${active.title}</h2><p>Değişiklikler bu tarayıcıda saklanır ve panel genelinde kullanılır.</p></div></div><div class="useful-settings-grid">${active.fields.map(f=>settingsField(f,all[active.id]||{})).join('')}</div><div class="settings-savebar"><button type="button" class="outline" id="settings-cancel">Vazgeç</button><button class="primary">Değişiklikleri kaydet</button></div></form>`:`<div class="page-title"><div><small>AYARLAR</small><h1>Genel Ayarlar</h1><p>Mağazanızın temel çalışma, satış ve görünürlük ayarlarını yönetin.</p></div></div><div class="useful-settings-list">${usefulSettings.map(x=>`<button class="card useful-setting-card" data-setting="${x.id}"><span>${x.icon}</span><div><h2>${x.title}</h2><p>${x.description}</p></div><b>›</b></button>`).join('')}</div>`;if(!active){$$('[data-setting]').forEach(button=>button.onclick=()=>{sessionStorage.setItem('parcanibul-open-setting',button.dataset.setting);renderUsefulSettings(button.dataset.setting)})}else{$('#settings-back').onclick=$('#settings-cancel').onclick=()=>{sessionStorage.removeItem('parcanibul-open-setting');renderUsefulSettings()};$$('.setting-switch input').forEach(input=>input.onchange=()=>input.closest('label').querySelector('small').textContent=input.checked?'Etkin':'Kapalı');$('#useful-settings-form').onsubmit=e=>{e.preventDefault();const data={};new FormData(e.currentTarget).forEach((value,name)=>data[name]=value);active.fields.filter(f=>f[2]==='toggle').forEach(f=>data[f[1]]=e.currentTarget.elements[f[1]].checked);all[active.id]=data;localStorage.setItem('parcanibul-useful-settings',JSON.stringify(all));toast(`${active.title} kaydedildi`);sessionStorage.removeItem('parcanibul-open-setting');renderUsefulSettings()}}}
const paymentProviderProfiles={'iyzico':[['API Key','apiKey','password'],['Secret Key','secretKey','password'],['Webhook adresi','webhookUrl','url'],['Minimum taksit tutarı','minimumInstallment','number'],['Otomatik geri ödeme','autoRefund','select','Pasif|Aktif'],['iyzico ile öde','checkoutForm','select','Pasif|Aktif']],'PayTR':[['Mağaza numarası (Merchant ID)','merchantId','text'],['Mağaza anahtarı (Merchant Key)','merchantKey','password'],['Mağaza salt değeri (Merchant Salt)','merchantSalt','password'],['Bildirim adresi','callbackUrl','url'],['Maksimum taksit','maxInstallment','number'],['Test modu','testMode','select','Aktif|Pasif']],'Paratika':[['Üye işyeri numarası','merchantId','text'],['API kullanıcı adı','apiUser','text'],['API şifresi','apiPassword','password'],['Terminal / POS numarası','terminalId','text'],['3D Secure','secure3d','select','Zorunlu|İsteğe bağlı|Kapalı'],['Maksimum taksit','maxInstallment','number']],'Akbank':[['Mağaza numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['API kullanıcı adı','apiUser','text'],['API şifresi','apiPassword','password'],['3D Store Key','storeKey','password']],'Garanti BBVA':[['Üye işyeri numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['Provizyon kullanıcı adı','provisionUser','text'],['Provizyon şifresi','provisionPassword','password'],['3D Store Key','storeKey','password'],['GarantiPay','walletStatus','select','Pasif|Aktif']],'QNB Finansbank':[['Üye işyeri numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['Kullanıcı kodu','apiUser','text'],['API şifresi','apiPassword','password'],['3D Store Key','storeKey','password']],'Halkbank':[['Mağaza numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['API kullanıcı adı','apiUser','text'],['API şifresi','apiPassword','password'],['3D Store Key','storeKey','password']],'İş Bankası':[['Üye işyeri numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['API kullanıcı adı','apiUser','text'],['API şifresi','apiPassword','password'],['3D Store Key','storeKey','password']],'Vakıfbank':[['Üye işyeri numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['Kullanıcı adı','apiUser','text'],['Şifre','apiPassword','password'],['POS anahtarı','storeKey','password']],'Yapı Kredi':[['Üye işyeri numarası','merchantId','text'],['Terminal numarası','terminalId','text'],['POSNET ID','posnetId','text'],['Şifre','apiPassword','password'],['3D anahtarı','storeKey','password']],'Diğer':[['Sağlayıcı adı','customProviderName','text'],['Üye işyeri numarası','merchantId','text'],['API anahtarı','apiKey','password'],['Gizli anahtar','secretKey','password'],['Servis adresi','serviceUrl','url'],['Bildirim adresi','callbackUrl','url']]};
function providerInput(field,values){const [label,name,type,options]=field,value=values[name]||'';return `<label>${label}${type==='select'?`<select name="provider_${name}">${options.split('|').map(x=>`<option ${x===value?'selected':''}>${x}</option>`).join('')}</select>`:`<input name="provider_${name}" type="${type}" value="${value}">`}</label>`}
function providerFields(provider,values={}){if(!provider||provider==='Seçiniz')return `<div class="provider-empty"><b>Ödeme sağlayıcısı seçin</b><span>Seçtiğiniz sağlayıcıya ait bağlantı alanları burada açılacaktır.</span></div>`;return `<div class="provider-fields-title"><b>${provider} bağlantı bilgileri</b><span>Bilgileri ödeme sağlayıcınızın yönetim panelinden temin edebilirsiniz.</span></div>${(paymentProviderProfiles[provider]||paymentProviderProfiles.Diğer).map(f=>providerInput(f,values)).join('')}`}
const renderPaymentSettingsBase=renderPaymentSettings;
renderPaymentSettings=function(){renderPaymentSettingsBase();const form=$('#payment-settings-form'),grid=form.querySelector('.payment-section .useful-settings-grid'),stored=JSON.parse(localStorage.getItem('parcanibul-useful-settings')||'{}').payment||{},drafts={...(stored.providerConfigs||{})},providers=['iyzico','PayTR','Paratika','Akbank','Garanti BBVA','QNB Finansbank','Halkbank','İş Bankası','Vakıfbank','Yapı Kredi','Diğer'];grid.innerHTML=`<label>Ödeme sağlayıcısı<select name="paymentProvider" id="payment-provider"><option>Seçiniz</option>${providers.map(x=>`<option ${stored.paymentProvider===x?'selected':''}>${x}</option>`).join('')}</select></label><label>POS ortamı<select name="paymentEnvironment"><option ${stored.paymentEnvironment==='Test'?'selected':''}>Test</option><option ${stored.paymentEnvironment==='Canlı'?'selected':''}>Canlı</option></select></label><div class="provider-specific-fields" id="provider-specific-fields">${providerFields(stored.paymentProvider,drafts[stored.paymentProvider]||{})}</div>`;const select=$('#payment-provider'),box=$('#provider-specific-fields');let current=select.value;const collect=()=>{if(!current||current==='Seçiniz')return;const values={};box.querySelectorAll('[name^="provider_"]').forEach(input=>values[input.name.replace('provider_','')]=input.value);drafts[current]=values};select.onchange=()=>{collect();current=select.value;box.innerHTML=providerFields(current,drafts[current]||{})};const baseSubmit=form.onsubmit;form.onsubmit=e=>{collect();baseSubmit(e);const all=JSON.parse(localStorage.getItem('parcanibul-useful-settings')||'{}');all.payment={...(all.payment||{}),providerConfigs:drafts};localStorage.setItem('parcanibul-useful-settings',JSON.stringify(all))}}
renderUsefulSettings(sessionStorage.getItem('parcanibul-open-setting'));
// Ön yüz devreye alındığında index.html aynı yapıdan ayar okuyabilir.
window.getParcaniBulSettings=()=>JSON.parse(localStorage.getItem('parcanibul-useful-settings')||'{}');

function printDocumentHtml(type,order,item){const customer=order.name||'',address=order.address||'Adres bilgisi girilmedi',phone=order.phone||'Telefon bilgisi girilmedi',title={order:'Sipariş Detayı',shipping:'Kargo Gönderi Formu',invoice:'Satış Faturası',preinfo:'Ön Bilgilendirme Formu',contract:'Mesafeli Satış Sözleşmesi'}[type]||'Belge',rows=type==='shipping'?`<section class="label"><h2>ALICI</h2><strong>${customer}</strong><p>${address}</p><p>${phone}</p><hr><b>Sipariş: #${order.id}</b><p>Referans: ${order.ref}</p></section>`:type==='preinfo'||type==='contract'?`<h2>${title}</h2><p><b>Alıcı:</b> ${customer}</p><p><b>Sipariş:</b> #${order.id}</p><p>Bu belge; ürün, ödeme, teslimat ve cayma koşulları hakkında müşteriyi bilgilendirmek amacıyla hazırlanmıştır. Canlı siteye geçişte onaylı sözleşme metni burada yer alacaktır.</p><h3>Sipariş konusu ürün</h3><p>${item.name} — ${order.amount}</p>`:`<div class="meta"><span><b>Sipariş No</b>#${order.id}</span><span><b>Referans</b>${order.ref}</span><span><b>Tarih</b>${order.date}</span></div><div class="columns"><section><h3>${type==='invoice'?'Fatura Alıcısı':'Müşteri'}</h3><b>${customer}</b><p>${order.email||''}</p><p>${phone}</p><p>${address}</p></section><section><h3>${type==='invoice'?'Satıcı':'Ödeme ve Durum'}</h3>${type==='invoice'?'<b>Parçanı Bul</b><p>Firma bilgileri Genel Ayarlar → Tanımlamalar bölümünden alınacaktır.</p>':`<p>${order.payment}</p><p>${order.status}</p>`}</section></div><table><thead><tr><th>Ürün</th><th>Stok kodu</th><th>Adet</th><th>Tutar</th></tr></thead><tbody><tr><td>${item.name}</td><td>${item.code}</td><td>1</td><td>${order.amount}</td></tr></tbody></table><div class="totals"><span>Ara toplam <b>${order.amount}</b></span><span>KDV <b>Dahil</b></span><span>Genel toplam <b>${order.amount}</b></span></div>`;return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${title} #${order.id}</title><style>*{box-sizing:border-box}body{margin:0;padding:34px;font:14px Arial;color:#182027}header{display:flex;justify-content:space-between;align-items:end;border-bottom:3px solid #4324e7;padding-bottom:18px;margin-bottom:26px}h1{margin:0;font-size:25px}header b{color:#4324e7;font-size:20px}.meta,.columns{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:18px 0}.meta span,.columns section{padding:14px;border:1px solid #dce2e8;border-radius:8px}.meta b{display:block;color:#73808a;font-size:10px;margin-bottom:5px}.columns{grid-template-columns:1fr 1fr}.columns p{margin:7px 0;color:#53616a}table{width:100%;border-collapse:collapse;margin-top:22px}th,td{padding:12px;border:1px solid #dce2e8;text-align:left}th{background:#f1f4f8;font-size:11px}.totals{width:330px;margin:18px 0 0 auto}.totals span{display:flex;justify-content:space-between;padding:9px;border-bottom:1px solid #ddd}.totals span:last-child{background:#eef3ff;color:#244eb7}.label{width:560px;margin:30px auto;padding:35px;border:3px solid #17212a}.label h2{font-size:12px;letter-spacing:2px}.label strong{font-size:26px}.label p{font-size:17px;line-height:1.5}@media print{body{padding:10px}}</style></head><body><header><div><small>PARÇANI BUL</small><h1>${title}</h1></div><b>#${order.id}</b></header>${rows}</body></html>`}
function openOrderPrint(type,order){const item=orderDetailItem(order);let modal=$('#print-preview-modal');if(!modal){document.body.insertAdjacentHTML('beforeend','<div class="print-preview-modal" id="print-preview-modal"><div class="print-preview-box"><div class="print-preview-head"><b id="print-preview-title">Belge önizleme</b><div><button class="outline" id="close-print-preview">Kapat</button><button class="primary" id="run-print">Yazdır</button></div></div><iframe id="print-preview-frame" title="Yazdırma önizlemesi"></iframe></div></div>');modal=$('#print-preview-modal');$('#close-print-preview').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')}}const labels={order:'Sipariş Detayı',shipping:'Kargo Gönderi Formu',invoice:'Fatura',preinfo:'Ön Bilgilendirme Formu',contract:'Satış Sözleşmesi'};$('#print-preview-title').textContent=`${labels[type]} · #${order.id}`;const frame=$('#print-preview-frame');frame.srcdoc=printDocumentHtml(type,order,item);$('#run-print').onclick=()=>{frame.contentWindow.focus();frame.contentWindow.print()};modal.classList.add('open')}
const openOrderDetailWithPrint=openOrderDetail;
openOrderDetail=function(order){openOrderDetailWithPrint(order);const buttons=[...$('#order-detail-view').querySelectorAll('[data-print]')];const types=['order','shipping','invoice','preinfo','contract'];buttons.forEach((button,index)=>{button.dataset.print=types[index];button.onclick=()=>openOrderPrint(types[index],order)})};
// Açık sipariş kaydı, sipariş detay alanı DOM'a eklendikten sonra dosyanın
// sonundaki geri yükleme adımında açılır. Burada erken açmak panel
// başlangıcını durdurduğu için ürün, sipariş ve kargo listeleri boş kalıyordu.

// Mail ve SMS iletişim ayarları
$('#mail-settings').innerHTML=`<div class="page-title"><div><small>AYARLAR</small><h1>Mail Yönetimi</h1><p>SMTP bağlantısını, gönderici kimliğini ve otomatik e-posta ayarlarını yönetin.</p></div></div><form class="communication-settings" id="mail-settings-form"><section class="card communication-card"><div class="communication-head"><span>✉</span><div><h2>SMTP Yapılandırması</h2><p>E-posta servis sağlayıcınızdan aldığınız bilgileri girin.</p></div><label class="mini-switch">Aktif <input name="active" type="checkbox"></label></div><div class="useful-settings-grid"><label>Servis sağlayıcısı<select name="provider"><option>Özel SMTP</option><option>Gmail</option><option>Microsoft 365</option><option>Yandex</option><option>Amazon SES</option><option>SendGrid</option></select></label><label>Sunucu (Host)<input name="host" placeholder="smtp.example.com"></label><label>Port<input name="port" type="number" value="587"></label><label>Şifreleme<select name="encryption"><option>STARTTLS</option><option>SSL/TLS</option><option>Yok</option></select></label><label>Kullanıcı adı<input name="username" autocomplete="off"></label><label>Şifre / uygulama şifresi<input name="password" type="password" autocomplete="new-password"></label><label>Gönderen adı<input name="senderName" value="Parçanı Bul"></label><label>Gönderen e-posta<input name="senderEmail" type="email"></label><label>Yanıt adresi<input name="replyTo" type="email"></label><label>Saatlik gönderim limiti<input name="hourlyLimit" type="number"></label></div></section><section class="card communication-card"><div class="communication-head"><span>✓</span><div><h2>Otomatik E-postalar</h2><p>Sipariş hareketlerinde gönderilecek bildirimleri seçin.</p></div></div><div class="notification-switches">${[['orderCreated','Sipariş alındı'],['paymentReceived','Ödeme alındı'],['orderPrepared','Sipariş hazırlanıyor'],['orderShipped','Kargoya verildi'],['orderDelivered','Teslim edildi'],['passwordReset','Şifre yenileme']].map(x=>`<label class="setting-switch"><span><b>${x[1]}</b><small>Kapalı</small></span><input name="${x[0]}" type="checkbox"></label>`).join('')}</div></section><section class="card communication-card test-communication"><h2>Test e-postası</h2><label>Alıcı e-posta<input name="testEmail" type="email" placeholder="ornek@site.com"></label><button type="button" class="outline" id="send-test-mail">Test gönder</button></section><div class="payment-settings-note"><b>Yayına hazırlık notu</b><span>SMTP şifresi canlı sistemde tarayıcıda değil, güvenli sunucuda saklanacaktır.</span></div><div class="settings-savebar communication-save"><button type="reset" class="outline">Vazgeç</button><button class="primary">Değişiklikleri kaydet</button></div></form>`;
document.querySelector('main .content').insertAdjacentHTML('beforeend',`<section class="page" id="sms-settings"><div class="page-title"><div><small>AYARLAR</small><h1>SMS Ayarları</h1><p>SMS sağlayıcısını, gönderici başlığını ve otomatik mesajları yönetin.</p></div></div><form class="communication-settings" id="sms-settings-form"><section class="card communication-card"><div class="communication-head"><span>☏</span><div><h2>SMS Servis Bağlantısı</h2><p>Operatörünüzden aldığınız API bilgilerini girin.</p></div><label class="mini-switch">Aktif <input name="active" type="checkbox"></label></div><div class="useful-settings-grid"><label>SMS sağlayıcısı<select name="provider"><option>Seçiniz</option><option>Netgsm</option><option>İleti Merkezi</option><option>Mutlucell</option><option>Verimor</option><option>Twilio</option><option>Diğer</option></select></label><label>Gönderici başlığı<input name="sender" maxlength="11" placeholder="PARCANIBUL"></label><label>API kullanıcı adı / hesap ID<input name="apiUser"></label><label>API şifresi / token<input name="apiPassword" type="password"></label><label>API anahtarı<input name="apiKey" type="password"></label><label>Servis adresi<input name="serviceUrl" type="url"></label></div></section><section class="card communication-card"><div class="communication-head"><span>≡</span><div><h2>Otomatik SMS Şablonları</h2><p>{siparis_no}, {ad_soyad} ve {kargo_kodu} değişkenlerini kullanabilirsiniz.</p></div></div><div class="message-templates"><label><span><b>Sipariş alındı</b><input name="orderSmsActive" type="checkbox"></span><textarea name="orderSms" rows="3">Sayın {ad_soyad}, #{siparis_no} numaralı siparişiniz alınmıştır.</textarea></label><label><span><b>Kargoya verildi</b><input name="shippingSmsActive" type="checkbox"></span><textarea name="shippingSms" rows="3">#{siparis_no} numaralı siparişiniz kargoya verilmiştir. Takip: {kargo_kodu}</textarea></label><label><span><b>Teslim edildi</b><input name="deliverySmsActive" type="checkbox"></span><textarea name="deliverySms" rows="3">#{siparis_no} numaralı siparişiniz teslim edilmiştir.</textarea></label><label><span><b>Şifre yenileme</b><input name="passwordSmsActive" type="checkbox"></span><textarea name="passwordSms" rows="3">Parçanı Bul doğrulama kodunuz: {kod}</textarea></label></div></section><section class="card communication-card test-communication"><h2>Test SMS'i</h2><label>Telefon numarası<input name="testPhone" type="tel" placeholder="05__ ___ __ __"></label><label>Test mesajı<input name="testMessage" value="Parçanı Bul SMS bağlantı testidir."></label><button type="button" class="outline" id="send-test-sms">Test gönder</button></section><div class="payment-settings-note"><b>Yayına hazırlık notu</b><span>Gerçek SMS gönderimi, sağlayıcı hesabı ve güvenli sunucu bağlantısı eklendiğinde aktif olacaktır.</span></div><div class="settings-savebar communication-save"><button type="reset" class="outline">Vazgeç</button><button class="primary">Değişiklikleri kaydet</button></div></form></section>`);
function loadCommunicationForm(formId,key){const form=$(formId),saved=JSON.parse(localStorage.getItem(key)||'{}');Object.entries(saved).forEach(([name,value])=>{const field=form.elements[name];if(field)field.type==='checkbox'?field.checked=!!value:field.value=value});form.querySelectorAll('.setting-switch input').forEach(input=>{const state=()=>input.closest('label').querySelector('small').textContent=input.checked?'Etkin':'Kapalı';input.onchange=state;state()});form.onsubmit=e=>{e.preventDefault();const data={};new FormData(form).forEach((value,name)=>data[name]=value);[...form.elements].filter(x=>x.type==='checkbox').forEach(x=>data[x.name]=x.checked);localStorage.setItem(key,JSON.stringify(data));toast(`${formId.includes('sms')?'SMS':'Mail'} ayarları kaydedildi`)}}
loadCommunicationForm('#mail-settings-form','parcanibul-mail-settings');loadCommunicationForm('#sms-settings-form','parcanibul-sms-settings');
$('#send-test-mail').onclick=()=>{const form=$('#mail-settings-form');toast(form.elements.host.value&&form.elements.testEmail.value?'Test e-postası gönderim için hazır':'Sunucu ve alıcı e-posta bilgilerini girin')};$('#send-test-sms').onclick=()=>{const form=$('#sms-settings-form');toast(form.elements.provider.value!=='Seçiniz'&&form.elements.testPhone.value?'Test SMS gönderim için hazır':'Sağlayıcı ve telefon numarasını girin')};
const openModuleCommunication=openModule;openModule=function(name,button){if(name==='SMS Ayarları'){page('sms-settings');$('.breadcrumb').textContent='SMS Ayarları';$$('[data-module]').forEach(x=>x.classList.toggle('active',x===button));return}openModuleCommunication(name,button)};
document.querySelector('main .content').insertAdjacentHTML('beforeend',`<section class="page" id="job-queue"><div class="page-title"><div><small>SİSTEM</small><h1>İşlem Kuyruğu</h1><p>Arka planda çalışan e-posta, SMS, ürün ve rapor işlemlerini takip edin.</p></div><button class="outline" id="refresh-queue">↻ Yenile</button></div><div class="queue-stats" id="queue-stats"></div><article class="card queue-panel"><div class="queue-tools"><label>Durum<select id="queue-status-filter"><option value="">Tümü</option><option>Bekliyor</option><option>Çalışıyor</option><option>Tamamlandı</option><option>Hatalı</option><option>İptal Edildi</option></select></label><label>İşlem türü<select id="queue-type-filter"><option value="">Tümü</option><option>E-posta</option><option>SMS</option><option>Ürün</option><option>Rapor</option><option>Entegrasyon</option></select></label><label class="queue-search">Ara<input id="queue-search" placeholder="İşlem veya kayıt numarası"></label><button class="outline" id="clear-completed-jobs">Tamamlananları temizle</button></div><div class="scroll"><table class="queue-table"><thead><tr><th>İŞLEM NO</th><th>İŞLEM</th><th>TÜR</th><th>OLUŞTURULMA</th><th>İLERLEME</th><th>DURUM</th><th>DENEME</th><th></th></tr></thead><tbody id="queue-body"></tbody></table></div></article></section>`);
let queueJobs=JSON.parse(localStorage.getItem('parcanibul-job-queue')||'null')||[{id:'JOB-1048',name:'Sipariş onay e-postası · #192614',type:'E-posta',created:'18 Ağu 01:12',progress:100,status:'Tamamlandı',attempt:1},{id:'JOB-1047',name:'Kargo SMS bildirimi · #192612',type:'SMS',created:'18 Ağu 01:10',progress:62,status:'Çalışıyor',attempt:1},{id:'JOB-1046',name:'Ürün stok güncellemesi · 2400805',type:'Ürün',created:'18 Ağu 01:05',progress:0,status:'Bekliyor',attempt:0},{id:'JOB-1045',name:'Günlük satış raporu',type:'Rapor',created:'18 Ağu 00:50',progress:0,status:'Hatalı',attempt:3},{id:'JOB-1044',name:'Pazaryeri fiyat aktarımı',type:'Entegrasyon',created:'18 Ağu 00:42',progress:100,status:'Tamamlandı',attempt:1}];
function saveQueue(){localStorage.setItem('parcanibul-job-queue',JSON.stringify(queueJobs))}function renderQueue(){const status=$('#queue-status-filter').value,type=$('#queue-type-filter').value,q=$('#queue-search').value.toLocaleLowerCase('tr'),visible=queueJobs.filter(job=>(!status||job.status===status)&&(!type||job.type===type)&&(!q||`${job.id} ${job.name}`.toLocaleLowerCase('tr').includes(q)));const counts={Bekliyor:0,Çalışıyor:0,Tamamlandı:0,Hatalı:0};queueJobs.forEach(j=>{if(counts[j.status]!=null)counts[j.status]++});$('#queue-stats').innerHTML=Object.entries(counts).map(([name,count])=>`<button data-queue-status="${name}"><span>${name==='Bekliyor'?'◷':name==='Çalışıyor'?'↻':name==='Tamamlandı'?'✓':'!'}</span><div><b>${count}</b><small>${name}</small></div></button>`).join('');$('#queue-body').innerHTML=visible.length?visible.map(job=>`<tr data-job="${job.id}"><td><b>${job.id}</b></td><td>${job.name}</td><td>${job.type}</td><td>${job.created}</td><td><div class="queue-progress"><i style="width:${job.progress}%"></i></div><small>%${job.progress}</small></td><td><span class="queue-status" data-status="${job.status}">${job.status}</span></td><td>${job.attempt}/3</td><td><div class="row-actions">${job.status==='Hatalı'||job.status==='İptal Edildi'?'<button class="more retry-job" title="Yeniden dene">↻</button>':''}${job.status==='Bekliyor'||job.status==='Çalışıyor'?'<button class="more cancel-job" title="İptal et">×</button>':''}<button class="more delete-job" title="Sil">⌫</button></div></td></tr>`).join(''):'<tr><td colspan="8" class="empty-row">Bu filtreye uygun işlem bulunamadı.</td></tr>';$$('[data-queue-status]').forEach(button=>button.onclick=()=>{$('#queue-status-filter').value=button.dataset.queueStatus;renderQueue()});$$('.retry-job').forEach(button=>button.onclick=()=>{const job=queueJobs.find(x=>x.id===button.closest('tr').dataset.job);job.status='Bekliyor';job.progress=0;job.attempt=Math.min(job.attempt+1,3);saveQueue();renderQueue();toast('İşlem yeniden kuyruğa alındı')});$$('.cancel-job').forEach(button=>button.onclick=()=>{const job=queueJobs.find(x=>x.id===button.closest('tr').dataset.job);job.status='İptal Edildi';saveQueue();renderQueue();toast('İşlem iptal edildi')});$$('.delete-job').forEach(button=>button.onclick=()=>{queueJobs=queueJobs.filter(x=>x.id!==button.closest('tr').dataset.job);saveQueue();renderQueue()})}
['#queue-status-filter','#queue-type-filter'].forEach(selector=>$(selector).onchange=renderQueue);$('#queue-search').oninput=renderQueue;$('#refresh-queue').onclick=()=>{renderQueue();toast('İşlem kuyruğu yenilendi')};$('#clear-completed-jobs').onclick=()=>{queueJobs=queueJobs.filter(job=>job.status!=='Tamamlandı');saveQueue();renderQueue();toast('Tamamlanan işlemler temizlendi')};renderQueue();
const openModuleWithQueue=openModule;openModule=function(name,button){if(name==='İşlem Kuyruğu'){page('job-queue');$('.breadcrumb').textContent='İşlem Kuyruğu';$$('[data-module]').forEach(x=>x.classList.toggle('active',x===button));return}openModuleWithQueue(name,button)};

$('#analytics').insertAdjacentHTML('beforeend',`<div class="reports-config" id="reports-config" hidden><div class="report-config-grid"><article class="card report-config-card" data-report="product"><div class="report-config-head"><span>◇</span><div><h2>Ürün Raporları</h2><p>Fiyat, kategori, marka, stok, ziyaret ve maliyet raporları.</p></div></div><div class="report-fields"><label>Rapor türü<select><option>Ürün Raporu</option><option>Kategori Bazlı Satılan Ürünler</option><option>Marka Bazlı Satılan Ürünler</option><option>Ürün Maliyet Analizi</option><option>Stok Raporu</option><option>Ürün Ziyaret Raporu</option></select></label><label>Kategori<select><option>Tüm kategoriler</option>${categories.map(c=>`<option>${c[1]}</option>`).join('')}</select></label><label>Marka<select><option>Tüm markalar</option>${brands.map(b=>`<option>${b}</option>`).join('')}</select></label><label>Tarih aralığı<div><input type="date"><input type="date"></div></label></div><button class="primary create-report">Raporu Oluştur</button></article><article class="card report-config-card" data-report="member"><div class="report-config-head"><span>♙</span><div><h2>Üye Raporları</h2><p>Üye bilgileri ve satın alınan ürünleri raporlayın.</p></div></div><div class="report-fields"><label>Rapor türü<select><option>Genel Üye Raporu</option><option>Üye Satın Alma Raporu</option><option>Üye Bazlı Ürün Raporu</option><option>Yeni Üyeler Raporu</option></select></label><label>Üye grubu<select><option>Tüm gruplar</option><option>Bireysel Müşteriler</option><option>Servisler</option><option>Toptan Bayiler</option></select></label><label>Tarih aralığı<div><input type="date"><input type="date"></div></label></div><button class="primary create-report">Raporu Oluştur</button></article><article class="card report-config-card" data-report="order"><div class="report-config-head"><span>▣</span><div><h2>Sipariş Raporları</h2><p>Siparişleri ödeme türü ve durumuna göre raporlayın.</p></div></div><div class="report-fields"><label>Ödeme türü<select><option>Tümü</option><option>Kredi Kartı</option><option>Havale / EFT</option><option>Kapıda Ödeme</option></select></label><label>Sipariş durumu<select><option>Tümü</option>${orderStatuses.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Tarih aralığı<div><input type="date"><input type="date"></div></label></div><button class="primary create-report">Raporu Oluştur</button></article><article class="card report-config-card" data-report="payment"><div class="report-config-head"><span>₺</span><div><h2>Ödeme Raporları</h2><p>Ödemeleri işlem ve sonuç durumuna göre raporlayın.</p></div></div><div class="report-fields"><label>Ödeme durumu<select><option>Tümü</option><option>Başarılı</option><option>Bekliyor</option><option>Başarısız</option><option>İade Edildi</option></select></label><label>Ödeme sağlayıcısı<select><option>Tümü</option><option>iyzico</option><option>PayTR</option><option>Paratika</option><option>Banka POS</option></select></label><label>Tarih aralığı<div><input type="date"><input type="date"></div></label></div><button class="primary create-report">Raporu Oluştur</button></article><article class="card report-config-card" data-report="other"><div class="report-config-head"><span>≡</span><div><h2>Diğer Raporlar</h2><p>Stoksuz ürünler ve ürün haber listelerini görüntüleyin.</p></div></div><div class="report-fields"><label>Rapor türü<select><option>Stokta Olmayan Ürünler</option><option>Ürün Haber Listesi Raporu</option><option>Haber Mail Raporu</option><option>Düşük Stok Raporu</option></select></label><label>Tarih aralığı<div><input type="date"><input type="date"></div></label></div><button class="primary create-report">Raporu Oluştur</button></article><article class="card report-config-card" data-report="price"><div class="report-config-head"><span>↕</span><div><h2>Fiyat Listesi</h2><p>Kategori, marka ve para birimine göre fiyat listesi oluşturun.</p></div></div><div class="report-fields"><label>Kategori<select><option>Tüm kategoriler</option>${categories.map(c=>`<option>${c[1]}</option>`).join('')}</select></label><label>Marka<select><option>Tüm markalar</option>${brands.map(b=>`<option>${b}</option>`).join('')}</select></label><label>Fiyat türü<select><option>Satış Fiyatı</option><option>Alış Fiyatı</option><option>İndirimli Fiyat</option></select></label><label>Döviz kuru<select><option>TRY</option><option>USD</option><option>EUR</option></select></label><label class="inline-report-check"><input type="checkbox" checked> Stokta olmayanları göster</label></div><button class="primary create-report">Raporu Oluştur</button></article></div><article class="card generated-report" id="generated-report" hidden><div class="card-head"><div><h2 id="generated-report-title">Rapor sonucu</h2><p id="generated-report-description"></p></div><button class="outline" id="export-generated-report">↓ CSV indir</button></div><div class="scroll"><table><thead><tr id="generated-report-head"></tr></thead><tbody id="generated-report-body"></tbody></table></div></article></div>`);
const analyticsModeReportsBase=renderAnalyticsMode;renderAnalyticsMode=function(name='Raporlar'){analyticsModeReportsBase(name);const reports=name==='Raporlar';$('#reports-config').hidden=!reports;$('#analytics .report-ranges').hidden=reports;$('#analytics .analytics-stats').hidden=reports;$('#analytics .analytics-grid').hidden=reports;$('#analytics .report-tabs').hidden=reports;$('#analytics .table-card').hidden=reports};
let lastReportCsv='';$$('.create-report').forEach(button=>button.onclick=()=>{const card=button.closest('.report-config-card'),type=card.dataset.report,title=card.querySelector('h2').textContent,values=[...card.querySelectorAll('select')].map(x=>x.value),columns={product:['ÜRÜN','KATEGORİ','MARKA','STOK','FİYAT'],member:['ÜYE','GRUP','SİPARİŞ','TOPLAM','KAYIT TARİHİ'],order:['SİPARİŞ','MÜŞTERİ','ÖDEME','DURUM','TOPLAM'],payment:['İŞLEM','SİPARİŞ','SAĞLAYICI','DURUM','TUTAR'],other:['KAYIT','AÇIKLAMA','TARİH','DURUM'],price:['ÜRÜN','STOK KODU','MARKA','KATEGORİ','FİYAT']}[type],rows=type==='product'||type==='price'?products.slice(0,8).map(p=>type==='price'?[p.name,p.code,p.brand,p.category,money(p.price)]:[p.name,p.category,p.brand,p.stock,money(p.price)]):type==='member'?customers.map(c=>[c[0],'Bireysel Müşteriler',c[4],c[5],c[6]]):type==='order'?orders.map(o=>['#'+o.id,o.name,o.payment,o.status,o.amount]):type==='payment'?orders.map(o=>['PAY-'+o.id,'#'+o.id,values[1]==='Tümü'?'Banka POS':values[1],/Hata|Bekliyor/.test(o.status)?'Bekliyor':'Başarılı',o.amount]):[['STK-001','Stokta olmayan ürünler','18 Ağu 2026','Hazır'],['STK-002','Düşük stoklu ürünler','18 Ağu 2026','Hazır']];$('#generated-report').hidden=false;$('#generated-report-title').textContent=title;$('#generated-report-description').textContent=values.filter(Boolean).join(' · ');$('#generated-report-head').innerHTML=columns.map(x=>`<th>${x}</th>`).join('');$('#generated-report-body').innerHTML=rows.map(row=>`<tr>${row.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('');lastReportCsv=[columns,...rows].map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(';')).join('\n');$('#generated-report').scrollIntoView({behavior:'smooth'});toast('Rapor oluşturuldu')});$('#export-generated-report').onclick=()=>{const blob=new Blob(['\ufeff'+lastReportCsv],{type:'text/csv;charset=utf-8'}),link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='parcanibul-rapor.csv';link.click();URL.revokeObjectURL(link.href)};
$('#product-filter-toggle').onclick=()=>{$('#product-filter-drawer').classList.toggle('open');$('#product-filter-toggle').classList.toggle('active')};$('#apply-product-filter').onclick=()=>{renderProducts();$('#product-filter-drawer').classList.remove('open')};$('#clear-product-filter').onclick=()=>{$$('#product-filter-drawer input').forEach(x=>x.value='');$$('#product-filter-drawer select').forEach(x=>x.selectedIndex=0);renderProducts();$('#product-filter-drawer').classList.remove('open')};$('#product-active-filter').onchange=renderProducts;$('#product-min-price').oninput=renderProducts;$('#product-max-price').oninput=renderProducts;$('#modal-delete-product').onclick=()=>{let p=products.find(p=>p.id===+$('#product-id').value);if(p)confirmDelete(p.name,()=>{products.splice(products.indexOf(p),1);closeProduct();renderProducts()})};
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();$('#global-search').focus()}if(e.key==='Escape')closeProduct()});
const dashboardStats=[['TOPLAM SATIŞ TUTARI','184.620,80 TL','Bu ay · %12,5 artış'],['TOPLAM SİPARİŞ SAYISI','326','Bu ay · %8,2 artış'],['ONAY BEKLEYEN SİPARİŞ','12','Bugün'],['YENİ ÜYE','24','Bu ay · %5,4 artış']];$$('#dashboard .stats article').forEach((card,i)=>{card.querySelector('.stat-title').innerHTML=dashboardStats[i][0]+(i!==2?'<span class="trend">↗</span>':'');card.querySelector('.stat-value').innerHTML=`<div><strong>${dashboardStats[i][1]}</strong><p>${dashboardStats[i][2]}</p></div>`});$('#dashboard .welcome h1').textContent='Yönetim Paneli';$('#dashboard .welcome small').textContent='PARÇANI BUL';$('#dashboard .welcome p').textContent='Mağazanızın güncel performansı ve operasyon özeti.';
const carriers=JSON.parse(localStorage.getItem('parcanibul-carriers')||'[]'),regions=['Marmara','Ege','Akdeniz','İç Anadolu','Karadeniz','Doğu Anadolu','Güneydoğu Anadolu'];
$('#analytics .page-title').insertAdjacentHTML('afterend','<article class="card ai-report-builder" id="ai-report-builder"><div class="ai-report-icon">✦</div><div class="ai-report-content"><div><small>YAPAY ZEKA DESTEKLİ</small><h2>Akıllı Rapor Oluşturucu</h2><p>İstediğiniz raporu doğal bir cümleyle tarif edin; uygun tablo ve özeti hazırlayalım.</p></div><label>Ne raporlamak istiyorsunuz?<div class="ai-report-input"><textarea id="ai-report-prompt" rows="3" placeholder="Örn: Son 30 günde en çok sepete eklenen 10 ürünü raporla"></textarea><button class="primary" id="generate-ai-report" disabled>✦ Raporu Oluştur</button></div></label><div class="ai-report-suggestions"><button>Son 7 günün satış özeti</button><button>En çok görüntülenen ürünler</button><button>Sepeti terk eden ziyaretçiler</button></div><div class="ai-report-result" id="ai-report-result"></div></div></article>');
const analyticsModes={'Sipariş İstatistikleri':['Sipariş İstatistikleri','Sipariş adetlerini, gelirleri, ödeme ve durum dağılımlarını inceleyin.',['TOPLAM SİPARİŞ','ONAYLANAN SİPARİŞ','ORTALAMA SİPARİŞ TUTARI']],'Ziyaret İstatistikleri':['Ziyaret İstatistikleri','Trafik kaynakları, ziyaretçiler ve dönüşüm performansını inceleyin.',['TOPLAM ZİYARET','TEKİL ZİYARETÇİ','DÖNÜŞÜM ORANI']],'Ürün İstatistikleri':['Ürün İstatistikleri','Ürün görüntülenme, sepete eklenme ve satış performansını inceleyin.',['ÜRÜN GÖRÜNTÜLEME','SEPETE EKLEME','SATILAN ÜRÜN']],'Raporlar':['Raporlar','Yapay zekâ destekli özel raporlar oluşturun veya hazır raporları görüntüleyin.',['TOPLAM GELİR','SİPARİŞ ADEDİ','ORTALAMA SİPARİŞ TUTARI']]};
function renderAnalyticsMode(name='Raporlar'){let mode=analyticsModes[name]||analyticsModes.Raporlar;$('#analytics .page-title h1').textContent=mode[0];$('#analytics .page-title p').textContent=mode[1];$$('#analytics .analytics-stats article small').forEach((x,i)=>x.textContent=mode[2][i]);$('#ai-report-builder').hidden=name!=='Raporlar';$('.breadcrumb').textContent=name}
$('#ai-report-prompt').oninput=e=>$('#generate-ai-report').disabled=!e.target.value.trim();$$('.ai-report-suggestions button').forEach(x=>x.onclick=()=>{$('#ai-report-prompt').value=x.textContent;$('#generate-ai-report').disabled=false});$('#generate-ai-report').onclick=()=>{let prompt=$('#ai-report-prompt').value.trim();$('#ai-report-result').innerHTML=`<div class="ai-result-head"><strong>✦ Rapor hazırlandı</strong><button class="outline">↓ Dışa aktar</button></div><p><b>${prompt}</b> isteğine göre son dönem verileri analiz edildi.</p><div class="ai-result-grid"><span><small>İncelenen kayıt</small><b>2.184</b></span><span><small>Tespit edilen eğilim</small><b>+%12,4</b></span><span><small>Önerilen aksiyon</small><b>3 öneri</b></span></div>`;toast('Akıllı rapor oluşturuldu')};
$('#product-brand').innerHTML=brands.map(b=>`<option>${b}</option>`).join('');
function renderBrands(q=''){let list=brands.filter(x=>x.toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr')));$('#brand-grid').innerHTML=list.map((x,i)=>`<article><span>${x.slice(0,2).toUpperCase()}</span><div><b>${x}</b><small>${products.filter(p=>p.brand===x).length||Math.max(1,28-i)} ürünle eşleşti</small></div><button class="more danger delete-brand" data-name="${x}" title="Sil">⌫</button></article>`).join('');$$('.delete-brand').forEach(x=>x.onclick=()=>{let name=x.dataset.name;confirmDelete(name,()=>{brands.splice(brands.indexOf(name),1);renderBrands($('#brand-search').value);$('#product-brand').innerHTML=brands.map(b=>`<option>${b}</option>`).join('')})})}
// Yeni Mail ekranı eski bağlantı kodundan önce oluşturulduğu için kaldırılan
// kimliklere görünmez uyumluluk elemanları sağla.
if(!$('#mail-form'))document.body.insertAdjacentHTML('beforeend','<form id="mail-form" hidden></form><button id="test-mail" type="button" hidden></button>');
$('#carrier-editor').innerHTML=`<div class="card-head"><div><small>KARGO FİRMASI</small><h2 id="carrier-editor-title">Yeni kargo firması</h2></div><button class="more" id="close-carrier-editor">×</button></div><section class="carrier-form-section"><h3>Kargo Tanımlamaları</h3><div class="settings-grid"><label>Kargo Adı *<input id="carrier-name"></label><label>Ödeme Tipi<select id="carrier-payment-type"><option>Gönderici Ödemeli</option><option>Alıcı Ödemeli</option></select></label><label>Kargo Sağlayıcısı *<select id="carrier-provider"><option>Yurtiçi Kargo</option><option>Aras Kargo</option><option>Sürat Kargo</option><option>MNG Kargo</option><option>PTT Kargo</option><option>UPS</option><option>DHL Kargo</option><option>HepsiJet</option></select></label><label>Sıra No<input id="carrier-order" type="number" min="1" value="1"></label></div></section><section class="carrier-form-section"><h3>Fiyat Ayarları</h3><div class="settings-grid three"><label>Sabit Fiyat<div class="money-input"><span>₺</span><input id="carrier-fixed-price" type="number" min="0" value="0"></div></label><label>Ücretsiz Kargo<div class="money-input"><span>₺</span><input id="carrier-free-shipping" type="number" min="0" value="0"></div></label><label>Ücretsiz Kargo Desi Limiti<input id="carrier-free-desi-limit" type="number" min="0" value="0"></label></div></section><section class="carrier-form-section"><div class="editor-section-head"><div><h3>Desi Bazlı Fiyat Ayarları</h3></div><label class="inline-check"><input id="carrier-region-specific" type="checkbox" checked> Bölge Özelinde</label></div><div class="carrier-regions">${regions.map(r=>`<button type="button">${r} ›</button>`).join('')}</div><div class="carrier-desi-list" id="carrier-desi-rows"></div><button type="button" class="outline" id="add-carrier-desi">＋ Desi aralığı ekle</button><label class="plus-desi">+1 desi tutarı <div class="money-input"><span>₺</span><input id="carrier-plus-one" type="number" min="0" value="0"></div></label></section><section class="carrier-form-section carrier-status"><h3>Durumu</h3><label class="switch-label"><input id="carrier-active" type="checkbox"> Aktif</label></section><input id="carrier-visible-name" type="hidden"><input id="carrier-price-type" type="hidden" value="Desi Bazlı"><input id="carrier-price" type="hidden"><input id="carrier-free-limit" type="hidden"><input id="carrier-delivery" type="hidden" value=""><div class="form-buttons"><button class="danger-button" id="delete-carrier">Sil</button><button class="outline" id="cancel-carrier">Vazgeç</button><button class="primary" id="save-shipping">Kaydet</button></div>`;
let activeCarrier=null;function renderCarriers(){let q=($('#shipping-search')?.value||'').toLocaleLowerCase('tr'),status=$('#shipping-status')?.value||'',type=$('#shipping-price-type')?.value||'';$('#carrier-list').innerHTML=carriers.filter(c=>c.name.toLocaleLowerCase('tr').includes(q)&&(!status||(c.active?'Aktif':'Pasif')===status)&&(!type||c.type===type)).map(c=>`<tr><td><div class="person"><span class="carrier-logo">${c.name.slice(0,2).toUpperCase()}</span><div><strong>${c.name}</strong><small>${c.provider||''}</small></div></div></td><td>${c.paymentType||'Gönderici Ödemeli'}</td><td><strong>${money(c.fixedPrice||0)}</strong></td><td>${money(c.freeShipping||0)}</td><td>${c.desi?.length||0} desi aralığı</td><td><span class="status ${c.active?'stokta':'tükendi'}">${c.active?'Aktif':'Pasif'}</span></td><td><div class="row-actions"><button class="more edit-carrier" data-name="${c.name}" title="Düzenle">✎</button><button class="more danger remove-carrier" data-name="${c.name}" title="Sil">⌫</button></div></td></tr>`).join('')||'<tr><td colspan="7" class="empty-row">Tanımlı kargo firması bulunmuyor. Kargo firması eklemek için yukarıdaki düğmeyi kullanın.</td></tr>';$$('.edit-carrier').forEach(x=>x.onclick=()=>openCarrier(carriers.find(c=>c.name===x.dataset.name)));$$('.remove-carrier').forEach(x=>x.onclick=()=>{let c=carriers.find(c=>c.name===x.dataset.name);confirmDelete(c.name,()=>{carriers.splice(carriers.indexOf(c),1);renderCarriers()})})}
function openCarrier(c=null){activeCarrier=c;$('#carrier-editor-title').textContent=c?'Kargo firması düzenle':'Yeni kargo firması';$('#carrier-name').value=c?.name||'';$('#carrier-visible-name').value=c?.name||'';$('#carrier-price-type').value=c?.type||'Sabit Ücret';$('#carrier-price').value=c?.price||'';$('#carrier-free-limit').value=c?.limit||'';$('#carrier-delivery').value=c?.delivery||'1–3 iş günü';$('#carrier-active').checked=c?.active??true;$('#delete-carrier').hidden=!c;$('#carrier-editor').classList.add('open');$('#carrier-editor').scrollIntoView({behavior:'smooth',block:'start'})}
renderCarriers();renderBrands();const topSales=[['Megane 2-II Bagaj Kablo Geçiş Körüğü',20,8100],['Duster 2-II Jogger Ateşleme Bobini 1.0 Tce',3,6105],['Clio 2-II Symbol Arka 3. Stop Lambası',2,2225],['Megane 3-III Fluence Viraj Rotu Z Rot',2,520],['Laguna 3-III Ön Helezon',2,5070],['Clio 2-II Çamurluk Sinyali',2,230],['Clio 3-III Modus Viraj Rotu',2,2710],['Scenic 2-II Arka Fren Diski',2,8130],['Laguna 3-III Ön Amortisör',2,10170],['Clio 2-II Kapı İç Açma Kolu',2,260]];$('#top-products').innerHTML=topSales.map((p,i)=>`<tr><td><strong>${i+1}</strong></td><td>${p[0]}</td><td>${p[1]} adet</td><td><strong>${money(p[2])}</strong></td><td><span class="trend">↗ %100</span></td></tr>`).join('');$$('.report-ranges button').forEach(x=>x.onclick=()=>{$$('.report-ranges button').forEach(b=>b.classList.remove('active'));x.classList.add('active')});$('#brand-search').oninput=e=>renderBrands(e.target.value);$('#scan-brands').onclick=()=>toast('28 marka ürünlerle eşleştirildi');$('#add-brand').onclick=()=>{let n=prompt('Marka adı');if(n){brands.unshift(n);renderBrands();toast('Marka eklendi')}};$('#save-shipping').onclick=()=>toast('Kargo tarifeleri kaydedildi');$('#mail-form').onsubmit=e=>{e.preventDefault();toast('Mail ayarları kaydedildi')};$('#test-mail').onclick=()=>toast('SMTP bağlantısı başarılı');$('#save-commerce').onclick=()=>toast('Ödeme ve ticaret ayarları kaydedildi');$('#add-bank').onclick=()=>{$('#bank-list').insertAdjacentHTML('beforeend','<div class="bank-row"><span>🏦</span><div><b>Yeni banka hesabı</b><small>IBAN bilgisi eklenmedi</small></div><button class="more">⋯</button></div>')};$('#bank-list').innerHTML=['Akbank','Yapı Kredi','QNB Finansbank','Garanti BBVA','İş Bankası','Ziraat Bankası','VakıfBank'].map(x=>`<div class="bank-row"><span>🏦</span><div><b>${x}</b><small>TR•• •••• •••• •••• •••• •••• ••</small></div><button class="more">⋯</button></div>`).join('');const productCats=[...new Set(products.map(p=>p.category))];$('#product-category').innerHTML='<option value="">Tüm kategoriler</option>'+productCats.map(c=>`<option>${c}</option>`).join('');$('#product-cat').innerHTML=productCats.map(c=>`<option>${c}</option>`).join('');
$('#shipping-search').oninput=renderCarriers;$('#shipping-filter-toggle').onclick=()=>{$('#shipping-filter').classList.toggle('open');$('#shipping-filter-toggle').classList.toggle('active')};$('#apply-shipping-filter').onclick=()=>{renderCarriers();$('#shipping-filter').classList.remove('open')};$('#clear-shipping-filter').onclick=()=>{$('#shipping-status').selectedIndex=0;$('#shipping-price-type').selectedIndex=0;$('#shipping-search').value='';renderCarriers()};$('#shipping-status').onchange=renderCarriers;$('#shipping-price-type').onchange=renderCarriers;$('#add-carrier').onclick=()=>openCarrier();$('#close-carrier-editor').onclick=$('#cancel-carrier').onclick=()=>$('#carrier-editor').classList.remove('open');$('#save-shipping').onclick=()=>{let data={name:$('#carrier-name').value.trim()||'Yeni Kargo',active:$('#carrier-active').checked,type:$('#carrier-price-type').value,price:+$('#carrier-price').value||0,limit:+$('#carrier-free-limit').value||0,delivery:$('#carrier-delivery').value};activeCarrier?Object.assign(activeCarrier,data):carriers.unshift(data);$('#carrier-editor').classList.remove('open');renderCarriers();toast('Kargo firması kaydedildi')};$('#delete-carrier').onclick=()=>activeCarrier&&confirmDelete(activeCarrier.name,()=>{carriers.splice(carriers.indexOf(activeCarrier),1);$('#carrier-editor').classList.remove('open');renderCarriers()});$$('.shipping-tabs button').forEach(x=>x.onclick=()=>{$$('.shipping-tabs button').forEach(b=>b.classList.remove('active'));x.classList.add('active');toast(`${x.textContent} görünümü açıldı`)});
let activeCarrierRegion='Marmara',carrierDesiDraft={};function blankDesiRegions(){return Object.fromEntries(regions.map(r=>[r,[{min:'',max:'',price:''}]]))}function renderCarrierDesiRows(){let rows=carrierDesiDraft[activeCarrierRegion]||[];$('#carrier-desi-rows').innerHTML=`<div class="carrier-desi-title"><b>${activeCarrierRegion}</b><span>Başlangıç ve bitiş desisi ile fiyatı siz belirleyin.</span></div>`+rows.map((r,i)=>`<div class="carrier-desi-row" data-index="${i}"><input class="desi-min" type="number" min="0" step="1" value="${r.min}" placeholder="0"><span>ile</span><input class="desi-max" type="number" min="0" step="1" value="${r.max}" placeholder="5"><button type="button" class="remove-carrier-desi" title="Sil">−</button><span>desi arası kargo</span><div class="money-input"><input class="desi-price" type="number" min="0" step="0.01" value="${r.price}" placeholder="0"><span>TL</span></div></div>`).join('');$$('.carrier-regions button').forEach(b=>b.classList.toggle('active',b.textContent.trim().startsWith(activeCarrierRegion)))}function collectCarrierDesiRows(){carrierDesiDraft[activeCarrierRegion]=[...$$('.carrier-desi-row')].map(r=>({min:r.querySelector('.desi-min').value,max:r.querySelector('.desi-max').value,price:r.querySelector('.desi-price').value}))}$$('.carrier-regions button').forEach(b=>b.onclick=()=>{collectCarrierDesiRows();activeCarrierRegion=b.textContent.replace('›','').trim();renderCarrierDesiRows()});$('#add-carrier-desi').onclick=()=>{collectCarrierDesiRows();carrierDesiDraft[activeCarrierRegion].push({min:'',max:'',price:''});renderCarrierDesiRows()};$('#carrier-desi-rows').onclick=e=>{let remove=e.target.closest('.remove-carrier-desi');if(!remove)return;collectCarrierDesiRows();carrierDesiDraft[activeCarrierRegion].splice(+remove.closest('.carrier-desi-row').dataset.index,1);if(!carrierDesiDraft[activeCarrierRegion].length)carrierDesiDraft[activeCarrierRegion].push({min:'',max:'',price:''});renderCarrierDesiRows()};const baseOpenCarrier=openCarrier;openCarrier=function(c=null){baseOpenCarrier(c);$('#carrier-payment-type').value=c?.paymentType||'Gönderici Ödemeli';$('#carrier-provider').value=c?.provider||'Yurtiçi Kargo';$('#carrier-order').value=c?.order||1;$('#carrier-fixed-price').value=c?.fixedPrice??0;$('#carrier-free-shipping').value=c?.freeShipping??0;$('#carrier-free-desi-limit').value=c?.freeDesiLimit??0;$('#carrier-plus-one').value=c?.plusOne??0;$('#carrier-region-specific').checked=c?.regionSpecific??true;activeCarrierRegion='Marmara';carrierDesiDraft=structuredClone(c?.desiByRegion||blankDesiRegions());renderCarrierDesiRows()};const baseSaveCarrier=$('#save-shipping').onclick;$('#save-shipping').onclick=()=>{collectCarrierDesiRows();$('#carrier-visible-name').value=$('#carrier-name').value;$('#carrier-price').value=$('#carrier-fixed-price').value;$('#carrier-free-limit').value=$('#carrier-free-shipping').value;let editedCarrier=activeCarrier;baseSaveCarrier();let savedCarrier=editedCarrier||carriers[0];if(savedCarrier)Object.assign(savedCarrier,{paymentType:$('#carrier-payment-type').value,provider:$('#carrier-provider').value,order:+$('#carrier-order').value||1,fixedPrice:+$('#carrier-fixed-price').value||0,freeShipping:+$('#carrier-free-shipping').value||0,freeDesiLimit:+$('#carrier-free-desi-limit').value||0,plusOne:+$('#carrier-plus-one').value||0,regionSpecific:$('#carrier-region-specific').checked,desiByRegion:structuredClone(carrierDesiDraft),desi:Object.values(carrierDesiDraft).flat()});renderCarriers()};
$('#carrier-region-specific').onchange=e=>{collectCarrierDesiRows();let section=e.target.closest('.carrier-form-section');section.classList.toggle('region-mode-off',!e.target.checked);if(e.target.checked){activeCarrierRegion=regions.includes(activeCarrierRegion)?activeCarrierRegion:'Marmara'}else{activeCarrierRegion='Tüm Bölgeler';carrierDesiDraft[activeCarrierRegion]??=[{min:'',max:'',price:''}]}renderCarrierDesiRows();toast(e.target.checked?'Bölge özelinde fiyatlandırma açıldı':'Tüm bölgeler için ortak fiyatlandırma açıldı')};const regionOpenCarrier=openCarrier;openCarrier=function(c=null){regionOpenCarrier(c);$('#carrier-region-specific').closest('.carrier-form-section').classList.toggle('region-mode-off',!$('#carrier-region-specific').checked)};
const regionAwareSave=$('#save-shipping').onclick;$('#save-shipping').onclick=()=>{if(!$('#carrier-region-specific').checked){collectCarrierDesiRows();let common=structuredClone(carrierDesiDraft['Tüm Bölgeler']||[]);regions.forEach(region=>carrierDesiDraft[region]=structuredClone(common))}regionAwareSave();localStorage.setItem('parcanibul-carriers',JSON.stringify(carriers))};const persistentDeleteCarrier=$('#delete-carrier').onclick;$('#delete-carrier').onclick=()=>{persistentDeleteCarrier();setTimeout(()=>localStorage.setItem('parcanibul-carriers',JSON.stringify(carriers)),0)};
const carrierSteps=$$('.carrier-form-section h3');if(carrierSteps[0])carrierSteps[0].textContent='1. Kargo Bilgileri';if(carrierSteps[1])carrierSteps[1].textContent='2. Genel Fiyatlar';if(carrierSteps[2])carrierSteps[2].textContent='3. Desi Tarifesi';const simplifiedOpenCarrier=openCarrier;openCarrier=function(c=null){simplifiedOpenCarrier(c);$('.shipping-table-card').hidden=true;$('.shipping-tabs').hidden=true;if(!c){let toggle=$('#carrier-region-specific');if(toggle.checked){toggle.checked=false;toggle.onchange({target:toggle})}}};function closeSimpleCarrier(){$('#carrier-editor').classList.remove('open');$('.shipping-table-card').hidden=false;$('.shipping-tabs').hidden=false}$('#close-carrier-editor').onclick=$('#cancel-carrier').onclick=closeSimpleCarrier;const simplifiedSave=$('#save-shipping').onclick;$('#save-shipping').onclick=()=>{simplifiedSave();$('.shipping-table-card').hidden=false;$('.shipping-tabs').hidden=false};
const sidebarIconPaths={
'Ana sayfa':'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/><path d="M9 20v-6h6v6"/>',
'Katalog':'<path d="M20 13 13 20 4 11V4h7z"/><circle cx="8.5" cy="8.5" r="1"/>',
'Siparişler':'<path d="M3 6h18l-2 14H5z"/><path d="M8 10V5a4 4 0 0 1 8 0v5"/>',
'İçerikler':'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
'Üye ve Bayiler':'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M14 15c3.5-.5 6 1.5 6 5"/>',
'Kampanyalar':'<path d="M5 10h14l1 10H4zM8 10V7a4 4 0 0 1 8 0v3"/><path d="m18 3 1-2M21 6l2-1M6 3 1 2"/>',
'Entegrasyonlar':'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 13v7h14v-7M8 17h8"/>',
'İstatistikler':'<path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7"/><path d="m4 7 5-3 4 3 7-5"/>',
'Ayarlar':'<circle cx="12" cy="12" r="3"/><path d="M19 13.5v-3l-2-.7-.7-1.7.9-1.9-2.1-2.1-1.9.9-1.7-.7L10.5 2h-3l-.7 2-1.7.7-1.9-.9L1.1 5.9l.9 1.9-.7 1.7-2 .7v3l2 .7.7 1.7-.9 1.9 2.1 2.1 1.9-.9 1.7.7.7 2h3l.7-2 1.7-.7 1.9.9 2.1-2.1-.9-1.9.7-1.7z" transform="translate(2.5 0) scale(.8)"/>',
'Yapay Zeka Araçları':'<path d="m4 20 10-10M12 4l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM17 12l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM5 9l.7-1.5L7 7l-1.3-.5L5 5l-.7 1.5L3 7l1.3.5z"/>',
'Uygulamalar':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 19v2h8v-2M9 9l-2 2 2 2M15 9l2 2-2 2M13 8l-2 6"/>'};
function applySidebarIcons(){$$('.side-nav>.nav,.group-toggle').forEach(btn=>{let name=btn.textContent.trim().replace('⌄','').trim(),path=sidebarIconPaths[name];if(path){let i=btn.querySelector('i');i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`}})}applySidebarIcons();
const allCategoryNames=[...new Set([...categories.map(c=>c[1]),...["SANDERO III 2020->","JOGGER 2021->","Tliant Yedek Parça","Fluence 2010-2013","H4D 1.0 TCE","Express 1990-1994 1.4 8V E7J","R9 Broadway 1985-1993 1.4 8V","Laguna I 1994-1998","Kadjar 2013-2017 1.5 Dci K9K","Express 1995-1998 1.9D F8Q (Dizel)","Kango III 2008-2012","Fluence 1.5 Dci K9K","Fluence 1.6 16V K4M","Espace III 1996-2001 2.2 Dci G9T","Espace III 1996-2001 2.2D G8T (Dizel)","Scenic II 2003-2005","Logan II 2013 - 2015","Clio V 2020-> 1.5 Dci K9K","Espace IV 2002-2014 2.2 Dci G9T","Latitude 2.0 Dci M9R","Kadjar 2013-2017 1.2 Tce H5F","R9 Broadway 1985-1993 1.6 Dizel","R9 Broadway 1997-2000 1.4 8v Karbüratörlü","Espace IV 2002-2014 2.0 16V F4R","Espace II 1992-1996 2.2D G8T (Dizel)","Master IV 2020->","Express Combi 2020->","Scenic III 2013-2015","Scenic III 2009-2012","Express 1995-1998 1.4 8V E7J","Espace III 1996-2001 2.0 16V F4R","Kadjar 2013-2017 1.3 Tce H5H","Clio V 2020-> 1.0 Sce B4D","Espace II 1992-1996 2.1D J8s (Dizel)","Clio V 2020-> 1.0 Tce H4D","Clio V 2020-> 1.3 Tce H5H","Fluence 2010-2012 1.5 Dci K9K","Fluence 2010-2012 1.6 16V K4M","Latitude 2008-2015 2.0 Dci M9R","Thalia 2009-2012 1.2 16V D4F","Fluence 2013-2016 1.6 16V K4M","Fluence 2013-2016 1.5 Dci K9K","Thalia 2009-2012 1.5 Dci K9K","Master IV 2020-> 2.3 Dci M9T","Logan II 2013 - 2015 1.2 16V D4F","Logan II 2013 - 2015 1.5 Dci K9K","Taliant 2020->","Taliant 2020-> 1.3 Tce H5H","Taliant 2020-> 1.0 Sce B4D","Taliant 2020-> 1.5 Dci K9K","Taliant 2020-> 1.0 Tce H4D","Kango III 2013-2020","Kango III 2013-2020 1.5 Dci K9K","Kango III 2008-2012 1.5 Dci K9K","Laguna I 1998-2002","Laguna I 1994-1998 2.0 8V F3R","Laguna I 1994-1998 2.0 16V N7Q","Laguna I 1994-1998 2.2 12V G8T","Laguna I 1994-1998 1.9 Dti F9Q","Laguna I 1998-2002 1.6 16V K4M","Laguna I 1998-2002 2.0 16V F4R","Laguna I 1998-2002 1.9 Dti F9Q","Laguna I 1998-2002 1.8 16V F4P","Latitude 2008-2015 1.5 Dci K9K","Espace IV 2002-2014 3.0 16V P9X (Dizel)","Espace IV 2002-2014 1.9 Dci F9Q","Scenic II 2006-2009","Scenic II 2003-2005 1.5 Dci K9K","Scenic II 2003-2005 1.9 Dci F9Q","Scenic II 2003-2005 1.6 16V K4M","Scenic II 2003-2005 2.0 16V F4R","Scenic II 2006-2009 1.5 Dci K9K","Scenic II 2006-2009 1.9 Dci F9Q","Scenic II 2006-2009 1.6 16V K4M","Scenic II 2006-2009 2.0 16V F4R","Scenic III 2009-2012 1.4 16V H4J","Scenic III 2009-2012 1.5 Dci K9K","Scenic III 2009-2012 1.6 Dci R9M","Scenic III 2013-2015 1.4 16V H4J","Scenic III 2013-2015 1.5 Dci K9K","Scenic III 2013-2015 1.6 Dci R9M","R9 Broadway 1993-1996 1.4 8V","R9 Broadway 1997-2000 1.4 8V E7J (Enjeksiyonlu)","Logan II 2016-2020","Logan II 2016 - 2020 1.2 16V D4F","Logan II 2016 - 2020 1.5 Dci K9K","Lodgy 2013-2015 1.5 Dci K9K","Lodgy 2013-2015 1.2 16V D4F","Kadjar 2013-2017 1.6 Dci R9M","Espace IV 2002-2014 2.0 Dci M9R","Logan II 2016 - 2020 0.9 Tce H4B","Scenic III 2013-2015 2.0 Dci M9R","Thalia 2009-2012 1.4 8V K7J","Lodgy 2013-2015 1.2 Tce H5F","Logan II 2016 - 2020 1.0 Sce B4D","Renault Yedek Parça","Dacia Yedek Parça","Excel Varsayılan Kategori","Master Yedek Parça","Kango Yedek Parça","Clio Yedek Parça","Twingo Yedek Parça","Laguna Yedek Parça","Scenic Yedek Parça","Megane Yedek Parça","MASTER III 2010-","LAGUNA II 02-07","Trafik Yedek Parça","Fluence Yedek Parça","KANGO III 2009-2017","R9 Yedek Parça","R19 Yedek Parça","R21 Yedek Parça","SCENIC 99-03","SCENIC II 03-09","Duster 2018=","LAGUNA I 94-01","Solenza Yedek Parça","FLASH","Duster 4x2 Yedek Parça","Espace Yedek Parça","Dokker Yedek Parça","LAGUNA III 2007-2011","R25 Yedek Parça","SCENIC III 2010-2013","Velsatis Yedek Parça","KANGO I 1997-2002","KANGO II 2002-2009","Modus Yedek Parça","Safrane Yedek Parça","Logan Yedek Parça","SCENIC 95-99","R11 Yedek Parça","R12 Toros Yedek Parça","Tailant Yedek Parça","Koleos Yedek Parça","Kadjar Yedek Parça","Talisman Yedek Parça","Duster 4x4 Yedek Parça","Captur Yedek Parça","Captur II 2020 -","Sandero Yedek Parça","MASTER II 98-02","Filtre Bakım Seti","Lodgy Yedek Parça","Latitude Yedek Parça","R5 Yedek Parça","RAINBOW","MASTER II 02-10","MASTER I 80-98","R11 88-92","Austral","Zoe","Express Combi 2020-","Yedek Parça","Pick-up Yedek Parça","Express Yedek Parça","MASTER IV 2020-","SCENIC III 2013-2016","Jant & Jant Kapakları","Alaskan","Renault Yağ Bakım Setleri","Aracınız İçin Tüm Parçalar","Togg Yedek Parça"]])];$('#product-category').innerHTML='<option value="">Tüm kategoriler</option>'+allCategoryNames.map(c=>`<option>${c}</option>`).join('');$('#product-cat').innerHTML='<option value="">Yazarak arayın veya seçin</option>'+allCategoryNames.map(c=>`<option>${c}</option>`).join('');$('#product-cat').onchange=e=>{let name=e.target.value;if(!name||[...$('#product-category-tags').querySelectorAll('span')].some(x=>x.textContent.replace('×','').trim()===name))return;$('#product-category-tags').insertAdjacentHTML('beforeend',`<span>${name}<button type="button">×</button></span>`)};$('#product-brand-filter').innerHTML='<option value="">Tüm markalar</option>'+brands.map(b=>`<option>${b}</option>`).join('');
const selectedProductIds=new Set();$('.product-top-actions').insertAdjacentHTML('afterend','<div class="product-bulk-bar" id="product-bulk-bar"><b id="bulk-count">Seçili ürünler</b><button data-bulk="active">Aktif yap</button><button data-bulk="passive">Pasif yap</button><button data-bulk="stock">Stok güncelle</button><button class="danger" data-bulk="delete">Sil</button></div>');function refreshProductSelection(){let checks=[...$$('#products-body input[type="checkbox"]')],selected=checks.filter(x=>x.checked);checks.forEach(x=>x.closest('tr').classList.toggle('selected',x.checked));let all=$('.products-table thead input');all.checked=checks.length>0&&selected.length===checks.length;all.indeterminate=selected.length>0&&selected.length<checks.length;$('#bulk-count').textContent=`${selected.length} ürün seçildi`;$('#product-bulk-bar').classList.toggle('show',selected.length>0)}$('#products-body').onchange=e=>{if(e.target.matches('input[type="checkbox"]')){let id=+e.target.closest('tr').dataset.id;e.target.checked?selectedProductIds.add(id):selectedProductIds.delete(id);refreshProductSelection()}};$('.products-table thead input').onchange=e=>{$$('#products-body input[type="checkbox"]').forEach(x=>{x.checked=e.target.checked;let id=+x.closest('tr').dataset.id;e.target.checked?selectedProductIds.add(id):selectedProductIds.delete(id)});refreshProductSelection()};
const topProductButton=t=>[...$$('.product-top-actions button')].find(x=>x.textContent.includes(t));topProductButton('Vitrin Düzeni').onclick=()=>{$('#products-body').classList.toggle('showcase-order');$$('#products-body tr').forEach(x=>x.draggable=true);toast('Ürün satırlarını sürükleyerek sıralayabilirsiniz')};let draggedProductRow=null;$('#products-body').ondragstart=e=>draggedProductRow=e.target.closest('tr');$('#products-body').ondragover=e=>e.preventDefault();$('#products-body').ondrop=e=>{let target=e.target.closest('tr');if(draggedProductRow&&target&&target!==draggedProductRow){target.before(draggedProductRow);toast('Vitrin sırası değiştirildi')}};function productTool(title,html){$('#record-title').textContent=title;$('#record-section').textContent='ÜRÜN YÖNETİMİ';$('#record-fields').innerHTML=html;$('#record-delete').hidden=true;$('#record-modal').classList.add('open')}topProductButton('Ürün Butonları').onclick=()=>productTool('Ürün Butonları','<label>Liste butonu<select><option>Sepete Ekle</option><option>Ürünü İncele</option><option>Hızlı Satın Al</option></select></label><label>Favori butonu<select><option>Göster</option><option>Gizle</option></select></label><label>Karşılaştırma<select><option>Göster</option><option>Gizle</option></select></label>');topProductButton('Çoklu Güncelleme').onclick=()=>productTool('Çoklu Güncelleme','<label>İşlem<select><option>Fiyat güncelle</option><option>Stok güncelle</option><option>Kategori ata</option><option>Marka ata</option></select></label><label>Yeni değer<input></label><label>Ürünler<select><option>Seçili ürünler</option><option>Tüm ürünler</option></select></label>');let moreBtn=topProductButton('Daha Fazla');moreBtn.insertAdjacentHTML('afterend','<div class="product-more-menu" id="product-more-menu"><button data-more="export">↓ Dışa aktar</button><button data-more="import">↑ İçe aktar</button><button data-more="archive">□ Arşivle</button><button class="danger" data-more="delete">⌫ Seçilenleri sil</button></div>');moreBtn.onclick=()=>$('#product-more-menu').classList.toggle('open');$$('#product-more-menu button').forEach(x=>x.onclick=()=>{if(x.dataset.more==='import'){let f=document.createElement('input');f.type='file';f.accept='.csv,.xlsx';f.onchange=()=>toast('Dosya içe aktarıldı');f.click()}else if(x.dataset.more==='delete'){if(!selectedProductIds.size)return toast('Önce ürün seçin');if(confirm('Seçili ürünler silinsin mi?')){[...selectedProductIds].forEach(id=>{let p=products.find(x=>x.id===id);if(p)products.splice(products.indexOf(p),1)});selectedProductIds.clear();renderProducts();toast('Seçili ürünler silindi')}}else toast(x.dataset.more==='export'?'Ürünler dışa aktarıldı':'Ürünler arşivlendi');$('#product-more-menu').classList.remove('open')});
$$('#product-bulk-bar button').forEach(x=>x.onclick=()=>{if(!selectedProductIds.size)return toast('Önce ürün seçin');let a=x.dataset.bulk;if(a==='delete'){if(!confirm('Seçili ürünler silinsin mi?'))return;[...selectedProductIds].forEach(id=>{let p=products.find(x=>x.id===id);if(p)products.splice(products.indexOf(p),1)});selectedProductIds.clear()}else products.filter(p=>selectedProductIds.has(p.id)).forEach(p=>{if(a==='active')p.active=true;if(a==='passive')p.active=false;if(a==='stock')p.stock=+prompt('Yeni stok adedi',p.stock)||p.stock});renderProducts();toast('Toplu işlem tamamlandı')});let productSortDirection=1;$$('.products-table th').forEach((th,i)=>{if([2,5,6,8].includes(i)){th.classList.add('sortable');th.onclick=()=>{let key={2:'name',5:'stock',6:'active',8:'price'}[i];products.sort((a,b)=>String(a[key]).localeCompare(String(b[key]),'tr',{numeric:true})*productSortDirection);productSortDirection*=-1;renderProducts()}}});$$('.product-pager button').forEach(x=>x.onclick=()=>{if(/^\d+$/.test(x.textContent)){$$('.product-pager button').forEach(b=>b.classList.remove('current'));x.classList.add('current');toast(`${x.textContent}. sayfa açıldı`)}});
let quickSaveAction=null;const normalRecordSave=$('#record-save').onclick;$('#record-save').onclick=()=>{if(!quickSaveAction)return normalRecordSave();let values=Object.fromEntries([...$$('#record-fields [data-quick-key]')].map(x=>[x.dataset.quickKey,x.type==='number'?+x.value:x.value]));quickSaveAction(values);quickSaveAction=null;$('#record-modal').classList.remove('open');toast('Hızlı düzenleme kaydedildi')};function openQuickEdit(title,fields,onSave){$('#record-title').textContent=title;$('#record-section').textContent='HIZLI DÜZENLEME';$('#record-fields').innerHTML=fields.map(f=>`<label>${f.label}<input data-quick-key="${f.key}" type="${f.type||'text'}" value="${String(f.value??'').replaceAll('"','&quot;')}"></label>`).join('');$('#record-delete').hidden=true;quickSaveAction=onSave;$('#record-modal').classList.add('open')}function bindClickModes(elements,single,double){elements.forEach((el,index)=>{let timer;el.onclick=e=>{if(e.target.closest('button,input,select,a'))return;clearTimeout(timer);timer=setTimeout(()=>single(el,index),230)};el.ondblclick=e=>{if(e.target.closest('button,input,select,a'))return;clearTimeout(timer);e.preventDefault();double(el,index)}})}const baseRenderProductsSmart=renderProducts;renderProducts=function(){baseRenderProductsSmart();bindClickModes($$('.product-row'),row=>openProduct(products.find(p=>p.id===+row.dataset.id)),row=>{let p=products.find(p=>p.id===+row.dataset.id);openQuickEdit(p.name,[{label:'Ürün adı',key:'name',value:p.name},{label:'Fiyat',key:'price',value:p.price,type:'number'},{label:'Stok',key:'stock',value:p.stock,type:'number'}],v=>{Object.assign(p,v);renderProducts()})})};const baseRenderOrdersSmart=renderOrders;renderOrders=function(...args){baseRenderOrdersSmart(...args);bindClickModes($$('#orders-body tr:not(:has(.empty-row))'),(row,i)=>openRecord(orders[i],false,['ID','Referans','Müşteri','E-posta','Durum','Ödeme','Tarih','Tutar'],row),(row,i)=>{let o=orders[i];openQuickEdit(`Sipariş ${o.id}`,[{label:'Durum',key:'status',value:o.status},{label:'Müşteri',key:'name',value:o.name},{label:'Tutar',key:'amount',value:o.amount}],v=>{Object.assign(o,v);renderOrders()})})};const baseRenderCustomersSmart=renderCustomers;renderCustomers=function(){baseRenderCustomersSmart();let visible=customers.filter(c=>c.join('').toLocaleLowerCase('tr').includes($('#customer-search').value.toLocaleLowerCase('tr')));bindClickModes($$('#customers-body tr'),(row,i)=>openRecord(visible[i],false,['Müşteri','Kısaltma','E-posta','Telefon','Sipariş','Toplam','Tarih'],row),(row,i)=>{let c=visible[i];openQuickEdit(c[0],[{label:'Ad soyad',key:'name',value:c[0]},{label:'E-posta',key:'email',value:c[2]},{label:'Telefon',key:'phone',value:c[3]}],v=>{c[0]=v.name;c[2]=v.email;c[3]=v.phone;renderCustomers()})})};const baseRenderCategoriesSmart=renderCategories;renderCategories=function(){baseRenderCategoriesSmart();bindClickModes($$('#category-grid article'),(card,i)=>openRecord([categories[i][1],categories[i][2]],false,['Kategori','Ürün Sayısı'],card),(card,i)=>{let c=categories[i];openQuickEdit(c[1],[{label:'Kategori adı',key:'name',value:c[1]},{label:'Ürün sayısı',key:'count',value:c[2],type:'number'}],v=>{c[1]=v.name;c[2]=v.count;renderCategories()})})};const baseRenderCarriersSmart=renderCarriers;renderCarriers=function(){baseRenderCarriersSmart();bindClickModes($$('#carrier-list tr:not(:has(.empty-row))'),row=>row.querySelector('.edit-carrier')?.click(),row=>{let c=carriers.find(x=>x.name===row.querySelector('.edit-carrier')?.dataset.name);openQuickEdit(c.name,[{label:'Kargo adı',key:'name',value:c.name},{label:'Sıra No',key:'order',value:c.order||1,type:'number'},{label:'Sabit fiyat',key:'fixedPrice',value:c.fixedPrice||0,type:'number'}],v=>{Object.assign(c,v);localStorage.setItem('parcanibul-carriers',JSON.stringify(carriers));renderCarriers()})})};const baseRenderBrandsSmart=renderBrands;renderBrands=function(q=''){baseRenderBrandsSmart(q);bindClickModes($$('#brand-grid article'),(card,i)=>openRecord([card.querySelector('b').textContent],false,['Marka'],card),card=>{let old=card.querySelector('b').textContent,index=brands.indexOf(old);openQuickEdit(old,[{label:'Marka adı',key:'name',value:old}],v=>{if(index>-1)brands[index]=v.name;renderBrands($('#brand-search').value)})})};const baseRenderModuleSmart=renderModule;renderModule=function(...args){baseRenderModuleSmart(...args);let rows=$$('#module-body tr');bindClickModes(rows,row=>row.querySelector('.module-record')?.click(),row=>row.querySelector('.module-record')?.click())};
bindClickModes=function(elements,single,double){elements.forEach((el,index)=>{let timer,lastDouble=0;el.onclick=e=>{if(e.target.closest('button,input,select,a'))return;clearTimeout(timer);if(e.detail>1){lastDouble=Date.now();e.preventDefault();double(el,index);return}timer=setTimeout(()=>single(el,index),260)};el.ondblclick=e=>{if(e.target.closest('button,input,select,a')||Date.now()-lastDouble<150)return;clearTimeout(timer);e.preventDefault();double(el,index)}})};$('#product-search').oninput=renderProducts;$('#product-category').onchange=renderProducts;$('#product-status').onchange=renderProducts;$('#customer-search').oninput=renderCustomers;$('#order-search').oninput=()=>renderOrders();$('#brand-search').oninput=e=>renderBrands(e.target.value);renderOrders();renderProducts();renderCustomers();renderCategories();renderCarriers();renderBrands();
$$('button').forEach(btn=>{if(btn.onclick||btn.type==='submit'||btn.matches('.nav,.group-toggle,.submenu button,.modal-close,.record-close,[data-page-link],[data-open-product]'))return;btn.onclick=()=>{let t=btn.textContent.trim();if(/dışa aktar|indir/i.test(t)){let blob=new Blob(['Parçanı Bul yönetim paneli dışa aktarımı'],{type:'text/plain'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rapor.txt';a.click();URL.revokeObjectURL(a.href);toast('Dosya hazırlandı')}else if(t==='⋯'||t==='...')toast('İşlem seçenekleri açıldı');else toast(`${t||'İşlem'} çalıştırıldı`)}});
$('.shipping-tabs').insertAdjacentHTML('afterend','<div id="shipping-tab-content"></div>');const desiRates={};carriers.forEach(c=>desiRates[c.name]=[{min:0,max:1,price:c.price},{min:1,max:5,price:c.price+24},{min:5,max:10,price:c.price+55}]);function renderShippingTab(name){let panel=$('#shipping-tab-content'),table=$('.shipping-table-card'),editor=$('#carrier-editor');editor.classList.remove('open');if(name==='Kargo Firmaları'){panel.innerHTML='';table.hidden=false;renderCarriers();return}table.hidden=true;if(name==='Desi Ayarları'){panel.innerHTML=`<article class="card desi-panel"><div class="card-head"><div><h2>Desi Ayarları</h2><p>Kargo firması için desi aralıklarını ve ücretlerini belirleyin.</p></div><select id="desi-carrier">${carriers.map(c=>`<option>${c.name}</option>`).join('')}</select></div><div class="desi-table-head"><span>BAŞLANGIÇ DESİ</span><span>BİTİŞ DESİ</span><span>KARGO ÜCRETİ</span><span></span></div><div id="desi-rows"></div><div class="desi-actions"><button class="outline" id="add-desi-row">＋ Yeni desi aralığı</button><button class="primary" id="save-desi">Değişiklikleri kaydet</button></div></article>`;let draw=()=>{$('#desi-rows').innerHTML=desiRates[$('#desi-carrier').value].map((r,i)=>`<div class="desi-row" data-index="${i}"><input type="number" value="${r.min}" min="0"><input type="number" value="${r.max}" min="0"><div class="money-input"><span>₺</span><input type="number" value="${r.price}" min="0"></div><button class="danger remove-desi">⌫</button></div>`).join('')};draw();$('#desi-carrier').onchange=draw;$('#add-desi-row').onclick=()=>{let rates=desiRates[$('#desi-carrier').value],last=rates.at(-1);rates.push({min:last?.max||0,max:(last?.max||0)+5,price:last?.price||0});draw()};$('#desi-rows').onclick=e=>{if(e.target.closest('.remove-desi')){desiRates[$('#desi-carrier').value].splice(+e.target.closest('.desi-row').dataset.index,1);draw()}};$('#save-desi').onclick=()=>{desiRates[$('#desi-carrier').value]=[...$$('.desi-row')].map(r=>({min:+r.children[0].value,max:+r.children[1].value,price:+r.querySelector('.money-input input').value}));toast('Desi ayarları kaydedildi')}}else if(name==='Ücretsiz Kargo'){panel.innerHTML=`<article class="card shipping-rule-panel"><div class="card-head"><div><h2>Ücretsiz Kargo Kuralları</h2><p>Sepet tutarı ve müşteri grubuna göre ücretsiz teslimat tanımlayın.</p></div><button class="primary" id="add-free-rule">＋ Kural ekle</button></div><div id="free-rules"><div class="shipping-rule"><input value="Standart ücretsiz kargo"><div class="money-input"><span>₺</span><input type="number" value="1500"></div><select><option>Tüm müşteriler</option><option>Üyeler</option><option>Bayiler</option></select><label><input type="checkbox" checked> Aktif</label><button class="danger remove-rule">⌫</button></div></div><button class="primary save-rule">Değişiklikleri kaydet</button></article>`;bindShippingRules('#free-rules','#add-free-rule')}else{panel.innerHTML=`<article class="card shipping-rule-panel"><div class="card-head"><div><h2>Şehir Bazlı Kargo Ayarları</h2><p>Belirli şehirler için farklı firma, ücret veya teslimat kuralı uygulayın.</p></div><button class="primary" id="add-city-rule">＋ Şehir kuralı ekle</button></div><div id="city-rules"><div class="shipping-rule"><select><option>İstanbul</option><option>Ankara</option><option>İzmir</option><option>Bursa</option><option>Antalya</option></select><select>${carriers.map(c=>`<option>${c.name}</option>`).join('')}</select><div class="money-input"><span>₺</span><input type="number" value="65"></div><label><input type="checkbox" checked> Aktif</label><button class="danger remove-rule">⌫</button></div></div><button class="primary save-rule">Değişiklikleri kaydet</button></article>`;bindShippingRules('#city-rules','#add-city-rule')}}
function bindShippingRules(container,addButton){let box=$(container);$(addButton).onclick=()=>{box.insertAdjacentHTML('beforeend',box.firstElementChild.outerHTML);toast('Yeni kural eklendi')};box.onclick=e=>{if(e.target.closest('.remove-rule')){e.target.closest('.shipping-rule').remove();toast('Kural silindi')}};$('.save-rule').onclick=()=>toast('Kargo kuralları kaydedildi')}
$$('.shipping-tabs button').forEach(x=>x.onclick=()=>{$$('.shipping-tabs button').forEach(b=>b.classList.remove('active'));x.classList.add('active');let name=x.textContent.trim();if(!carriers.length&&name!=='Kargo Firmaları'){$('.shipping-table-card').hidden=true;$('#carrier-editor').classList.remove('open');$('#shipping-tab-content').innerHTML=`<article class="card empty-shipping-state"><h2>${name}</h2><p>Bu alan için doğrulanmış kargo kaydı bulunmuyor. Önce gerçek kargo firmanızı ekleyin.</p></article>`;return}renderShippingTab(name)});
$('#orders').insertAdjacentHTML('beforeend','<section class="order-detail-view" id="order-detail-view"></section>');function orderDetailItem(order){let index=Math.abs(+order.id)%products.length,p=products[index]||products[0];return{name:p.name,code:p.code,qty:1,price:order.amount}}function closeOrderDetail(){$('#order-detail-view').classList.remove('open');$('#orders>.page-title').hidden=false;$('.order-panel').hidden=false;sessionStorage.removeItem('parcanibul-open-order')}function openOrderDetail(order){if(!order)return;let item=orderDetailItem(order),address=order.address||'Teslimat adresi henüz girilmedi.',phone=order.phone||'Telefon bilgisi bulunmuyor';$('#orders>.page-title').hidden=true;$('.order-panel').hidden=true;sessionStorage.setItem('parcanibul-open-order',order.id);$('#order-detail-view').innerHTML=`<div class="order-detail-head"><button class="back-button" id="back-orders">← Siparişler</button><div><small>SİPARİŞ DÜZENLEME</small><h1>#${order.id}</h1><p>Ref No: ${order.ref} · ${order.date}</p></div><div class="order-print-actions"><button class="outline" data-print>▣ Sipariş detayını yazdır</button><button class="outline" data-print>▣ Kargo bilgisini yazdır</button><button class="outline" data-print>▣ Fatura çıktısı</button></div></div><div class="order-detail-grid"><div class="order-detail-main"><article class="card order-editor-card"><div class="editor-section-head"><h3>Sepet Detayı</h3><button type="button">Düzenle</button></div><div class="scroll"><table class="order-cart-table"><thead><tr><th>ÜRÜN</th><th>MİKTAR</th><th>STOK KODU</th><th>TUTAR</th></tr></thead><tbody><tr><td><strong>${item.name}</strong></td><td>× ${item.qty}</td><td>${item.code}</td><td><strong>${item.price}</strong></td></tr></tbody></table></div><div class="order-totals"><span>Ara Toplam <b>${order.amount}</b></span><span>KDV <b>Dahil</b></span><span>Kargo Ücreti <b>₺0,00</b></span><span class="grand">Genel Toplam <b>${order.amount}</b></span></div></article><article class="card order-editor-card"><h3>Teslimat ve Fatura Bilgileri</h3><div class="address-grid"><section><h4>Teslimat Bilgileri</h4><label>Adı Soyadı<input id="detail-customer" value="${order.name}"></label><label>E-posta<input id="detail-email" value="${order.email}"></label><label>Telefon<input id="detail-phone" value="${phone}"></label><label>Adres<textarea id="detail-address" rows="4">${address}</textarea></label></section><section><h4>Fatura Bilgileri</h4><label>Adı Soyadı<input value="${order.name}"></label><label>E-posta<input value="${order.email}"></label><label>Fatura adresi<textarea rows="4">${address}</textarea></label><label>Vergi / TC bilgisi<input placeholder="Bilgi girilmedi"></label></section></div></article><article class="card order-editor-card"><h3>Sipariş Detayı</h3><div class="detail-info-grid"><span><small>Ödeme Türü</small><b>${order.payment}</b></span><span><small>Kargo Firması</small><b>Tanımlanmadı</b></span><span><small>Üye Grubu</small><b>Üyeler</b></span><span><small>Sipariş Tarihi</small><b>${order.date}</b></span></div></article></div><aside class="order-detail-side"><article class="card"><h3>Sipariş Durumu</h3><label class="order-status-field" data-status="${order.status}"><i></i><select id="detail-order-status">${orderStatuses.map(s=>`<option${s===order.status?' selected':''}>${s}</option>`).join('')}</select><span>⋮</span></label></article><article class="card"><h3>Sipariş Notu</h3><textarea id="detail-order-note" rows="6" placeholder="Siparişle ilgili notunuzu yazın">${order.note||''}</textarea></article><article class="card"><h3>Hediye Paketi</h3><p>Hediye paketi yok</p></article><article class="card contract-links"><h3>Belgeler</h3><button class="outline" data-print>Ön Bilgilendirme Formu</button><button class="outline" data-print>Satış Sözleşmesi</button></article></aside></div><div class="order-detail-savebar"><button class="danger-button" id="delete-detail-order">Siparişi sil</button><button class="outline" id="cancel-detail-order">Vazgeç</button><button class="primary" id="save-detail-order">Değişiklikleri kaydet</button></div>`;$('#order-detail-view').classList.add('open');$('#back-orders').onclick=$('#cancel-detail-order').onclick=closeOrderDetail;$('#detail-order-status').onchange=e=>{order.status=e.target.value;e.target.closest('.order-status-field').dataset.status=e.target.value};$$('[data-print]').forEach(b=>b.onclick=()=>{window.print();toast('Yazdırma görünümü açıldı')});$('#save-detail-order').onclick=()=>{order.name=$('#detail-customer').value;order.email=$('#detail-email').value;order.phone=$('#detail-phone').value;order.address=$('#detail-address').value;order.note=$('#detail-order-note').value;order.status=$('#detail-order-status').value;renderOrders();closeOrderDetail();toast('Sipariş güncellendi')};$('#delete-detail-order').onclick=()=>confirmDelete(`Sipariş #${order.id}`,()=>{orders.splice(orders.indexOf(order),1);renderOrders();closeOrderDetail()});scrollTo(0,0)}const detailedOrderRender=renderOrders;renderOrders=function(...args){detailedOrderRender(...args);let visibleRows=$$('#orders-body tr[data-order-id]');bindClickModes(visibleRows,row=>openOrderDetail(orders.find(o=>o.id===row.dataset.orderId)),(row)=>{let o=orders.find(x=>x.id===row.dataset.orderId);openQuickEdit(`Sipariş ${o.id}`,[{label:'Durum',key:'status',value:o.status},{label:'Müşteri',key:'name',value:o.name},{label:'Tutar',key:'amount',value:o.amount}],v=>{Object.assign(o,v);renderOrders()})})};renderOrders();const restoredOrder=sessionStorage.getItem('parcanibul-open-order');if(restoredOrder)openOrderDetail(orders.find(o=>o.id===restoredOrder));
const restorablePages=['dashboard','products','categories','brands','orders','customers','analytics','shipping','settings','mail-settings','sms-settings','job-queue','commerce','module-page'],restoredPage=location.hash.slice(1)||localStorage.getItem('parcanibul-current-page')||'dashboard';page(restorablePages.includes(restoredPage)?restoredPage:'dashboard');if(restoredPage!=='orders'&&$('#order-detail-view')?.classList.contains('open'))closeOrderDetail();const restoredProduct=sessionStorage.getItem('parcanibul-open-product');if(restoredProduct&&restoredPage==='products')openProduct(restoredProduct==='new'?null:products.find(p=>p.id===+restoredProduct));
const quickDock=$('.quick-dock');
/* Alt hızlı erişim: kullanıcı isteğine göre yalnızca 6 kısayol. Buradaki dizi sonradan kolayca değiştirilebilir. */
const PB_QUICK_DOCK_DEFAULT=[
  {page:'dashboard',icon:'⌂',label:'Ana Panel',color:'home'},
  {page:'products',icon:'▦',label:'Ürünler',color:'catalog'},
  {page:'orders',icon:'▣',label:'Siparişler',color:'orders',badge:'3'},
  {page:'customers',icon:'♙',label:'Üyeler',color:'members'},
  {page:'analytics',icon:'⌁',label:'İstatistikler',color:'stats'},
  {page:'settings',icon:'⚙',label:'Ayarlar',color:'settings'}
];
function renderQuickDock(){
  let items=PB_QUICK_DOCK_DEFAULT;
  try{const saved=JSON.parse(localStorage.getItem('parcanibul-quick-dock-items')||'null');if(Array.isArray(saved)&&saved.length>=1&&saved.length<=6)items=saved}catch{}
  quickDock.innerHTML=items.slice(0,6).map(x=>`<button data-page-link="${x.page}" data-dock-color="${x.color||'home'}" data-tooltip="${x.label}" aria-label="${x.label}">${x.icon||'•'}${x.badge?`<b>${x.badge}</b>`:''}<small>${x.label}</small></button>`).join('');
  quickDock.querySelectorAll('[data-page-link]').forEach(button=>button.onclick=()=>page(button.dataset.pageLink));
}
renderQuickDock();
window.PB_QUICK_DOCK={defaults:PB_QUICK_DOCK_DEFAULT,save(items){if(!Array.isArray(items)||!items.length)return;localStorage.setItem('parcanibul-quick-dock-items',JSON.stringify(items.slice(0,6)));renderQuickDock()},reset(){localStorage.removeItem('parcanibul-quick-dock-items');renderQuickDock()}};
const printDocumentHtmlBase=printDocumentHtml;printDocumentHtml=function(type,order,item){if(type!=='shipping-products')return printDocumentHtmlBase(type,order,item);return printDocumentHtmlBase('shipping',order,item).replaceAll('Kargo Gönderi Formu','Ürün Özellikli Kargo Formu').replace('</section>',`<hr><h2>ÜRÜN BİLGİLERİ</h2><p><b>${item.name}</b></p><p>Stok kodu: ${item.code}</p><p>Adet: ${item.qty}</p></section>`)};
const openOrderDetailIdeaPrint=openOrderDetail;openOrderDetail=function(order){openOrderDetailIdeaPrint(order);const actions=$('#order-detail-view .order-print-actions');if(!actions)return;let invoice=[...actions.querySelectorAll('button')].find(button=>button.textContent.includes('Fatura'));if(invoice&&!actions.querySelector('[data-idea-product-print]'))invoice.insertAdjacentHTML('beforebegin','<button class="outline" data-idea-product-print>▣ Kargo bilgisini (Ürün özellikli) yazdır</button>');const printMap=[['Sipariş detayını','order'],['Ürün özellikli','shipping-products'],['Kargo bilgisini','shipping'],['Fatura','invoice']];actions.querySelectorAll('button').forEach(button=>{let found=printMap.find(([label])=>button.textContent.includes(label));if(found)button.onclick=()=>openOrderPrint(found[1],order)})};const restoredIdeaOrder=sessionStorage.getItem('parcanibul-open-order');if(restoredIdeaOrder&&location.hash==='#orders')openOrderDetail(orders.find(order=>order.id===restoredIdeaOrder));
openOrderPrint=function(type,order){const item=orderDetailItem(order),documentHtml=printDocumentHtml(type,order,item),printWindow=window.open('','_blank');if(!printWindow){const modal=$('#print-preview-modal');if(modal)modal.classList.add('open');return toast('Tarayıcı çıktı sekmesini engelledi')};printWindow.document.open();printWindow.document.write(documentHtml.replace('</body>','<div class="print-actions"><button onclick="window.print()">Yazdır</button><button onclick="window.close()">Kapat</button></div><style>.print-actions{position:fixed;right:22px;bottom:22px;display:flex;gap:8px;padding:10px;border-radius:10px;background:#fff;box-shadow:0 8px 30px #0002}.print-actions button{padding:10px 18px;border:0;border-radius:7px;background:#4324e7;color:#fff;font-weight:700;cursor:pointer}.print-actions button+button{background:#e9edf2;color:#182027}@media print{.print-actions{display:none}}</style></body>'));printWindow.document.close();printWindow.focus()};
const openOrderDetailStoreLink=openOrderDetail;openOrderDetail=function(order){openOrderDetailStoreLink(order);const productCell=$('#order-detail-view .order-cart-table tbody td:first-child'),item=orderDetailItem(order);if(productCell&&!productCell.querySelector('.store-product-link'))productCell.insertAdjacentHTML('beforeend',` <a class="store-product-link" href="index.html?urun=${encodeURIComponent(item.name)}" target="_blank" title="Ürünü mağazada görüntüle" aria-label="Ürünü mağazada görüntüle">↗</a>`)};if(restoredIdeaOrder&&location.hash==='#orders')openOrderDetail(orders.find(order=>order.id===restoredIdeaOrder));
const openOrderDetailDeliveryEdit=openOrderDetail;openOrderDetail=function(order){openOrderDetailDeliveryEdit(order);const cards=[...$$('#order-detail-view .order-editor-card')],addressCard=cards.find(card=>card.querySelector('h3')?.textContent.includes('Teslimat ve Fatura'));if(!addressCard)return;let title=addressCard.querySelector('h3');title.parentElement?.classList.add('delivery-edit-head');if(!addressCard.querySelector('#manual-delivery-edit'))title.insertAdjacentHTML('afterend','<button type="button" class="outline" id="manual-delivery-edit">✎ Manuel düzenle</button>');const sections=addressCard.querySelectorAll('.address-grid section'),delivery=sections[0],invoice=sections[1];if(delivery&&!delivery.querySelector('[name="deliveryCountry"]'))delivery.insertAdjacentHTML('beforeend',`<div class="delivery-extra-fields"><label>Ülke *<select name="deliveryCountry"><option>Türkiye</option></select></label><label>İl *<input name="deliveryCity" value="${order.deliveryCity||''}"></label><label>İlçe *<input name="deliveryDistrict" value="${order.deliveryDistrict||''}"></label><label>Posta kodu<input name="deliveryPostal" value="${order.deliveryPostal||''}"></label></div>`);if(invoice&&!invoice.querySelector('[name="invoiceCountry"]'))invoice.insertAdjacentHTML('beforeend',`<div class="delivery-extra-fields"><label>Ülke<select name="invoiceCountry"><option>Türkiye</option></select></label><label>İl<input name="invoiceCity" value="${order.invoiceCity||''}"></label><label>İlçe<input name="invoiceDistrict" value="${order.invoiceDistrict||''}"></label><label>Posta kodu<input name="invoicePostal" value="${order.invoicePostal||''}"></label><label>Fatura tipi<select name="invoiceType"><option>Kişisel</option><option>Kurumsal</option></select></label><label>TC kimlik / Vergi no<input name="taxIdentity" value="${order.taxIdentity||''}"></label><label>Vergi dairesi<input name="taxOffice" value="${order.taxOffice||''}"></label></div>`);const controls=[...addressCard.querySelectorAll('input,textarea,select')];const setEditMode=enabled=>{addressCard.classList.toggle('manual-editing',enabled);controls.forEach(control=>{if(control.tagName==='SELECT')control.disabled=!enabled;else control.readOnly=!enabled});$('#manual-delivery-edit').textContent=enabled?'✓ Bilgileri kaydet':'✎ Manuel düzenle'};setEditMode(false);$('#manual-delivery-edit').onclick=()=>{const editing=addressCard.classList.contains('manual-editing');if(!editing){setEditMode(true);controls[0]?.focus();return}order.name=$('#detail-customer').value;order.email=$('#detail-email').value;order.phone=$('#detail-phone').value;order.address=$('#detail-address').value;['deliveryCity','deliveryDistrict','deliveryPostal','invoiceCity','invoiceDistrict','invoicePostal','invoiceType','taxIdentity','taxOffice'].forEach(key=>order[key]=addressCard.querySelector(`[name="${key}"]`)?.value||'');setEditMode(false);toast('Teslimat ve fatura bilgileri güncellendi')}};if(restoredIdeaOrder&&location.hash==='#orders')openOrderDetail(orders.find(order=>order.id===restoredIdeaOrder));
const printDocumentHtmlA5=printDocumentHtml;printDocumentHtml=function(type,order,item){return printDocumentHtmlA5(type,order,item).replace('</style>',`@page{size:A5 portrait;margin:9mm}html,body{width:148mm;min-height:210mm}body{padding:7mm;font-size:11px}header{margin-bottom:14px;padding-bottom:10px}h1{font-size:19px}.meta,.columns{gap:7px;margin:10px 0}.meta span,.columns section{padding:9px}table{margin-top:12px;table-layout:fixed}th,td{padding:7px;overflow-wrap:anywhere}.totals{width:68mm;margin-top:10px}.label{width:100%;margin:0;padding:10mm;border-width:2px}.label strong{font-size:21px}.label p{font-size:13px}@media print{html,body{width:auto;min-height:auto}body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.print-actions{display:none!important}} </style>`)};

/* Sipariş listesi: toplu işlemler ve IdeaSoft benzeri ayrı çıktı sayfası */
const orderSelection=new Set();
const orderPanel=$('#orders .order-panel');
if(orderPanel&&!$('#order-bulk-bar'))orderPanel.querySelector('.order-pager').insertAdjacentHTML('beforebegin',`<div class="order-bulk-bar" id="order-bulk-bar"><b><span id="order-bulk-count">0</span> sipariş seçildi</b><label>Toplu durum<select id="order-bulk-status"><option value="">Durum seçiniz</option>${orderStatuses.map(s=>`<option>${s}</option>`).join('')}</select></label><button class="outline" id="order-bulk-print">▣ Toplu yazdır</button><button class="outline" id="order-bulk-export">↓ Dışa aktar</button><button class="danger-button" id="order-bulk-delete">Sil</button></div>`);
function selectedOrders(){return orders.filter(order=>orderSelection.has(order.id))}
function refreshOrderSelection(){const checks=[...$$('#orders-body tr[data-order-id] input[type="checkbox"]')];checks.forEach(check=>{const id=check.closest('tr').dataset.orderId;check.checked=orderSelection.has(id);check.closest('tr').classList.toggle('selected',check.checked)});const all=$('.orders-table thead input[type="checkbox"]');const selected=checks.filter(check=>check.checked).length;if(all){all.checked=checks.length>0&&selected===checks.length;all.indeterminate=selected>0&&selected<checks.length}$('#order-bulk-count').textContent=orderSelection.size;$('#order-bulk-bar').classList.toggle('show',orderSelection.size>0)}
$('#orders-body').addEventListener('change',event=>{const check=event.target.closest('input[type="checkbox"]');if(!check)return;const id=check.closest('tr')?.dataset.orderId;if(!id)return;check.checked?orderSelection.add(id):orderSelection.delete(id);refreshOrderSelection()});
$('.orders-table thead input[type="checkbox"]').addEventListener('change',event=>{$$('#orders-body tr[data-order-id]').forEach(row=>event.target.checked?orderSelection.add(row.dataset.orderId):orderSelection.delete(row.dataset.orderId));refreshOrderSelection()});
const renderOrdersWithSelection=renderOrders;renderOrders=function(...args){renderOrdersWithSelection(...args);refreshOrderSelection()};renderOrders();
function csvEscape(value){return `"${String(value??'').replaceAll('"','""')}"`}
function downloadOrders(list,name='siparisler'){const csv=['ID,Referans,Müşteri,E-posta,Durum,Ödeme,Tarih,Toplam',...list.map(o=>[o.id,o.ref,o.name,o.email,o.status,o.payment,o.date,o.amount].map(csvEscape).join(','))].join('\n');const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));link.download=`${name}.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
function orderPrintPage(list,type='order'){const documents=list.map(order=>{const html=printDocumentHtml(type,order,orderDetailItem(order));return `<article class="print-sheet">${html.match(/<body>([\s\S]*)<\/body>/)?.[1]||''}</article>`}).join('');return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Toplu Sipariş Çıktısı</title><style>*{box-sizing:border-box}body{margin:0;background:#f2f4f7;color:#17202f;font:14px Arial}.output-toolbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;margin:18px;padding:18px 22px;border:1px solid #d8dde5;border-radius:8px;background:#fff}.output-toolbar h1{margin:0;font-size:22px}.output-actions{display:flex;gap:10px}.output-actions button{padding:12px 18px;border:0;border-radius:7px;background:#111827;color:#fff;font-weight:700;cursor:pointer}.output-actions .back{background:#e5e7eb;color:#111827}.print-area{display:grid;justify-content:center;gap:22px;padding:28px}.print-sheet{width:148mm;min-height:210mm;padding:9mm;background:#fff;border:1px solid #9ba5b3;box-shadow:0 8px 25px #26384a18}.print-sheet header{display:flex;justify-content:space-between;align-items:end;border-bottom:3px solid #17202f;padding-bottom:12px;margin-bottom:14px}.print-sheet h1{font-size:20px}.print-sheet .meta,.print-sheet .columns{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}.print-sheet .columns{grid-template-columns:1fr 1fr}.print-sheet .meta span,.print-sheet .columns section{padding:9px;border:1px solid #aab2bf}.print-sheet .meta b{display:block;font-size:9px}.print-sheet table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:12px}.print-sheet th,.print-sheet td{padding:7px;border:1px solid #aab2bf;overflow-wrap:anywhere}.print-sheet .totals{width:68mm;margin:10px 0 0 auto}.print-sheet .totals span{display:flex;justify-content:space-between;padding:7px;border-bottom:1px solid #aab2bf}.output-count{text-align:center;padding:0 0 30px;color:#526071}@page{size:A5 portrait;margin:8mm}@media print{body{background:#fff}.output-toolbar,.output-count{display:none!important}.print-area{display:block;padding:0}.print-sheet{width:auto;min-height:0;padding:0;border:0;box-shadow:none;break-inside:avoid;page-break-inside:avoid;break-after:page;page-break-after:always}.print-sheet:last-child{break-after:auto;page-break-after:auto}}</style></head><body><div class="output-toolbar"><h1>${list.length>1?'Toplu Sipariş Çıktısı':'Sipariş Çıktısı'}</h1><div class="output-actions"><button class="back" onclick="window.close()">Listeye Dön</button><button onclick="window.print()">Yazdır</button></div></div><main class="print-area">${documents}</main><p class="output-count">Toplam ${list.length} sipariş basıma hazırlandı.</p></body></html>`}
function openOrdersPrint(list,type='order'){if(!list.length)return toast('Önce en az bir sipariş seçin');const output=window.open('','_blank');if(!output)return toast('Tarayıcı çıktı sekmesini engelledi');output.document.open();output.document.write(orderPrintPage(list,type));output.document.close();output.focus()}
openOrderPrint=function(type,order){openOrdersPrint([order],type)};
$('#order-bulk-status').addEventListener('change',event=>{if(!event.target.value)return;selectedOrders().forEach(order=>order.status=event.target.value);toast(`${orderSelection.size} siparişin durumu güncellendi`);renderOrders();event.target.value=''});
$('#order-bulk-print').onclick=()=>openOrdersPrint(selectedOrders());
$('#order-bulk-export').onclick=()=>downloadOrders(selectedOrders(),'secilen-siparisler');
$('#order-bulk-delete').onclick=()=>confirmDelete(`${orderSelection.size} sipariş`,()=>{for(let i=orders.length-1;i>=0;i--)if(orderSelection.has(orders[i].id))orders.splice(i,1);orderSelection.clear();renderOrders();toast('Seçilen siparişler silindi')});
const orderExportButton=$('#orders>.page-title .outline');if(orderExportButton){orderExportButton.id='export-orders';orderExportButton.onclick=()=>downloadOrders(orders,'tum-siparisler')}

/* Hızlı erişim ikonlarında açıklamalı ipucu */
quickDock.querySelectorAll('button').forEach(button=>{const label=button.querySelector('small')?.textContent.trim()||button.getAttribute('aria-label')||'Hızlı işlem';button.dataset.tooltip=label;button.title=label;button.setAttribute('aria-label',label)});

/* Safari A5: kart yüksekliği ve son sayfa kırılması boş sayfa üretmesin */
const orderPrintPageSafari=orderPrintPage;
orderPrintPage=function(list,type='order'){return orderPrintPageSafari(list,type).replace('@media print{body{background:#fff}.output-toolbar,.output-count{display:none!important}.print-area{display:block;padding:0}.print-sheet{width:auto;min-height:0;padding:0;border:0;box-shadow:none;break-inside:avoid;page-break-inside:avoid;break-after:page;page-break-after:always}.print-sheet:last-child{break-after:auto;page-break-after:auto}}','@media print{html,body{width:auto!important;height:auto!important;min-height:0!important}body{background:#fff}.output-toolbar,.output-count{display:none!important}.print-area{display:block!important;padding:0!important}.print-sheet{display:block!important;width:auto!important;height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0!important;border:0!important;box-shadow:none!important;overflow:visible!important;break-inside:avoid!important;page-break-inside:avoid!important;break-after:auto!important;page-break-after:auto!important}.print-sheet:not(:last-child){break-after:page!important;page-break-after:always!important}}')};

/* A5 çıktıyı 3-4 ürün ve uzun adresler için sıkılaştır */
const orderPrintPageCompact=orderPrintPage;
orderPrintPage=function(list,type='order'){return orderPrintPageCompact(list,type).replace('</head>',`<style>
.print-sheet{width:132mm;min-height:190mm;padding:6mm;font-size:9px;line-height:1.25;overflow:hidden}
.print-sheet header{padding-bottom:6px;margin-bottom:7px;border-bottom-width:2px}.print-sheet header h1{margin:2px 0;font-size:16px}.print-sheet header b{font-size:13px}
.print-sheet .meta,.print-sheet .columns{gap:4px;margin:6px 0}.print-sheet .meta span,.print-sheet .columns section{padding:5px}.print-sheet .columns p{margin:3px 0;line-height:1.25}.print-sheet .columns h3{margin:0 0 4px;font-size:10px}
.print-sheet table{margin-top:6px;font-size:8px}.print-sheet th,.print-sheet td{padding:4px 5px;line-height:1.2}.print-sheet th:first-child,.print-sheet td:first-child{width:48%}
.print-sheet .totals{width:58mm;margin-top:5px}.print-sheet .totals span{padding:4px 6px}.print-sheet .label{width:100%;margin:0;padding:6mm}.print-sheet .label strong{font-size:16px}.print-sheet .label p{font-size:10px}
@media(max-width:700px){.print-area{padding:12px}.print-sheet{width:min(132mm,100%);padding:5mm}.output-toolbar{margin:8px;padding:12px}.output-toolbar h1{font-size:16px}}
@media print{.print-sheet{font-size:8.5px!important;line-height:1.18!important}.print-sheet header{margin-bottom:5px!important}.print-sheet .meta,.print-sheet .columns{margin:4px 0!important}.print-sheet table{margin-top:4px!important}.print-sheet th,.print-sheet td{padding:3px 4px!important}}
</style></head>`)};

/* IdeaSoft benzeri kullanıcı / rol / modül bazlı yetkilendirme */
const rbacModules=['Ana Sayfa','Katalog','Siparişler','İçerik & Pazarlama','Üye ve Bayiler','Entegrasyonlar','İstatistikler','Ayarlar'];
const rbacActions=['Görüntüle','Ekle','Düzenle','Sil'];
const defaultRolePermissions={
  'Yönetici':Object.fromEntries(rbacModules.map(m=>[m,[...rbacActions]])),
  'Depo':{'Ana Sayfa':['Görüntüle'],'Katalog':['Görüntüle','Düzenle'],'Siparişler':['Görüntüle','Düzenle']},
  'Muhasebe':{'Ana Sayfa':['Görüntüle'],'Siparişler':['Görüntüle','Düzenle'],'Üye ve Bayiler':['Görüntüle'],'İstatistikler':['Görüntüle'],'Ayarlar':['Görüntüle']},
  'Müşteri Hizmetleri':{'Ana Sayfa':['Görüntüle'],'Siparişler':['Görüntüle','Düzenle'],'Üye ve Bayiler':['Görüntüle','Ekle','Düzenle'],'İçerik & Pazarlama':['Görüntüle']},
  'İçerik Editörü':{'Ana Sayfa':['Görüntüle'],'Katalog':['Görüntüle','Düzenle'],'İçerik & Pazarlama':['Görüntüle','Ekle','Düzenle']},
  'Görüntüleyici':Object.fromEntries(rbacModules.map(m=>[m,['Görüntüle']]))
};
let panelRoles={...structuredClone(defaultRolePermissions),...(JSON.parse(localStorage.getItem('parcanibul-rbac-roles')||'null')||{})};
let panelUsers=JSON.parse(localStorage.getItem('parcanibul-rbac-users')||'null')||[
  {name:'Recep Yılmaz',username:'recep',email:'recep@parcanibul.com',role:'Yönetici',active:true},
  {name:'Sipariş Yöneticisi',username:'siparis',email:'siparis@parcanibul.com',role:'Sipariş Yöneticisi',active:true},
  {name:'Katalog Yöneticisi',username:'katalog',email:'katalog@parcanibul.com',role:'Katalog Yöneticisi',active:true}
];
panelUsers=panelUsers.map(u=>({...u,role:panelRoles[u.role]?u.role:(/sipariş/i.test(u.role||'')?'Müşteri Hizmetleri':/katalog/i.test(u.role||'')?'İçerik Editörü':'Yönetici')}));
let activePanelRole=localStorage.getItem('parcanibul-active-role')||'Yönetici';
if(!panelRoles[activePanelRole])activePanelRole='Yönetici';
function saveRbac(){localStorage.setItem('parcanibul-rbac-roles',JSON.stringify(panelRoles));localStorage.setItem('parcanibul-rbac-users',JSON.stringify(panelUsers));localStorage.setItem('parcanibul-active-role',activePanelRole)}
function permissionChecked(role,module,action){
  const activeUser=panelUsers.find(u=>u.active!==false&&u.role===role);
  const source=activeUser?.permissions||panelRoles[role]||{};
  return(source[module]||[]).includes(action)
}
function renderUsersRoles(){const root=$('#module-page');root.innerHTML=`<div class="page-title"><div><small>AYARLAR</small><h1>Kullanıcılar ve Roller</h1><p>Panel kullanıcılarını ve modül bazlı işlem yetkilerini yönetin.</p></div><button class="primary" id="rbac-add-user">＋ Kullanıcı Ekle</button></div><div class="rbac-role-test card"><div><b>Panelde aktif rol</b><small>Seçilen rolün erişimlerini anında deneyin.</small></div><select id="active-role-select">${Object.keys(panelRoles).map(r=>`<option${r===activePanelRole?' selected':''}>${r}</option>`).join('')}</select></div><div class="rbac-layout"><article class="card rbac-users"><div class="card-head"><div><h2>Kullanıcılar</h2><p>Kullanıcı rollerini ve hesap durumlarını belirleyin.</p></div></div><div class="scroll"><table><thead><tr><th>KULLANICI</th><th>E-POSTA</th><th>ROL</th><th>DURUM</th><th></th></tr></thead><tbody>${panelUsers.map((u,i)=>`<tr data-user-index="${i}"><td><b>${u.name}</b><small>@${u.username}</small></td><td>${u.email}</td><td><select class="user-role">${Object.keys(panelRoles).map(r=>`<option${r===u.role?' selected':''}>${r}</option>`).join('')}</select></td><td><label class="mini-switch"><input class="user-active" type="checkbox"${u.active?' checked':''}><span>${u.active?'Aktif':'Pasif'}</span></label></td><td><button class="more danger rbac-delete-user" title="Kullanıcıyı sil">⌫</button></td></tr>`).join('')}</tbody></table></div></article><article class="card rbac-permissions"><div class="card-head"><div><h2>Rol Yetkileri</h2><p>Her modül için işlem izinlerini ayrı ayrı seçin.</p></div><select id="permission-role-select">${Object.keys(panelRoles).map(r=>`<option>${r}</option>`).join('')}</select></div><div class="scroll"><table class="permission-table"><thead><tr><th>MODÜL</th>${rbacActions.map(a=>`<th>${a}</th>`).join('')}</tr></thead><tbody id="permission-body"></tbody></table></div><div class="settings-savebar"><button class="outline" id="rbac-reset">Varsayılana dön</button><button class="primary" id="rbac-save">Yetkileri kaydet</button></div></article></div>`;renderPermissionMatrix();$('#permission-role-select').onchange=renderPermissionMatrix;$('#active-role-select').onchange=e=>{activePanelRole=e.target.value;saveRbac();applyRbac();toast(`${activePanelRole} rolü uygulanıyor`)};$$('.user-role').forEach(x=>x.onchange=()=>{panelUsers[+x.closest('tr').dataset.userIndex].role=x.value;saveRbac();toast('Kullanıcı rolü güncellendi')});$$('.user-active').forEach(x=>x.onchange=()=>{let user=panelUsers[+x.closest('tr').dataset.userIndex];user.active=x.checked;x.nextElementSibling.textContent=x.checked?'Aktif':'Pasif';saveRbac()});$$('.rbac-delete-user').forEach(x=>x.onclick=()=>{let i=+x.closest('tr').dataset.userIndex;confirmDelete(panelUsers[i].name,()=>{panelUsers.splice(i,1);saveRbac();renderUsersRoles()})});$('#rbac-add-user').onclick=()=>openRbacUserModal();$('#rbac-save').onclick=()=>{collectPermissionMatrix();saveRbac();applyRbac();toast('Rol yetkileri kaydedildi')};$('#rbac-reset').onclick=()=>{panelRoles=structuredClone(defaultRolePermissions);saveRbac();renderUsersRoles();applyRbac();toast('Varsayılan rol yetkileri yüklendi')}}
function renderPermissionMatrix(){const role=$('#permission-role-select').value;$('#permission-body').innerHTML=rbacModules.map(module=>`<tr><td><b>${module}</b></td>${rbacActions.map(action=>`<td><input type="checkbox" data-module-name="${module}" data-action="${action}"${permissionChecked(role,module,action)?' checked':''}></td>`).join('')}</tr>`).join('')}
function collectPermissionMatrix(){const role=$('#permission-role-select').value;panelRoles[role]=Object.fromEntries(rbacModules.map(module=>[module,[...$$(`#permission-body input[data-module-name="${module}"]:checked`)].map(x=>x.dataset.action)]))}
function openRbacUserModal(){document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="rbac-user-modal"><div class="modal-box rbac-user-box"><div class="modal-head"><div><small>PANEL KULLANICISI</small><h2>Yeni kullanıcı</h2></div><button class="rbac-user-close">×</button></div><div class="record-fields"><label>Adı soyadı<input id="rbac-user-name"></label><label>Kullanıcı adı<input id="rbac-user-name-id"></label><label>E-posta<input id="rbac-user-email" type="email"></label><label>Rol<select id="rbac-user-role">${Object.keys(panelRoles).map(r=>`<option>${r}</option>`).join('')}</select></label></div><div class="modal-actions"><button class="outline rbac-user-close">Vazgeç</button><button class="primary" id="rbac-user-save">Kullanıcıyı kaydet</button></div></div></div>`);$$('.rbac-user-close').forEach(x=>x.onclick=()=>$('#rbac-user-modal').remove());$('#rbac-user-save').onclick=()=>{const name=$('#rbac-user-name').value.trim(),username=$('#rbac-user-name-id').value.trim(),email=$('#rbac-user-email').value.trim();if(!name||!username||!email)return toast('Ad, kullanıcı adı ve e-posta zorunludur');panelUsers.push({name,username,email,role:$('#rbac-user-role').value,active:true});saveRbac();$('#rbac-user-modal').remove();renderUsersRoles();toast('Kullanıcı eklendi')}}
function navModuleName(element){const group=element.closest('.nav-group')?.querySelector('.group-toggle')?.textContent.replace('⌄','').trim();return group||({'dashboard':'Ana Sayfa','products':'Katalog','categories':'Katalog','orders':'Siparişler','customers':'Üye ve Bayiler','analytics':'İstatistikler','shipping':'Ayarlar','settings':'Ayarlar','mail-settings':'Ayarlar'}[element.dataset.page||element.dataset.pageLink]||element.dataset.module)}
function applyRbac(){const admin=activePanelRole==='Yönetici';$$('.side-nav [data-page],.side-nav [data-module],.quick-dock [data-page-link],.quick-dock [data-module]').forEach(el=>{const module=navModuleName(el);el.classList.toggle('rbac-hidden',!admin&&!permissionChecked(activePanelRole,module,'Görüntüle'))});document.body.dataset.activeRole=activePanelRole;const roleLabel=$('.profile small')||$('#admin-profile-menu .admin-profile-menu-head small');if(roleLabel)roleLabel.textContent=activePanelRole}
document.addEventListener('click',event=>{if(activePanelRole==='Yönetici')return;const button=event.target.closest('button');if(!button)return;const action=button.matches('.danger-button,.danger,[class*="delete"],[id*="delete"],[class*="remove"]')?'Sil':button.matches('.primary,[id*="save"],[class*="edit"],[data-open-product]')?'Düzenle':null;if(!action)return;const pageModule={'products':'Katalog','orders':'Siparişler','customers':'Üye ve Bayiler','categories':'Katalog','shipping':'Ayarlar','settings':'Ayarlar','module-page':$('#module-title')?.textContent==='Kullanıcılar'?'Ayarlar':navModuleName(button)}[$('.page.active')?.id]||'Ayarlar';if(!permissionChecked(activePanelRole,pageModule,action)){event.preventDefault();event.stopImmediatePropagation();toast(`${activePanelRole} rolünün ${action.toLocaleLowerCase('tr')} yetkisi yok`) }},true);
const openModuleRbac=openModule;openModule=function(name,button){openModuleRbac(name,button);if(name==='Kullanıcılar')renderUsersRoles()};applyRbac();

/* IdeaSoft düzeni: kullanıcı listesi ve roller ayrı ekranlar */
renderUsersRoles=function(){const root=$('#module-page');root.innerHTML=`<div class="page-title"><div><small>AYARLAR</small><h1>Kullanıcılar</h1><p>Panel kullanıcılarını, rollerini ve hesap durumlarını yönetin.</p></div><div class="page-actions"><button class="primary" id="rbac-add-user">＋ Kullanıcı Ekle</button><button class="outline" id="rbac-open-roles">▣ Kullanıcı Rolleri</button></div></div><div class="rbac-role-test card"><div><b>Panelde aktif rol</b><small>Yetkileri denemek için panelde uygulanacak rolü seçin.</small></div><select id="active-role-select">${Object.keys(panelRoles).map(r=>`<option${r===activePanelRole?' selected':''}>${r}</option>`).join('')}</select></div><article class="card rbac-users"><div class="tabs"><button class="active">Tümü <span>${panelUsers.length}</span></button></div><div class="toolbar"><button class="outline" id="rbac-user-filter">☷ Filtreler</button><label class="search"><span>⌕</span><input id="rbac-user-search" placeholder="Adı, soyadı, kullanıcı adı veya e-postaya göre arayın"></label></div><div class="scroll"><table><thead><tr><th><input type="checkbox" id="rbac-user-all"></th><th>ID</th><th>KULLANICI ADI</th><th>ROLÜ</th><th>E-POSTA</th><th>DURUMU</th><th></th></tr></thead><tbody id="rbac-user-body">${panelUsers.map((u,i)=>`<tr data-user-index="${i}"><td><input type="checkbox" class="rbac-user-check"></td><td>${i+1}</td><td><b>${u.username}</b><small>${u.name}</small></td><td><select class="user-role">${Object.keys(panelRoles).map(r=>`<option${r===u.role?' selected':''}>${r}</option>`).join('')}</select></td><td>${u.email}</td><td><label class="mini-switch"><input class="user-active" type="checkbox"${u.active?' checked':''}><span>${u.active?'Aktif':'Pasif'}</span></label></td><td><button class="more danger rbac-delete-user" title="Kullanıcıyı sil">⌫</button></td></tr>`).join('')}</tbody></table></div><div class="rbac-record-count">Kayıt Sayısı: ${panelUsers.length}</div></article>`;$('#active-role-select').onchange=e=>{activePanelRole=e.target.value;saveRbac();applyRbac();toast(`${activePanelRole} rolü uygulandı`)};$('#rbac-open-roles').onclick=renderRoleList;$('#rbac-add-user').onclick=openRbacUserModal;$('#rbac-user-search').oninput=e=>{$$('#rbac-user-body tr').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('tr').includes(e.target.value.toLocaleLowerCase('tr')))};$('#rbac-user-all').onchange=e=>$$('.rbac-user-check').forEach(x=>x.checked=e.target.checked);$$('.user-role').forEach(x=>x.onchange=()=>{panelUsers[+x.closest('tr').dataset.userIndex].role=x.value;saveRbac();toast('Kullanıcı rolü güncellendi')});$$('.user-active').forEach(x=>x.onchange=()=>{let user=panelUsers[+x.closest('tr').dataset.userIndex];user.active=x.checked;x.nextElementSibling.textContent=x.checked?'Aktif':'Pasif';saveRbac()});$$('.rbac-delete-user').forEach(x=>x.onclick=()=>{let i=+x.closest('tr').dataset.userIndex;confirmDelete(panelUsers[i].name,()=>{panelUsers.splice(i,1);saveRbac();renderUsersRoles()})})};
function renderRoleList(){const root=$('#module-page');root.innerHTML=`<div class="page-title"><div><button class="back-link" id="rbac-back-users">← Kullanıcılar</button><small>AYARLAR</small><h1>Kullanıcı Rolleri</h1><p>Rolleri ve bu rolleri kullanan hesapları yönetin.</p></div><button class="primary" id="rbac-add-role">＋ Kullanıcı Rolü Ekle</button></div><article class="card rbac-users"><div class="tabs"><button class="active">Tümü <span>${Object.keys(panelRoles).length}</span></button></div><div class="toolbar"><label class="search"><span>⌕</span><input id="rbac-role-search" placeholder="Rol adına göre arayın"></label></div><div class="scroll"><table><thead><tr><th></th><th>ID</th><th>ROL ADI</th><th>KULLANICI SAYISI</th><th></th></tr></thead><tbody id="rbac-role-body">${Object.keys(panelRoles).map((role,i)=>`<tr data-role="${role}"><td><input type="checkbox"></td><td>${i+1}</td><td><button class="text-link rbac-edit-role"><b>${role}</b></button></td><td>${panelUsers.filter(u=>u.role===role).length}</td><td><button class="more rbac-edit-role" title="Rol yetkilerini düzenle">✎</button></td></tr>`).join('')}</tbody></table></div><div class="rbac-record-count">Kayıt Sayısı: ${Object.keys(panelRoles).length}</div></article>`;$('#rbac-back-users').onclick=renderUsersRoles;$('#rbac-role-search').oninput=e=>$$('#rbac-role-body tr').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('tr').includes(e.target.value.toLocaleLowerCase('tr')));$$('.rbac-edit-role').forEach(x=>x.onclick=()=>renderRoleEditor(x.closest('tr').dataset.role));$('#rbac-add-role').onclick=()=>{const role=prompt('Yeni rol adı');if(!role||panelRoles[role])return;panelRoles[role]={};saveRbac();renderRoleEditor(role)}}
function renderRoleEditor(role){const root=$('#module-page');root.innerHTML=`<div class="page-title"><div><button class="back-link" id="rbac-back-roles">← Kullanıcı Rolleri</button><small>KULLANICI ROLÜ</small><h1>${role}</h1><p>Bu rolün erişebileceği modülleri ve yapabileceği işlemleri seçin.</p></div></div><article class="card rbac-permissions"><div class="card-head"><div><h2>Yetkilendirme</h2><p>Görüntüleme, ekleme, düzenleme ve silme izinleri ayrı uygulanır.</p></div></div><div class="scroll"><table class="permission-table"><thead><tr><th>MODÜL</th>${rbacActions.map(a=>`<th>${a}</th>`).join('')}</tr></thead><tbody id="permission-body">${rbacModules.map(module=>`<tr><td><b>${module}</b></td>${rbacActions.map(action=>`<td><input type="checkbox" data-module-name="${module}" data-action="${action}"${permissionChecked(role,module,action)?' checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="settings-savebar"><button class="outline" id="rbac-back-roles-bottom">Vazgeç</button><button class="primary" id="rbac-save-role">Değişiklikleri Kaydet</button></div></article>`;$('#rbac-back-roles').onclick=$('#rbac-back-roles-bottom').onclick=renderRoleList;$('#rbac-save-role').onclick=()=>{panelRoles[role]=Object.fromEntries(rbacModules.map(module=>[module,[...$$(`#permission-body input[data-module-name="${module}"]:checked`)].map(x=>x.dataset.action)]));saveRbac();applyRbac();toast('Rol yetkileri kaydedildi');renderRoleList()}}

/* Yenilemede açık sayfa, alt menü ve detay görünümünü koru */
const panelViewKey='parcanibul-view-state';
function savePanelView(extra={}){const old=JSON.parse(sessionStorage.getItem(panelViewKey)||'{}'),active=$('.page.active');sessionStorage.setItem(panelViewKey,JSON.stringify({...old,page:active?.id||location.hash.slice(1)||'dashboard',hash:location.hash,...extra}))}
const pageWithViewState=page;page=function(id){pageWithViewState(id);savePanelView({page:id,module:id==='module-page'?$('#module-title')?.textContent:null})};
const openModuleWithViewState=openModule;openModule=function(name,button){openModuleWithViewState(name,button);savePanelView({page:$('.page.active')?.id||'module-page',module:name})};
window.addEventListener('beforeunload',()=>savePanelView());
window.addEventListener('hashchange',()=>{const target=location.hash.slice(1);if(restorablePages.includes(target)&&!$('.page.active')?.matches(`#${target}`))page(target)});
const savedPanelView=JSON.parse(sessionStorage.getItem(panelViewKey)||'{}');
/* Adresteki geçerli hash her zaman önceliklidir. Eski oturum kaydı yalnızca
   modül sayfasının hangi alt ekranı göstereceğini hatırlamak için kullanılır. */
const requestedPanelPage=location.hash.slice(1);
if(requestedPanelPage==='module-page'&&savedPanelView.module){const savedModuleButton=[...$$('[data-module]')].find(button=>button.dataset.module===savedPanelView.module);if(savedModuleButton)openModule(savedPanelView.module,savedModuleButton)}
else if(!requestedPanelPage&&savedPanelView.page&&restorablePages.includes(savedPanelView.page)&&savedPanelView.page!==$('.page.active')?.id)page(savedPanelView.page);

/* module-page tek başına yeterli değildir; açık alt menüyü ayrıca sakla */
const currentModuleKey='parcanibul-current-module';
const openModuleRemembered=openModule;
openModule=function(name,button){localStorage.setItem(currentModuleKey,name);openModuleRemembered(name,button);savePanelView({page:$('.page.active')?.id||'module-page',module:name})};
function restoreRememberedModule(){if(location.hash!=='#module-page')return;const state=JSON.parse(sessionStorage.getItem(panelViewKey)||'{}'),name=state.module||localStorage.getItem(currentModuleKey);if(!name)return page('settings');const button=[...$$('[data-module]')].find(item=>item.dataset.module===name);if(button)openModule(name,button);else page('settings')}
restoreRememberedModule();

/* Kullanıcı/rol alt ekranını da yenilemede koru */
const renderUsersRolesRemembered=renderUsersRoles;renderUsersRoles=function(){sessionStorage.setItem('parcanibul-rbac-view','users');$('.breadcrumb').textContent='Kullanıcılar';renderUsersRolesRemembered()};
const renderRoleListRemembered=renderRoleList;renderRoleList=function(){sessionStorage.setItem('parcanibul-rbac-view','roles');$('.breadcrumb').textContent='Kullanıcı Rolleri';renderRoleListRemembered()};
const renderRoleEditorRemembered=renderRoleEditor;renderRoleEditor=function(role){sessionStorage.setItem('parcanibul-rbac-view',`role:${role}`);$('.breadcrumb').textContent=role;renderRoleEditorRemembered(role)};
if(location.hash==='#module-page'&&(localStorage.getItem(currentModuleKey)==='Kullanıcılar'||JSON.parse(sessionStorage.getItem(panelViewKey)||'{}').module==='Kullanıcılar')){const rbacView=sessionStorage.getItem('parcanibul-rbac-view');if(rbacView==='roles')renderRoleList();else if(rbacView?.startsWith('role:')&&panelRoles[rbacView.slice(5)])renderRoleEditor(rbacView.slice(5));}

/* Alt menüler: IdeaSoft benzeri, bağlama özel ve kalıcı liste işlemleri. */
const moduleActionGroups={
 catalog:['Varyant Sistemi','Ürün Özelleştirme','Ek Bilgiler','Ek Özellikler','SEO+ Etiketleri','Koleksiyon','Filtreler'],
 order:['Taslak Sipariş','İptal ve İade','Aktif Sepetler','Sepet Hatırlatma','Kişisel Tedarikçiler','Risk Kriterleri'],
 content:['Sayfalar','Bloglar','Anketler','Formlar','İçerik Ayarları'],
 member:['Üye/Bayi Grupları','Destek Talepleri'],
 campaign:['Hediye Çekleri','Promosyonlar','Puan Sistemi','Puan Geçmişi','Pos Kampanyaları','Paket Oluşturucu','Satın Alma Limiti','Hızlı Satın Al'],
 integration:['Entegrasyonlar','Idea Output','API']
};
const moduleActionConfig={
 'Varyant Sistemi':{add:'Varyant Grubu Ekle',secondary:'Seçenekleri Sırala'},'Ürün Özelleştirme':{add:'Özelleştirme Ekle'},'Ek Bilgiler':{add:'Ek Bilgi Ekle'},'Ek Özellikler':{add:'Özellik Ekle'},'SEO+ Etiketleri':{add:'SEO Etiketi Ekle'},'Koleksiyon':{add:'Koleksiyon Ekle',secondary:'Ürünleri Yönet'},'Filtreler':{add:'Filtre Ekle',secondary:'Filtreleri Sırala'},
 'Taslak Sipariş':{add:'Taslak Sipariş Ekle',secondary:'Siparişe Dönüştür'},'İptal ve İade':{add:'Talep Ekle',secondary:'Talebi Sonuçlandır'},'Aktif Sepetler':{add:'',secondary:'Hatırlatma Gönder'},'Sepet Hatırlatma':{add:'Hatırlatma Ekle',secondary:'Şimdi Çalıştır'},'Kişisel Tedarikçiler':{add:'Tedarikçi Ekle'},'Risk Kriterleri':{add:'Risk Kriteri Ekle'},
 'Sayfalar':{add:'Sayfa Ekle',secondary:'Önizle'},'Bloglar':{add:'Blog Yazısı Ekle',secondary:'Önizle'},'Anketler':{add:'Anket Ekle',secondary:'Sonuçları Gör'},'Formlar':{add:'Form Ekle',secondary:'Yanıtları Gör'},'İçerik Ayarları':{add:'Ayar Ekle'},
 'Üye/Bayi Grupları':{add:'Üye/Bayi Grubu Ekle',secondary:'Üyeleri Yönet'},'Destek Talepleri':{add:'Destek Talebi Ekle',secondary:'Yanıtla'},
 'Hediye Çekleri':{add:'Hediye Çeki Ekle',secondary:'Toplu Oluştur'},'Promosyonlar':{add:'Promosyon Ekle',secondary:'Kopyala'},'Puan Sistemi':{add:'Puan Kuralı Ekle'},'Puan Geçmişi':{add:'',secondary:'Puan Hareketi Ekle'},'Pos Kampanyaları':{add:'POS Kampanyası Ekle'},'Paket Oluşturucu':{add:'Paket Ekle'},'Satın Alma Limiti':{add:'Limit Kuralı Ekle'},'Hızlı Satın Al':{add:'Hızlı Satın Al Kuralı Ekle'},
 'Entegrasyonlar':{add:'Entegrasyon Ekle',secondary:'Bağlantıyı Test Et'},'Idea Output':{add:'Çıktı Şablonu Ekle',secondary:'Önizle'},'API':{add:'API Anahtarı Ekle',secondary:'Anahtarı Yenile'}
};
const moduleRecordsKey='parcanibul-module-records-v2';
let storedModuleRecords=JSON.parse(localStorage.getItem(moduleRecordsKey)||'{}');
function getModuleRecords(name){if(!storedModuleRecords[name])storedModuleRecords[name]=structuredClone((moduleProfiles[name]||[[],[]])[1]||[]);return storedModuleRecords[name]}
function saveModuleRecords(){localStorage.setItem(moduleRecordsKey,JSON.stringify(storedModuleRecords))}
function moduleConfig(name){return moduleActionConfig[name]||{add:`${name} Ekle`}}
function escapeModuleValue(value){return String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function downloadModuleCsv(name,cols,rows){let csv='\ufeff'+[cols,...rows].map(row=>row.map(value=>`"${String(value??'').replaceAll('"','""')}"`).join(';')).join('\n'),link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));link.download=`${slug(name)}.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),500);toast(`${name} dışa aktarıldı`)}
function selectedModuleIndexes(){return [...$$('.module-select:checked')].map(input=>+input.closest('tr').dataset.record)}
function openPersistentModuleRecord(name,index=null){let profile=moduleProfiles[name]||[['BAŞLIK','TÜR','AÇIKLAMA','DURUM'],[]],cols=profile[0],rows=getModuleRecords(name),row=index===null?Array(cols.length).fill(''):rows[index];$('#record-title').textContent=index===null?moduleConfig(name).add||`Yeni ${name}`:row[0];$('#record-section').textContent=name.toLocaleUpperCase('tr');$('#record-fields').innerHTML=cols.map((col,i)=>`<label>${col}${/DURUM|YAYIN/.test(col)?`<select data-module-field="${i}"><option>Aktif</option><option>Pasif</option><option>Taslak</option><option>Yayında</option><option>Kapalı</option><option>Tamamlandı</option></select>`:/AÇIKLAMA|İÇERİK|SEÇENEK/.test(col)?`<textarea data-module-field="${i}" rows="4">${escapeModuleValue(row[i])}</textarea>`:`<input data-module-field="${i}" value="${escapeModuleValue(row[i])}">`}</label>`).join('');$$('[data-module-field]').forEach((field,i)=>{if(field.tagName==='SELECT'&&row[i]&&![...field.options].some(o=>o.value===row[i]))field.add(new Option(row[i],row[i]));field.value=row[i]||field.value});$('#record-delete').hidden=index===null;$('#record-modal').classList.add('open');quickSaveAction=()=>{let values=[...$$('[data-module-field]')].map(field=>field.value.trim());if(!values[0])return toast('İlk alan boş bırakılamaz');index===null?rows.unshift(values):rows[index]=values;saveModuleRecords();renderModule(name)};$('#record-delete').onclick=()=>{confirmDelete(row[0]||name,()=>{if(index!==null)rows.splice(index,1);saveModuleRecords();$('#record-modal').classList.remove('open');renderModule(name)})}}
function runModuleSecondary(name){let rows=getModuleRecords(name),selected=selectedModuleIndexes(),targets=selected.length?selected:[0].filter(i=>rows[i]);if(!targets.length)return toast('İşlem için en az bir kayıt gerekli');if(/Sırala/.test(moduleConfig(name).secondary||'')){rows.sort((a,b)=>String(a[0]).localeCompare(String(b[0]),'tr'));saveModuleRecords();renderModule(name);return toast('Kayıtlar sıralandı')}if(name==='Taslak Sipariş'){targets.sort((a,b)=>b-a).forEach(i=>{let row=rows[i];orders.unshift({id:String(Date.now()).slice(-6),ref:row[0],name:row[1],ini:'YS',email:'',date:'Şimdi',amount:row[3],status:'Hazırlanıyor',payment:'Belirlenmedi'});rows.splice(i,1)});saveModuleRecords();renderModule(name);return toast('Taslak siparişe dönüştürüldü')}if(name==='İptal ve İade')targets.forEach(i=>rows[i][rows[i].length-1]='Tamamlandı');else if(name==='Aktif Sepetler'||name==='Sepet Hatırlatma')targets.forEach(i=>rows[i][rows[i].length-1]='Gönderildi');else if(name==='Entegrasyonlar')targets.forEach(i=>rows[i][rows[i].length-1]='Aktif');else if(name==='API')targets.forEach(i=>rows[i][0]=rows[i][0]+' • yenilendi');else if(name==='Promosyonlar'){targets.forEach(i=>rows.unshift([...rows[i].slice(0,-1),'Taslak']))}else targets.forEach(i=>rows[i][rows[i].length-1]=rows[i][rows[i].length-1]||'Güncellendi');saveModuleRecords();renderModule(name);toast(`${moduleConfig(name).secondary} tamamlandı`)}
const renderModuleLegacy=renderModule;
renderModule=function(name){
 let profile=moduleProfiles[name]||[['BAŞLIK','TÜR','SON GÜNCELLEME','DURUM'],[]],cols=profile[0],rows=getModuleRecords(name),config=moduleConfig(name),head=$('#module-page thead tr');
 $('#module-add').hidden=!config.add;$('#module-add').textContent=config.add?`＋ ${config.add}`:'';head.innerHTML='<th><input type="checkbox" id="module-select-all" aria-label="Tümünü seç"></th>'+cols.map(c=>`<th>${c}</th>`).join('')+'<th>İŞLEMLER</th>';
 $('#module-body').innerHTML=rows.map((row,ri)=>`<tr data-record="${ri}"><td><input type="checkbox" class="module-select" aria-label="${escapeModuleValue(row[0])} seç"></td>${row.map((v,i)=>`<td>${i===0?`<button class="module-name-link"><strong>${escapeModuleValue(v)}</strong></button>`:i===row.length-1?`<span class="status ${/pasif|kapalı|hata/i.test(v)?'tükendi':'stokta'}">${escapeModuleValue(v)}</span>`:escapeModuleValue(v)}</td>`).join('')}<td><div class="row-actions"><button class="more module-record" title="Düzenle">✎</button><button class="more danger module-delete" title="Sil">⌫</button></div></td></tr>`).join('')||`<tr><td colspan="${cols.length+2}" class="empty-row">Henüz kayıt bulunmuyor.</td></tr>`;
 let titleActions=$('#module-page .module-context-actions');if(!titleActions){titleActions=document.createElement('div');titleActions.className='module-context-actions';$('#module-page .page-title').append(titleActions)}titleActions.innerHTML=`${config.secondary?`<button class="outline" id="module-secondary">${config.secondary}</button>`:''}<button class="outline" id="module-export">↓ Dışa aktar</button><button class="outline" id="module-bulk">▣ Toplu İşlemler</button>`;
 let bulk=$('#module-page .module-bulkbar');if(!bulk){bulk=document.createElement('div');bulk.className='module-bulkbar';$('#module-page .toolbar').before(bulk)}bulk.innerHTML='<b><span id="module-selected-count">0</span> kayıt seçildi</b><div><button class="outline" id="module-activate">Aktif yap</button><button class="outline" id="module-passivate">Pasif yap</button><button class="danger-button" id="module-delete-selected">Seçilenleri sil</button></div>';
 renderModuleFilters(name,cols,rows);$('#module-search').value='';$('#module-add').onclick=()=>openPersistentModuleRecord(name);$('#module-export').onclick=()=>downloadModuleCsv(name,cols,rows);$('#module-secondary')?.addEventListener('click',()=>runModuleSecondary(name));
 const updateSelection=()=>{let count=selectedModuleIndexes().length;$('#module-selected-count').textContent=count;bulk.classList.toggle('show',count>0)};$('#module-select-all').onchange=e=>{$$('.module-select').forEach(input=>input.checked=e.target.checked);updateSelection()};$$('.module-select').forEach(input=>input.onchange=updateSelection);$('#module-bulk').onclick=()=>{let checked=$$('.module-select:checked').length>0;$$('.module-select').forEach(input=>input.checked=!checked);$('#module-select-all').checked=!checked;updateSelection()};
 $$('.module-record,.module-name-link').forEach(button=>button.onclick=e=>{e.stopPropagation();openPersistentModuleRecord(name,+button.closest('tr').dataset.record)});$$('.module-delete').forEach(button=>button.onclick=e=>{e.stopPropagation();let i=+button.closest('tr').dataset.record;confirmDelete(rows[i][0],()=>{rows.splice(i,1);saveModuleRecords();renderModule(name)})});
 $('#module-activate').onclick=()=>{selectedModuleIndexes().forEach(i=>rows[i][rows[i].length-1]='Aktif');saveModuleRecords();renderModule(name);toast('Seçili kayıtlar aktif yapıldı')};$('#module-passivate').onclick=()=>{selectedModuleIndexes().forEach(i=>rows[i][rows[i].length-1]='Pasif');saveModuleRecords();renderModule(name);toast('Seçili kayıtlar pasif yapıldı')};$('#module-delete-selected').onclick=()=>{let indexes=selectedModuleIndexes();if(!indexes.length)return;confirmDelete(`${indexes.length} kayıt`,()=>{indexes.sort((a,b)=>b-a).forEach(i=>rows.splice(i,1));saveModuleRecords();renderModule(name)})};$('#module-search').oninput=filterModuleRows;
};

/* Kategori ekranında da aynı seviyede arama, filtreleme, sıralama ve dışa aktarma. */
$('#categories .page-title').insertAdjacentHTML('afterend','<div class="category-management-tools"><button class="outline" id="category-filter-button">☷ Filtreler</button><input id="category-search" placeholder="Kategori adıyla arayın"><select id="category-count-filter"><option value="">Tüm ürün adetleri</option><option value="empty">Ürünsüz kategoriler</option><option value="used">Ürün içerenler</option><option value="large">1000+ ürün</option></select><button class="outline" id="category-sort">↕ Sırala</button><button class="outline" id="category-export">↓ Dışa aktar</button></div>');
let categoryFilterVisible=true;
function filterCategoryCards(){let q=$('#category-search').value.toLocaleLowerCase('tr'),mode=$('#category-count-filter').value;$$('#category-grid article').forEach((card,i)=>{let count=categories[i]?.[2]||0,match=card.textContent.toLocaleLowerCase('tr').includes(q)&&(!mode||(mode==='empty'&&count===0)||(mode==='used'&&count>0)||(mode==='large'&&count>=1000));card.hidden=!match})}
$('#category-search').oninput=filterCategoryCards;$('#category-count-filter').onchange=filterCategoryCards;$('#category-filter-button').onclick=()=>{categoryFilterVisible=!categoryFilterVisible;$('#category-count-filter').hidden=!categoryFilterVisible;$('#category-search').hidden=!categoryFilterVisible;$('#category-filter-button').classList.toggle('active',categoryFilterVisible)};$('#category-sort').onclick=()=>{categories.sort((a,b)=>a[1].localeCompare(b[1],'tr'));renderCategories();filterCategoryCards();toast('Kategoriler alfabetik sıralandı')};$('#category-export').onclick=()=>downloadModuleCsv('Kategoriler',['KATEGORİ','ÜRÜN SAYISI'],categories.map(c=>[c[1],c[2]]));

/* IdeaSoft Kategori Ekle / Düzenle: sıra, fiyat oranı, içerik, SEO ve görünürlük alanları. */
$('#add-category').insertAdjacentHTML('afterend','<button class="outline" id="category-tree">⌘ Kategori Ağacı</button>');
const categoryMetaKey='parcanibul-category-meta',categoryMeta=JSON.parse(localStorage.getItem(categoryMetaKey)||'{}');
function openCategoryEditor(index=null){let item=index===null?['◇','',0]:categories[index],meta=categoryMeta[item[1]]||{};$('#record-title').textContent=index===null?'Kategori Ekle':'Kategori Düzenle';$('#record-section').textContent='KATALOG';$('#record-fields').innerHTML=`<label>Kategori Adı *<input data-cat-field="name" value="${escapeModuleValue(item[1])}"></label><label>Sıra No *<input data-cat-field="order" type="number" value="${meta.order??999}"></label><label>Fiyat Oranı *<input data-cat-field="ratio" type="number" step="0.01" value="${meta.ratio??1}"></label><label>Üst Kategori<select data-cat-field="parent"><option value="">Ana kategori</option>${categories.filter((_,i)=>i!==index).map(c=>`<option${meta.parent===c[1]?' selected':''}>${escapeModuleValue(c[1])}</option>`).join('')}</select></label><label>Üst İçerik Bilgileri<textarea data-cat-field="topContent" rows="4">${escapeModuleValue(meta.topContent||'')}</textarea></label><label>Alt İçerik Bilgileri<textarea data-cat-field="bottomContent" rows="4">${escapeModuleValue(meta.bottomContent||'')}</textarea></label><label>SEO Başlığı<input data-cat-field="seoTitle" value="${escapeModuleValue(meta.seoTitle||item[1])}"></label><label>SEO Açıklaması<textarea data-cat-field="seoDescription" rows="4">${escapeModuleValue(meta.seoDescription||'')}</textarea></label><label>Durumu<select data-cat-field="active"><option${meta.active!==false?' selected':''}>Aktif</option><option${meta.active===false?' selected':''}>Pasif</option></select></label><label>Hızlı Arama Görünürlüğü<select data-cat-field="quick"><option${meta.quick!==false?' selected':''}>Aktif</option><option${meta.quick===false?' selected':''}>Pasif</option></select></label>`;$('#record-delete').hidden=index===null;$('#record-modal').classList.add('open');quickSaveAction=()=>{let values=Object.fromEntries([...$$('[data-cat-field]')].map(field=>[field.dataset.catField,field.value]));if(!values.name)return toast('Kategori adı zorunludur');let oldName=item[1];if(index===null){categories.push(['◇',values.name,0]);index=categories.length-1}else categories[index][1]=values.name;if(oldName&&oldName!==values.name)delete categoryMeta[oldName];categoryMeta[values.name]={order:+values.order,ratio:+values.ratio,parent:values.parent,topContent:values.topContent,bottomContent:values.bottomContent,seoTitle:values.seoTitle,seoDescription:values.seoDescription,active:values.active==='Aktif',quick:values.quick==='Aktif'};localStorage.setItem(categoryMetaKey,JSON.stringify(categoryMeta));renderCategories();toast('Kategori kaydedildi')};$('#record-delete').onclick=()=>confirmDelete(item[1],()=>{categories.splice(index,1);delete categoryMeta[item[1]];localStorage.setItem(categoryMetaKey,JSON.stringify(categoryMeta));$('#record-modal').classList.remove('open');renderCategories()})}
$('#add-category').onclick=()=>openCategoryEditor();$('#category-tree').onclick=()=>{productTool('Kategori Ağacı',`<div class="category-tree-list">${categories.slice().sort((a,b)=>(categoryMeta[a[1]]?.order??999)-(categoryMeta[b[1]]?.order??999)).map((c,i)=>`<div><span>↕</span><b>${escapeModuleValue(c[1])}</b><small>${categoryMeta[c[1]]?.parent?`Üst: ${escapeModuleValue(categoryMeta[c[1]].parent)}`:'Ana kategori'}</small><button class="outline tree-edit" data-name="${escapeModuleValue(c[1])}">Düzenle</button></div>`).join('')}</div>`);$$('.tree-edit').forEach(button=>button.onclick=()=>{let i=categories.findIndex(c=>c[1]===button.dataset.name);$('#record-modal').classList.remove('open');openCategoryEditor(i)})};
const renderCategoriesIdea=renderCategories;renderCategories=function(){renderCategoriesIdea();$$('#category-grid article').forEach((card,i)=>{card.querySelector('h3').insertAdjacentHTML('afterend',`<small>${categoryMeta[categories[i][1]]?.active===false?'Pasif':'Aktif'} · Sıra ${categoryMeta[categories[i][1]]?.order??999}</small>`);card.onclick=e=>{if(!e.target.closest('button'))openCategoryEditor(i)}});filterCategoryCards()};renderCategories();

/* Dosya yenilenirken açık alt menüyü yeni işlevli görünümüyle tekrar kur. */
if(location.hash==='#module-page'){let activeModuleName=localStorage.getItem(currentModuleKey);if(activeModuleName&&moduleProfiles[activeModuleName]&&activeModuleName!=='Kullanıcılar')renderModule(activeModuleName)}

/* Ürün listesi üst işlemlerinin gerçek işlevleri */
const productUiKey='parcanibul-product-ui';
let productUiSettings=JSON.parse(localStorage.getItem(productUiKey)||'{}');
function saveProductUi(){localStorage.setItem(productUiKey,JSON.stringify(productUiSettings))}
function currentSelectedProducts(){return products.filter(product=>selectedProductIds.has(product.id))}
function restoreProductChecks(){$$('#products-body tr[data-id]').forEach(row=>{const check=row.querySelector('input[type="checkbox"]');check.checked=selectedProductIds.has(+row.dataset.id);row.classList.toggle('selected',check.checked)});refreshProductSelection()}
const renderProductsPersistentSelection=renderProducts;renderProducts=function(){renderProductsPersistentSelection();restoreProductChecks()};renderProducts();
function openProductAction(title,html,onSave){productTool(title,html);$('#record-fields').querySelectorAll('input,select,textarea').forEach((field,index)=>field.dataset.quickKey=field.name||`field${index}`);quickSaveAction=()=>onSave($('#record-fields'));}
topProductButton('Vitrin Düzeni').onclick=()=>openProductAction('Vitrin Düzeni',`<label>Vitrin alanı<select name="showcase"><option>Ana Sayfa</option><option>Çok Satanlar</option><option>Yeni Ürünler</option><option>Kampanyalı Ürünler</option></select></label><label>Sıralama<select name="sort"><option>Elle sıralama</option><option>En yeniler</option><option>En çok satanlar</option><option>Fiyata göre artan</option></select></label><label>Gösterilecek ürün sayısı<input name="limit" type="number" min="1" value="${productUiSettings.showcaseLimit||12}"></label>`,box=>{productUiSettings.showcase=box.querySelector('[name="showcase"]').value;productUiSettings.showcaseSort=box.querySelector('[name="sort"]').value;productUiSettings.showcaseLimit=+box.querySelector('[name="limit"]').value;saveProductUi();toast('Vitrin düzeni kaydedildi')});
topProductButton('Ürün Butonları').onclick=()=>openProductAction('Ürün Butonları',`<label>Liste butonu<select name="listButton"><option>Sepete Ekle</option><option>Ürünü İncele</option><option>Hızlı Satın Al</option></select></label><label>Favori butonu<select name="favorite"><option>Göster</option><option>Gizle</option></select></label><label>Karşılaştırma butonu<select name="compare"><option>Göster</option><option>Gizle</option></select></label><label>Stokta olmayan ürün<select name="outOfStock"><option>Haber Ver</option><option>Butonu gizle</option><option>Ön sipariş</option></select></label>`,box=>{productUiSettings.buttons=Object.fromEntries([...box.querySelectorAll('[name]')].map(field=>[field.name,field.value]));saveProductUi();toast('Ürün butonları kaydedildi')});
topProductButton('Çoklu Güncelleme').onclick=()=>openProductAction('Çoklu Güncelleme',`<label>Uygulanacak ürünler<select name="scope"><option value="selected">Seçili ürünler (${selectedProductIds.size})</option><option value="all">Tüm ürünler</option></select></label><label>İşlem<select name="operation"><option value="price">Fiyatı değiştir</option><option value="stock">Stok adedini değiştir</option><option value="category">Kategori ata</option><option value="brand">Marka ata</option><option value="active">Aktif yap</option><option value="passive">Pasif yap</option></select></label><label>Yeni değer<input name="value" placeholder="Fiyat, stok, kategori veya marka"></label>`,box=>{const scope=box.querySelector('[name="scope"]').value,operation=box.querySelector('[name="operation"]').value,value=box.querySelector('[name="value"]').value,list=scope==='all'?products:currentSelectedProducts();if(!list.length)return toast('Güncellenecek ürün seçilmedi');list.forEach(product=>{if(operation==='price')product.price=Number(value)||product.price;if(operation==='stock')product.stock=Number(value)||0;if(operation==='category'&&value)product.category=value;if(operation==='brand'&&value)product.brand=value;if(operation==='active')product.active=true;if(operation==='passive')product.active=false});renderProducts();toast(`${list.length} ürün güncellendi`)});
function exportProductsCsv(list=products){const header=['ID','Stok Kodu','Ürün Adı','Marka','Kategori','Stok','Fiyat','Durum'],rows=list.map(p=>[p.id,p.code,p.name,p.brand,p.category,p.stock,p.price,p.active===false?'Pasif':'Aktif']);const csv=[header,...rows].map(row=>row.map(csvEscape).join(',')).join('\n'),link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));link.download='urunler.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
function importProductsCsv(file){const reader=new FileReader();reader.onload=()=>{const lines=String(reader.result).split(/\r?\n/).filter(Boolean).slice(1);let added=0;lines.forEach(line=>{const cells=line.match(/("(?:[^"]|"")*"|[^,]*)/g)?.filter((_,i)=>i%2===0).map(v=>v.replace(/^"|"$/g,'').replaceAll('""','"'))||[];if(cells.length<3)return;products.push({id:+cells[0]||Date.now()+added,code:cells[1]||`URUN-${Date.now()}`,name:cells[2],brand:cells[3]||'Markasız',category:cells[4]||'Kategorisiz',stock:+cells[5]||0,price:+cells[6]||0,active:cells[7]!=='Pasif'});added++});renderProducts();toast(`${added} ürün içe aktarıldı`)};reader.readAsText(file,'utf-8')}
$$('#product-more-menu [data-more]').forEach(button=>button.onclick=()=>{const action=button.dataset.more,list=selectedProductIds.size?currentSelectedProducts():products;if(action==='export')exportProductsCsv(list);if(action==='import'){const input=document.createElement('input');input.type='file';input.accept='.csv,text/csv';input.onchange=()=>input.files[0]&&importProductsCsv(input.files[0]);input.click()}if(action==='archive'){if(!list.length)return toast('Önce ürün seçin');list.forEach(product=>{product.archived=true;product.active=false});renderProducts();toast(`${list.length} ürün arşivlendi`)}if(action==='delete'){if(!selectedProductIds.size)return toast('Önce ürün seçin');confirmDelete(`${selectedProductIds.size} ürün`,()=>{for(let i=products.length-1;i>=0;i--)if(selectedProductIds.has(products[i].id))products.splice(i,1);selectedProductIds.clear();renderProducts();toast('Seçilen ürünler silindi')})}$('#product-more-menu').classList.remove('open')});
$$('#product-bulk-bar [data-bulk]').forEach(button=>button.onclick=()=>{const list=currentSelectedProducts();if(!list.length)return toast('Önce ürün seçin');const action=button.dataset.bulk;if(action==='delete')return confirmDelete(`${list.length} ürün`,()=>{for(let i=products.length-1;i>=0;i--)if(selectedProductIds.has(products[i].id))products.splice(i,1);selectedProductIds.clear();renderProducts();toast('Seçilen ürünler silindi')});if(action==='stock'){const value=prompt('Seçili ürünlerin yeni stok adedi','0');if(value===null)return;list.forEach(p=>p.stock=Math.max(0,+value||0))}if(action==='active')list.forEach(p=>p.active=true);if(action==='passive')list.forEach(p=>p.active=false);renderProducts();toast(`${list.length} ürün güncellendi`)});

/* IdeaSoft ürün üst araçlarının doğrulanmış davranışları. */
const productFlagsKey='parcanibul-product-flags-v1';
let productFlags=JSON.parse(localStorage.getItem(productFlagsKey)||'{}');
const productFlagFields=[['fast','Hızlı Gönderi'],['sameDay','Aynı Gün Kargo'],['day3','3 Günde Teslim'],['day5','5 Günde Teslim'],['day7','7 Günde Teslim'],['freeShipping','Ücretsiz Kargo'],['fromStock','Stoktan Teslim'],['preOrder','Ön Sipariş'],['limited','Sınırlı Stok'],['askStock','Stok Sorunuz'],['campaign','Kampanyalı Ürün']];
function persistProductFlags(){localStorage.setItem(productFlagsKey,JSON.stringify(productFlags))}
function productFlagValue(id,key){return !!productFlags[id]?.[key]}
function openProductButtonsManager(){
 productTool('Ürün Butonları',`<div class="idea-product-tool-head"><button class="filter-button" id="flag-filter">☷ Filtreler</button><label class="order-search">⌕<input id="flag-search" placeholder="Stok kodu veya ürün adına göre arayın"></label></div><div class="idea-product-tool-scroll"><table class="idea-product-flags"><thead><tr><th>ÜRÜN</th>${productFlagFields.map(x=>`<th>${x[1]}</th>`).join('')}</tr></thead><tbody>${products.map(p=>`<tr data-product-id="${p.id}"><td><b>${escapeModuleValue(p.name)}</b><small>SKU: ${escapeModuleValue(p.code||'—')}</small></td>${productFlagFields.map(([key,label])=>`<td><label class="flag-switch" title="${label}"><input type="checkbox" data-flag="${key}"${productFlagValue(p.id,key)?' checked':''}><span></span></label></td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
 $('#record-modal').classList.add('product-tool-wide');$('#record-delete').hidden=true;
 const search=$('#flag-search');search.oninput=()=>{$$('.idea-product-flags tbody tr').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('tr').includes(search.value.toLocaleLowerCase('tr')))};
 $('#flag-filter').onclick=()=>{search.focus();toast('Ürün adı ve stok koduna göre filtreleyebilirsiniz')};
 quickSaveAction=()=>{$$('.idea-product-flags tbody tr').forEach(row=>{productFlags[row.dataset.productId]=Object.fromEntries([...row.querySelectorAll('[data-flag]')].map(input=>[input.dataset.flag,input.checked]))});persistProductFlags();toast('Ürün butonları kaydedildi')};
}
function openShowcaseManager(){
 const showcaseNames=['Anasayfa','Popüler','Kategori','Marka','Yeni','Sponsor','İndirimli','Koleksiyon'];
 let active=productUiSettings.showcase||'Anasayfa';
 productTool('Vitrin Düzeni',`<div class="showcase-tabs">${showcaseNames.map(x=>`<button class="${x===active?'active':''}" data-showcase="${x}">${x}</button>`).join('')}</div><div class="showcase-summary"><b>Kayıt Sayısı: ${products.length}</b><span>↕ Hızlı Sıralama</span></div><div class="idea-product-tool-scroll"><table class="idea-showcase-table"><thead><tr><th>SIRA</th><th>ADI</th><th>MARKA</th><th>KATEGORİ</th><th>STOK</th><th>DURUM</th><th>FİYAT</th></tr></thead><tbody>${products.map((p,i)=>`<tr draggable="true" data-id="${p.id}"><td><button class="drag-handle" title="Sürükleyerek sırala">↕ ${i+1}</button></td><td><b>${escapeModuleValue(p.name)}</b><small>SKU: ${escapeModuleValue(p.code||'—')}</small></td><td>${escapeModuleValue(p.brand||'—')}</td><td>${escapeModuleValue(p.category||'—')}</td><td>${p.stock||0}</td><td>${p.active===false?'Pasif':'Aktif'}</td><td>${Number(p.price||0).toLocaleString('tr-TR')} TL</td></tr>`).join('')}</tbody></table></div>`);
 $('#record-modal').classList.add('product-tool-wide');$('#record-delete').hidden=true;
 $$('.showcase-tabs button').forEach(button=>button.onclick=()=>{$$('.showcase-tabs button').forEach(x=>x.classList.remove('active'));button.classList.add('active');active=button.dataset.showcase});
 let dragged=null;$$('.idea-showcase-table tbody tr').forEach(row=>{row.ondragstart=()=>dragged=row;row.ondragover=e=>e.preventDefault();row.ondrop=()=>{if(dragged&&dragged!==row)row.before(dragged);$$('.idea-showcase-table .drag-handle').forEach((b,i)=>b.textContent=`↕ ${i+1}`)}});
 quickSaveAction=()=>{productUiSettings.showcase=active;productUiSettings.showcaseOrders=productUiSettings.showcaseOrders||{};productUiSettings.showcaseOrders[active]=$$('.idea-showcase-table tbody tr').map(row=>+row.dataset.id);saveProductUi();toast(`${active} vitrin sırası kaydedildi`)};
}
function openBulkProductWizard(){
 if(!selectedProductIds.size){productTool('Çoklu Güncelleme',`<div class="bulk-help"><b>Toplu güncelleme ve toplu işlem seçeneklerine erişmek için ürün seçim kutularını işaretleyin.</b><p>Belirli özellikteki ürünlerle işlem yapmak için önce Filtreler düğmesiyle ürünleri daraltın.</p><button class="primary" id="close-bulk-help">Ürün listesine dön</button></div>`);$('#record-delete').hidden=true;$('#close-bulk-help').onclick=()=>$('#record-modal').classList.remove('open');quickSaveAction=null;return}
 openProductAction('Çoklu Güncelleme',`<div class="bulk-wizard"><b>${selectedProductIds.size} ürün seçildi</b><div class="bulk-steps"><span class="active">1 İşlem</span><span>2 Değer</span><span>3 Onay</span></div><label>Güncellenecek alan<select name="operation"><option value="price">Fiyat</option><option value="stock">Stok</option><option value="category">Kategori</option><option value="brand">Marka</option><option value="active">Ürün durumu</option><option value="tax">KDV oranı</option><option value="discount">İndirim oranı</option></select></label><label>Uygulama biçimi<select name="method"><option value="set">Yeni değer ata</option><option value="increase">Tutar/oran artır</option><option value="decrease">Tutar/oran azalt</option></select></label><label>Yeni değer<input name="value" placeholder="Uygulanacak değeri yazın"></label></div>`,box=>{let op=box.querySelector('[name="operation"]').value,method=box.querySelector('[name="method"]').value,value=box.querySelector('[name="value"]').value,list=currentSelectedProducts();list.forEach(p=>{if(op==='active')p.active=/aktif|1|evet/i.test(value);else if(op==='category'||op==='brand')p[op]=value;else{let old=Number(p[op]||0),num=Number(value)||0;p[op]=method==='increase'?old+num:method==='decrease'?Math.max(0,old-num):num}});renderProducts();toast(`${list.length} ürün güncellendi`)})
}
topProductButton('Vitrin Düzeni').onclick=openShowcaseManager;
topProductButton('Ürün Butonları').onclick=openProductButtonsManager;
topProductButton('Çoklu Güncelleme').onclick=openBulkProductWizard;
$('#product-more-menu').innerHTML='<button data-product-subpage="Ürün Yorumları">Ürün Yorumları</button><button data-product-subpage="Ürün Önerileri">Ürün Önerileri</button><button data-product-subpage="Favori Ürünler">Favori Ürünler</button><button data-product-subpage="Ürün Haber Listesi">Ürün Haber Listesi</button><button data-product-subpage="İndirim Talepleri">İndirim Talepleri</button><button data-product-subpage="Ürün Soruları">Ürün Soruları</button><button data-product-subpage="Ürün Tabanlı Güncelleme">Ürün Tabanlı Güncelleme</button><button data-product-subpage="Alışveriş Deneyimleri">Alışveriş Deneyimleri</button><hr><button data-more="export">↓ Ürünleri dışa aktar</button><button data-more="import">↑ Ürünleri içe aktar</button>';
$$('#product-more-menu [data-product-subpage]').forEach(button=>button.onclick=()=>{localStorage.setItem(currentModuleKey,button.dataset.productSubpage);renderModule(button.dataset.productSubpage);showPage('module-page');$('#product-more-menu').classList.remove('open')});
$$('#product-more-menu [data-more]').forEach(button=>button.onclick=()=>{if(button.dataset.more==='export')exportProductsCsv(selectedProductIds.size?currentSelectedProducts():products);else{let input=document.createElement('input');input.type='file';input.accept='.csv,text/csv';input.onchange=()=>input.files[0]&&importProductsCsv(input.files[0]);input.click()}$('#product-more-menu').classList.remove('open')});
$$('.record-close').forEach(button=>button.addEventListener('click',()=>$('#record-modal').classList.remove('product-tool-wide')));
$('#record-modal').addEventListener('click',event=>{if(event.target.id==='record-modal')event.currentTarget.classList.remove('product-tool-wide')});

/* Açılır menüler, marka yönetimi ve ticaret ekranı son etkileşim düzeltmeleri. */
document.addEventListener('pointerdown',event=>{
 const menu=$('#product-more-menu');
 if(menu?.classList.contains('open')&&!menu.contains(event.target)&&event.target!==moreBtn&&!moreBtn.contains(event.target))menu.classList.remove('open');
});
document.addEventListener('keydown',event=>{if(event.key==='Escape')$('#product-more-menu')?.classList.remove('open')});

const brandFilter=$('#brands .toolbar select');
brandFilter.id='brand-filter';
function brandMatchesFilter(name){
 const count=products.filter(product=>product.brand===name).length;
 return brandFilter.value==='Ürünle eşleşen'?count>0:brandFilter.value==='Logosu eksik'?!brandMeta[name]?.logo:true;
}
const brandMetaKey='parcanibul-brand-meta-v1';
let brandMeta=JSON.parse(localStorage.getItem(brandMetaKey)||'{}');
function saveBrandMeta(){localStorage.setItem(brandMetaKey,JSON.stringify(brandMeta))}
function openBrandEditor(name=null){
 const existing=name&&brands.includes(name),meta=brandMeta[name]||{};
 $('#record-title').textContent=existing?'Marka Düzenle':'Yeni Marka Ekle';
 $('#record-section').textContent='KATALOG';
 $('#record-fields').innerHTML=`<label>Marka adı *<input data-brand-field="name" value="${escapeModuleValue(name||'')}"></label><label>Logo adresi<input data-brand-field="logo" value="${escapeModuleValue(meta.logo||'')}" placeholder="https://..."></label><label>SEO başlığı<input data-brand-field="seo" value="${escapeModuleValue(meta.seo||name||'')}"></label><label>Durum<select data-brand-field="active"><option${meta.active!==false?' selected':''}>Aktif</option><option${meta.active===false?' selected':''}>Pasif</option></select></label>`;
 $('#record-delete').hidden=!existing;$('#record-modal').classList.add('open');
 quickSaveAction=()=>{let newName=$('[data-brand-field="name"]').value.trim();if(!newName)return toast('Marka adı zorunludur');if(existing){let index=brands.indexOf(name);brands[index]=newName;products.filter(p=>p.brand===name).forEach(p=>p.brand=newName);delete brandMeta[name]}else brands.unshift(newName);brandMeta[newName]={logo:$('[data-brand-field="logo"]').value.trim(),seo:$('[data-brand-field="seo"]').value.trim(),active:$('[data-brand-field="active"]').value==='Aktif'};saveBrandMeta();renderBrands($('#brand-search').value);$('#product-brand').innerHTML=brands.map(b=>`<option>${escapeModuleValue(b)}</option>`).join('');toast('Marka kaydedildi')};
 $('#record-delete').onclick=()=>confirmDelete(name,()=>{let index=brands.indexOf(name);if(index>-1)brands.splice(index,1);delete brandMeta[name];saveBrandMeta();$('#record-modal').classList.remove('open');renderBrands($('#brand-search').value);toast('Marka silindi')});
}
const renderBrandsInteractive=renderBrands;
renderBrands=function(q=''){
 renderBrandsInteractive(q);
 $$('#brand-grid article').forEach(card=>{
  const name=card.querySelector('b')?.textContent||'';
  if(!brandMatchesFilter(name))card.hidden=true;
  card.tabIndex=0;card.title='Açmak için tıklayın, hızlı düzenlemek için çift tıklayın';
  card.onclick=event=>{if(!event.target.closest('button'))openBrandEditor(name)};
  card.ondblclick=event=>{if(!event.target.closest('button')){event.preventDefault();openBrandEditor(name)}};
 });
};
$('#add-brand').onclick=()=>openBrandEditor();
brandFilter.onchange=()=>renderBrands($('#brand-search').value);
$('#scan-brands').onclick=()=>{let added=0;[...new Set(products.map(p=>p.brand).filter(Boolean))].forEach(name=>{if(!brands.includes(name)){brands.push(name);added++}});renderBrands($('#brand-search').value);toast(added?`${added} yeni marka eşleştirildi`:'Tüm markalar zaten eşleşmiş')};
renderBrands($('#brand-search').value);

const commerceStorageKey='parcanibul-commerce-settings-v1';
function commerceFields(){return [...$$('#commerce input,#commerce select')].filter(field=>!field.readOnly)}
function saveCommerceSettings(){localStorage.setItem(commerceStorageKey,JSON.stringify(commerceFields().map(field=>field.type==='checkbox'?field.checked:field.value)))}
function restoreCommerceSettings(){let saved=JSON.parse(localStorage.getItem(commerceStorageKey)||'null');if(!saved)return;commerceFields().forEach((field,index)=>{if(saved[index]===undefined)return;if(field.type==='checkbox')field.checked=!!saved[index];else field.value=saved[index]})}
restoreCommerceSettings();
$('#save-commerce').onclick=()=>{saveCommerceSettings();toast('Ödeme ve ticaret ayarları kaydedildi')};
$('#bank-list').onclick=event=>{let row=event.target.closest('.bank-row');if(!row)return;let old=row.querySelector('b').textContent,name=prompt('Banka adı',old);if(name===null)return;let iban=prompt('IBAN',row.querySelector('small').textContent);if(iban===null)return;row.querySelector('b').textContent=name.trim()||old;row.querySelector('small').textContent=iban.trim()||'IBAN bilgisi eklenmedi';saveCommerceSettings();toast('Banka hesabı güncellendi')};

/* IdeaSoft benzeri ortak liste ayarları: her yönetim tablosundaki dişli gerçek ayar açar. */
(()=>{
 const storagePrefix='parcanibul-list-view-v2:';
 let activeContext=null;
 const contextKey=root=>{const page=root?.id||document.querySelector('.page.active')?.id||location.hash.slice(1)||'dashboard';return page==='module-page'?`${page}:${localStorage.getItem(currentModuleKey)||$('#module-title')?.textContent||'modul'}`:page};
 const getTable=root=>root?.querySelector('.scroll table,.module-card table,.card table,table');
 const readSettings=key=>{try{return JSON.parse(localStorage.getItem(storagePrefix+key)||'{}')}catch{return {}}};
 const columnNames=table=>[...(table?.querySelectorAll('thead th')||[])].map((th,index)=>({index,label:th.querySelector('input[type="checkbox"]')?'Seçim':((th.textContent||'').replace(/[↕⌃⌄]/g,'').trim()||`Sütun ${index+1}`)}));
 function applySettings(root,key){
  if(!root)return;const settings=readSettings(key),table=getTable(root);root.classList.toggle('compact-list',settings.density==='compact');root.classList.toggle('sticky-list-head',settings.sticky!==false);
  if(table){const hidden=new Set(settings.hiddenColumns||[]);[...table.rows].forEach(row=>[...row.cells].forEach((cell,index)=>cell.hidden=hidden.has(index)));if(settings.sortIndex!==undefined){const body=table.tBodies[0];if(body){const rows=[...body.rows],index=+settings.sortIndex,dir=settings.sortDirection==='desc'?-1:1;rows.sort((a,b)=>(a.cells[index]?.innerText||'').localeCompare(b.cells[index]?.innerText||'','tr',{numeric:true})*dir).forEach(row=>body.append(row))}}}
  const size=root.querySelector('select[id*="page-size"],.pagination select,.page-size select');if(size&&settings.pageSize)[...size.options].some(o=>o.value==settings.pageSize)&&(size.value=String(settings.pageSize));
 }
 function ensureDialog(){
  if($('#list-settings-modal'))return;
  document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="list-settings-modal"><div class="modal-box list-settings-box"><button class="modal-x" type="button" data-list-settings-close>×</button><small>GÖRÜNÜM AYARLARI</small><h2>Liste ayarları</h2><p class="list-settings-help">Bu sayfadaki tablo görünümünü ve sıralamayı düzenleyin.</p><form id="list-settings-form"><section><h3>Görünen sütunlar</h3><div id="list-column-options" class="list-column-options"></div></section><div class="list-settings-grid"><label>Sayfa başına kayıt<select name="pageSize"><option>10</option><option selected>20</option><option>25</option><option>50</option><option>100</option></select></label><label>Varsayılan sıralama<select name="sortIndex"></select></label><label>Sıralama yönü<select name="sortDirection"><option value="asc">Artan</option><option value="desc">Azalan</option></select></label><label>Satır görünümü<select name="density"><option value="comfortable">Rahat</option><option value="compact">Kompakt</option></select></label></div><label class="list-setting-switch"><input type="checkbox" name="sticky" checked><span></span>Tablo başlığını kaydırırken sabitle</label></form><div class="modal-actions"><button class="outline" type="button" id="list-settings-reset">Varsayılana dön</button><button class="outline" type="button" data-list-settings-close>Vazgeç</button><button class="primary" type="button" id="list-settings-save">Değişiklikleri kaydet</button></div></div></div>`);
  const modal=$('#list-settings-modal');modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-list-settings-close]'))modal.classList.remove('open')});
  $('#list-settings-save').onclick=()=>{if(!activeContext)return;const form=$('#list-settings-form'),hidden=[...form.querySelectorAll('[data-column-index]:not(:checked)')].map(x=>+x.dataset.columnIndex),settings={hiddenColumns:hidden,pageSize:+form.pageSize.value,sortIndex:+form.sortIndex.value,sortDirection:form.sortDirection.value,density:form.density.value,sticky:form.sticky.checked};localStorage.setItem(storagePrefix+activeContext.key,JSON.stringify(settings));applySettings(activeContext.root,activeContext.key);modal.classList.remove('open');toast('Liste görünümü kaydedildi')};
  $('#list-settings-reset').onclick=()=>{if(!activeContext)return;localStorage.removeItem(storagePrefix+activeContext.key);modal.classList.remove('open');activeContext.root.classList.remove('compact-list');activeContext.root.querySelectorAll('th[hidden],td[hidden]').forEach(x=>x.hidden=false);toast('Liste görünümü varsayılana döndü')};
 }
 function openSettings(root,key){
  ensureDialog();const table=getTable(root),columns=columnNames(table),saved=readSettings(key),hidden=new Set(saved.hiddenColumns||[]);activeContext={root,key};
  $('#list-column-options').innerHTML=columns.length?columns.map(c=>`<label><input type="checkbox" data-column-index="${c.index}"${hidden.has(c.index)?'':' checked'}><span>${escapeModuleValue(c.label)}</span></label>`).join(''):'<p>Bu sayfada sütun seçimi bulunmuyor. Diğer görünüm ayarlarını kullanabilirsiniz.</p>';
  const form=$('#list-settings-form');form.sortIndex.innerHTML=columns.length?columns.map(c=>`<option value="${c.index}">${escapeModuleValue(c.label)}</option>`).join(''):'<option value="0">Varsayılan</option>';form.pageSize.value=String(saved.pageSize||20);form.sortIndex.value=String(saved.sortIndex||0);form.sortDirection.value=saved.sortDirection||'asc';form.density.value=saved.density||'comfortable';form.sticky.checked=saved.sticky!==false;$('#list-settings-modal').classList.add('open');
 }
 function installGears(){
  $$('.page.active').forEach(root=>{const table=getTable(root);if(!table)return;let host=table.closest('.card,.module-card,.order-panel')||table.parentElement;if(!host||host.querySelector(':scope > .list-settings-gear'))return;host.classList.add('has-list-settings');const button=document.createElement('button');button.type='button';button.className='list-settings-gear';button.title='Liste ayarları';button.setAttribute('aria-label','Liste ayarlarını aç');button.innerHTML='⚙';button.onclick=e=>{e.stopPropagation();openSettings(root,contextKey(root))};host.prepend(button);applySettings(root,contextKey(root))});
 }
 /* Safari güvenliği: recursive gear observer kaldırıldı. */
 window.addEventListener('hashchange',()=>setTimeout(installGears));document.addEventListener('DOMContentLoaded',installGears);setTimeout(installGears,0);
})();

/* Refund requests + unified admin notifications */
(()=>{
 const REFUND_KEY='parcanibul-refund-requests-v2',NOTICE_KEY='parcanibul-admin-notifications-v1';
 const seedRefund={id:'2813',requestCode:'6a8327a5b26b3',orderId:'192614',refNo:'ORDER-26229WmOD05068310',createdAt:'17/08/2026 18:24:21',status:'Onay Bekliyor',reason:'Ürün beklentimi karşılamadı',payment:'Kredi Kartı',customer:{name:'Yusuf Esen',email:'yusuf@example.com',phone:'Telefon bilgisi girilmedi',address:'Adres bilgisi girilmedi'},items:[{name:'Megane 4-IV Talisman Trafic 3-III Motor Alt Keçe Takımı 1.6 Dci R9M',sku:'101010216R',quantity:1,refundQuantity:1,price:400}],shipping:0};
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}},write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 let refunds=read(REFUND_KEY,[seedRefund]);
 if(!refunds.length){refunds=[seedRefund];write(REFUND_KEY,refunds)}
 let notices=read(NOTICE_KEY,[{id:'order-192614',type:'order',targetId:'192614',title:'Yeni sipariş',text:'#192614 numaralı sipariş alındı',createdAt:'Az önce',read:false},{id:'refund-2813',type:'refund',targetId:'2813',title:'Yeni iade talebi',text:'#2813 numaralı iade talebi onay bekliyor',createdAt:'Az önce',read:false}]);
 write(NOTICE_KEY,notices);
 const money=n=>Number(n||0).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function syncRefundRows(){
  const cols=['ID','ADI SOYADI','TALEP KODU','REF NO','TALEP DURUMU','ÖDEME TÜRÜ','SİPARİŞ TARİHİ','TALEP TARİHİ','TOPLAM TUTAR','İADE TUTARI'];
  const rows=refunds.map(r=>{const total=r.items.reduce((a,x)=>a+x.price*x.quantity,0)+Number(r.shipping||0),returned=r.items.reduce((a,x)=>a+x.price*x.refundQuantity,0);return[r.id,r.customer.name,r.requestCode,r.refNo,r.status,r.payment,r.createdAt,r.createdAt,money(total),money(returned)]});
  moduleProfiles['İptal ve İade']=[cols,rows];storedModuleRecords['İptal ve İade']=rows;saveModuleRecords();
 }
 syncRefundRows();
 function addNotice(notice){notices.unshift({id:`${notice.type}-${notice.targetId}-${Date.now()}`,createdAt:'Şimdi',read:false,...notice});write(NOTICE_KEY,notices);renderNotices()}
 function ensureNoticeUI(){
  if($('#admin-notification-wrap'))return;
  const actions=document.querySelector('main>header .actions');if(!actions)return;
  actions.insertAdjacentHTML('afterbegin',`<div class="admin-notification-wrap" id="admin-notification-wrap"><button class="admin-notification-bell" id="admin-notification-bell" title="Bildirimler" aria-label="Bildirimleri aç">♢<b id="admin-notification-count"></b></button><div class="admin-notification-panel" id="admin-notification-panel"><div class="admin-notification-head"><strong>Bildirimler</strong><button id="admin-notifications-read">Tümünü okundu yap</button></div><div id="admin-notification-list"></div></div></div>`);
  $('#admin-notification-bell').onclick=e=>{e.stopPropagation();$('#admin-notification-panel').classList.toggle('open')};
  $('#admin-notifications-read').onclick=()=>{notices.forEach(n=>n.read=true);write(NOTICE_KEY,notices);renderNotices()};
  document.addEventListener('click',e=>{if(!e.target.closest('#admin-notification-wrap'))$('#admin-notification-panel')?.classList.remove('open')});
 }
 function renderNotices(){
  ensureNoticeUI();const count=notices.filter(n=>!n.read).length,badge=$('#admin-notification-count');if(!badge)return;
  badge.textContent=count>99?'99+':count;badge.hidden=!count;
  $('#admin-notification-list').innerHTML=notices.length?notices.map(n=>`<button class="admin-notification-item ${n.read?'':'unread'}" data-notice="${esc(n.id)}"><span class="notice-icon">${n.type==='refund'?'↩':'▣'}</span><span><strong>${esc(n.title)}</strong><small>${esc(n.text)}</small><time>${esc(n.createdAt)}</time></span></button>`).join(''):'<p class="notification-empty">Yeni bildiriminiz yok.</p>';
  $$('.admin-notification-item').forEach(button=>button.onclick=()=>{const notice=notices.find(n=>n.id===button.dataset.notice);if(!notice)return;notice.read=true;write(NOTICE_KEY,notices);$('#admin-notification-panel').classList.remove('open');if(notice.type==='refund')openRefundDetail(notice.targetId);else{location.hash='#orders';setTimeout(()=>{const order=orders.find(o=>String(o.id)===String(notice.targetId));if(order)openOrderDetail(order)},80)}renderNotices()});
 }
 function ensureRefundView(){
  if($('#refund-detail-view'))return;
  $('.content').insertAdjacentHTML('beforeend',`<section class="page refund-detail-view" id="refund-detail-view"><div class="refund-detail-toolbar"><button class="outline" id="refund-back">← İptal ve İade</button><div><span class="eyebrow">İADE TALEBİ</span><h1 id="refund-title"></h1><p id="refund-subtitle"></p></div><div class="refund-toolbar-actions"><button class="outline" id="refund-order-link">↗ Siparişi aç</button><button class="primary" id="refund-save">Değişiklikleri kaydet</button></div></div><div class="refund-detail-grid"><div><article class="card refund-card"><h2>Sepet Detayı</h2><div class="scroll"><table><thead><tr><th>Ürün</th><th>Stok Kodu</th><th>Miktar</th><th>İade Miktarı</th><th>Tutar</th></tr></thead><tbody id="refund-items"></tbody></table></div><div class="refund-totals" id="refund-totals"></div></article><article class="card refund-card"><h2>Sipariş Detayı</h2><div class="refund-info-grid" id="refund-order-info"></div></article></div><aside><article class="card refund-card"><h2>Talep Durumu</h2><select id="refund-status"><option>Onay Bekliyor</option><option>İnceleniyor</option><option>Onaylandı</option><option>Reddedildi</option><option>Tamamlandı</option></select></article><article class="card refund-card"><h2>İade ve İptal Sebebi</h2><textarea id="refund-reason" rows="5"></textarea></article><article class="card refund-card"><h2>Müşteri Bilgileri</h2><div id="refund-customer"></div></article><button class="danger refund-delete" id="refund-delete">Talebi sil</button></aside></div></section>`);
  $('#refund-back').onclick=()=>{location.hash='#module-page';setTimeout(()=>{setActive('module-page');renderModule('İptal ve İade')},0)};
 }
 let currentRefund=null;
 function openRefundDetail(id){
  ensureRefundView();currentRefund=refunds.find(r=>String(r.id)===String(id));if(!currentRefund)return toast('İade talebi bulunamadı');
  $$('.page').forEach(p=>p.classList.remove('active'));$('#refund-detail-view').classList.add('active');$('.breadcrumb').textContent='İade Talebi';
  $('#refund-title').textContent=`#${currentRefund.id}`;$('#refund-subtitle').textContent=`${currentRefund.createdAt} / Talep Kodu: ${currentRefund.requestCode}`;$('#refund-status').value=currentRefund.status;$('#refund-reason').value=currentRefund.reason;
  $('#refund-items').innerHTML=currentRefund.items.map((x,i)=>`<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.sku)}</td><td>${x.quantity}</td><td><div class="refund-qty"><button data-refund-minus="${i}">−</button><input type="number" min="0" max="${x.quantity}" value="${x.refundQuantity}" data-refund-qty="${i}"><button data-refund-plus="${i}">+</button></div></td><td>${money(x.price*x.refundQuantity)}</td></tr>`).join('');
  const total=currentRefund.items.reduce((a,x)=>a+x.price*x.quantity,0),returned=currentRefund.items.reduce((a,x)=>a+x.price*x.refundQuantity,0);$('#refund-totals').innerHTML=`<span>Ara Toplam <b>${money(total)}</b></span><span>KDV <b>Dahil</b></span><span>Kargo Ücreti <b>${money(currentRefund.shipping)}</b></span><span>İade Tutarı <b>${money(returned)}</b></span>`;
  $('#refund-order-info').innerHTML=`<span><small>Ödeme Türü</small><b>${esc(currentRefund.payment)}</b></span><span><small>Ref No</small><b>${esc(currentRefund.refNo)}</b></span><span><small>Sipariş Tarihi</small><b>${esc(currentRefund.createdAt)}</b></span><span><small>Sipariş No</small><b>#${esc(currentRefund.orderId)}</b></span>`;
  $('#refund-customer').innerHTML=`<b>${esc(currentRefund.customer.name)}</b><span>${esc(currentRefund.customer.email)}</span><span>${esc(currentRefund.customer.phone)}</span><span>${esc(currentRefund.customer.address)}</span>`;
  const refresh=()=>openRefundDetail(currentRefund.id);$$('[data-refund-minus]').forEach(b=>b.onclick=()=>{const x=currentRefund.items[+b.dataset.refundMinus];x.refundQuantity=Math.max(0,x.refundQuantity-1);refresh()});$$('[data-refund-plus]').forEach(b=>b.onclick=()=>{const x=currentRefund.items[+b.dataset.refundPlus];x.refundQuantity=Math.min(x.quantity,x.refundQuantity+1);refresh()});$$('[data-refund-qty]').forEach(input=>input.onchange=()=>{const x=currentRefund.items[+input.dataset.refundQty];x.refundQuantity=Math.max(0,Math.min(x.quantity,+input.value||0));refresh()});
  $('#refund-save').onclick=()=>{currentRefund.status=$('#refund-status').value;currentRefund.reason=$('#refund-reason').value;write(REFUND_KEY,refunds);syncRefundRows();toast('İade talebi kaydedildi')};
  $('#refund-order-link').onclick=()=>{location.hash='#orders';setTimeout(()=>{const order=orders.find(o=>String(o.id)===String(currentRefund.orderId));order?openOrderDetail(order):toast('İlgili sipariş listede bulunamadı')},80)};
  $('#refund-delete').onclick=()=>confirmDelete(`#${currentRefund.id}`,()=>{refunds=refunds.filter(r=>r!==currentRefund);write(REFUND_KEY,refunds);syncRefundRows();$('#refund-back').click()});
 }
 const baseRenderModuleRefund=renderModule;
 renderModule=function(name){if(name==='İptal ve İade')syncRefundRows();baseRenderModuleRefund(name);if(name==='İptal ve İade'){$$('#module-body tr').forEach((tr,i)=>{tr.onclick=()=>openRefundDetail(refunds[i]?.id);tr.querySelector('.module-record')?.addEventListener('click',e=>{e.stopImmediatePropagation();openRefundDetail(refunds[i]?.id)})})}};
 window.addRefundRequest=data=>{const record={...seedRefund,...data,id:String(data.id||Date.now()),customer:{...seedRefund.customer,...(data.customer||{})},items:data.items?.length?data.items:seedRefund.items};refunds.unshift(record);write(REFUND_KEY,refunds);syncRefundRows();addNotice({type:'refund',targetId:record.id,title:'Yeni iade talebi',text:`#${record.id} numaralı iade talebi oluşturuldu`});return record};
 window.addAdminOrderNotification=order=>addNotice({type:'order',targetId:String(order.id),title:'Yeni sipariş',text:`#${order.id} numaralı sipariş alındı`});
 document.addEventListener('DOMContentLoaded',renderNotices);setTimeout(renderNotices,0);
})();


/* ===== Parçanı Bul FINAL UI PATCH — 2026-08-19 ===== */
(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

  // Logo always returns to admin dashboard; never customer storefront.
  const brand=$('.brand');
  if(brand){
    brand.setAttribute('href','#dashboard');
    brand.addEventListener('click',e=>{
      e.preventDefault();
      const dashboard=$('[data-page="dashboard"]');
      if(dashboard) dashboard.click();
      else location.hash='#dashboard';
    });
  }

  // Remove standalone Payments entry. Payment remains under Settings / order information.
  $$('[data-module="Ödemeler"]').forEach(x=>x.remove());

  // Profile dropdown.
  const profile=$('.profile');
  if(profile && !$('#admin-profile-menu')){
    profile.classList.add('admin-profile-host');
    profile.insertAdjacentHTML('beforeend',`
      <div class="admin-profile-menu" id="admin-profile-menu">
        <div class="admin-profile-menu-head"><b>Recep Yılmaz</b><small>Yönetici</small></div>
        <button type="button" data-profile-action="profile"><span>👤</span> Profil</button>
        <button type="button" data-profile-action="password"><span>🔑</span> Şifre Değiştir</button>
        <div class="admin-profile-divider"></div>
        <button type="button" data-profile-action="logout" class="danger"><span>↪</span> Çıkış</button>
      </div>`);
    const trigger=profile.querySelector(':scope > button');
    trigger?.setAttribute('aria-label','Profil menüsünü aç');
    trigger?.addEventListener('click',e=>{
      e.stopPropagation();
      $('#admin-profile-menu').classList.toggle('open');
    });
    $('#admin-profile-menu').addEventListener('click',e=>{
      const b=e.target.closest('[data-profile-action]'); if(!b)return;
      const a=b.dataset.profileAction;
      if(a==='profile') toast?.('Profil ayarları açılmaya hazır');
      if(a==='password') toast?.('Şifre değiştirme alanı açılmaya hazır');
      if(a==='logout' && confirm('Yönetim panelinden çıkış yapmak istiyor musunuz?')) toast?.('Çıkış işlemi sunucu bağlantısı eklendiğinde uygulanacak');
      $('#admin-profile-menu').classList.remove('open');
    });
    document.addEventListener('click',e=>{if(!e.target.closest('.admin-profile-host')) $('#admin-profile-menu')?.classList.remove('open')});
  }

  // Replace the old single notification bell with 3 distinct centers.
  $('#admin-notification-wrap')?.remove();
  const actions=$('main>header .actions');
  if(actions && !$('#triple-admin-notices')){
    const legacyButtons=$$('main>header .actions > button');
    legacyButtons.forEach(b=>b.remove());
    actions.insertAdjacentHTML('afterbegin',`
      <div class="triple-admin-notices" id="triple-admin-notices">
        <div class="notice-center" data-notice-kind="order">
          <button class="notice-circle" type="button" title="Sipariş Bildirimleri" aria-label="Sipariş bildirimleri"><span class="notice-svg">▣</span><b>3</b></button>
          <div class="notice-pop"><header><strong>Sipariş Bildirimleri</strong><small>Son hareketler</small></header>
            <button data-go-page="orders"><i>▣</i><span><b>Yeni sipariş #192614</b><small>Az önce · 2.450,00 TL</small></span></button>
            <button data-go-page="orders"><i>▣</i><span><b>Sipariş #192610 onay bekliyor</b><small>8 dk önce</small></span></button>
            <button data-go-page="orders"><i>▣</i><span><b>Sipariş #192608 hazırlanıyor</b><small>22 dk önce</small></span></button>
          </div>
        </div>
        <div class="notice-center" data-notice-kind="refund">
          <button class="notice-circle" type="button" title="İade Bildirimleri" aria-label="İade bildirimleri"><span class="notice-svg">↩</span><b>2</b></button>
          <div class="notice-pop"><header><strong>İade / İptal</strong><small>İşlem bekleyenler</small></header>
            <button data-go-module="İptal ve İade"><i>↩</i><span><b>#2813 iade talebi</b><small>Ürün beklentimi karşılamadı</small></span></button>
            <button data-go-module="İptal ve İade"><i>↩</i><span><b>#2812 iptal talebi</b><small>12 dk önce</small></span></button>
          </div>
        </div>
        <div class="notice-center" data-notice-kind="api">
          <button class="notice-circle" type="button" title="API Bildirimleri" aria-label="API bildirimleri"><span class="notice-svg">{ }</span><b>1</b></button>
          <div class="notice-pop"><header><strong>API / Entegrasyon</strong><small>Sistem hareketleri</small></header>
            <button data-go-module="API"><i>↻</i><span><b>1 kayıt kontrol bekliyor</b><small>Entegrasyon durumunu inceleyin</small></span></button>
          </div>
        </div>
      </div>`);
    $$('.notice-circle').forEach(btn=>btn.onclick=e=>{
      e.stopPropagation();
      const pop=btn.nextElementSibling, open=pop.classList.contains('open');
      $$('.notice-pop').forEach(x=>x.classList.remove('open'));
      if(!open) pop.classList.add('open');
    });
    $$('#triple-admin-notices [data-go-page]').forEach(b=>b.onclick=()=>{
      $(`[data-page="${b.dataset.goPage}"]`)?.click(); $$('.notice-pop').forEach(x=>x.classList.remove('open'));
    });
    $$('#triple-admin-notices [data-go-module]').forEach(b=>b.onclick=()=>{
      const target=$(`[data-module="${b.dataset.goModule}"]`); target?.click(); $$('.notice-pop').forEach(x=>x.classList.remove('open'));
    });
    document.addEventListener('click',e=>{if(!e.target.closest('#triple-admin-notices')) $$('.notice-pop').forEach(x=>x.classList.remove('open'))});
  }

  // Shipping quick editor: when "Kargoya Verildi" is chosen in order list,
  // show a compact inline editor; tracking number is OPTIONAL.
  function removeQuickShipping(row){ row?.nextElementSibling?.classList.contains('quick-shipping-row') && row.nextElementSibling.remove(); }
  function showQuickShipping(row, orderId){
    removeQuickShipping(row);
    const colspan=row.children.length || 9;
    const tr=document.createElement('tr');
    tr.className='quick-shipping-row';
    tr.innerHTML=`<td colspan="${colspan}"><div class="quick-shipping-editor">
      <div><strong>Kargo bilgisi</strong><small>#${orderId} · Takip numarası zorunlu değildir.</small></div>
      <label>Kargo Firması<select class="quick-carrier"><option>Yurtiçi Kargo</option><option>Aras Kargo</option><option>MNG Kargo</option><option>Sürat Kargo</option></select></label>
      <label>Takip No <span>(isteğe bağlı)</span><input class="quick-tracking" placeholder="Takip numarası"></label>
      <button type="button" class="outline quick-shipping-cancel">Vazgeç</button>
      <button type="button" class="primary quick-shipping-save">Kaydet</button>
    </div></td>`;
    row.after(tr);
    tr.querySelector('.quick-shipping-cancel').onclick=()=>tr.remove();
    tr.querySelector('.quick-shipping-save').onclick=()=>{
      const carrier=tr.querySelector('.quick-carrier').value;
      const tracking=tr.querySelector('.quick-tracking').value.trim();
      try{
        const all=JSON.parse(localStorage.getItem('parcanibul-order-shipping-v1')||'{}');
        all[orderId]={carrier,tracking,updatedAt:new Date().toISOString()};
        localStorage.setItem('parcanibul-order-shipping-v1',JSON.stringify(all));
      }catch{}
      toast?.(`Sipariş ${orderId} kargo bilgisi kaydedildi${tracking?'':' (takip no olmadan)'}`);
      tr.remove();
    };
  }
  document.addEventListener('change',e=>{
    const select=e.target.closest('.order-status-select'); if(!select)return;
    const row=select.closest('tr'); if(!row)return;
    if(select.value==='Kargoya Verildi') showQuickShipping(row,select.dataset.id);
    else removeQuickShipping(row);
  },true);

  // List settings: keep IdeaSoft-style compact panel instead of a full-screen modal.
  document.addEventListener('click',e=>{
    if(!e.target.closest('.list-settings-gear'))return;
    setTimeout(()=>{
      const modal=$('#list-settings-modal');
      if(modal){ modal.classList.add('list-settings-popover'); modal.classList.add('open'); }
    },0);
  },true);

  // Button/content alignment normalization.
  $$('button,.primary,.outline').forEach(b=>b.classList.add('admin-align-button'));
})();


/* ===== BUGÜNÜN TÜM KARARLARI PATCH — 2026-08-19 ===== */
(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const safeRead=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
  const safeWrite=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

  /* 1) Menü temizliği ve İçerik & Pazarlama birleşimi */
  function cleanMenus(){
    const remove=['Ödemeler','Ek Özellikler','Anketler','Promosyonlar','Puan Sistemi','Puan Geçmişi','Pos Kampanyaları','Paket Oluşturucu','Satın Alma Limiti','Hızlı Satın Al','Yapay Zeka Araçları','Uygulamalar'];
    $$('[data-module]').forEach(b=>{ if(remove.includes(b.dataset.module)) b.remove(); });

    const groups=$$('.nav-group');
    const contentGroup=groups.find(g=>g.querySelector('.group-toggle')?.textContent.includes('İçerik'));
    const campaignGroup=groups.find(g=>g.querySelector('.group-toggle')?.textContent.includes('Kampany'));
    if(contentGroup){
      const toggle=contentGroup.querySelector('.group-toggle');
      if(toggle) toggle.innerHTML='<i>▤</i>İçerik & Pazarlama <b>⌄</b>';
      const sub=contentGroup.querySelector('.submenu');
      const allowed=['Sayfalar','Bloglar','Formlar','İçerik Ayarları','Hediye Çekleri'];
      [...sub.querySelectorAll('button')].forEach(b=>{if(!allowed.includes(b.dataset.module)) b.remove()});
      let gift=$('[data-module="Hediye Çekleri"]');
      if(!gift && campaignGroup){
        gift=campaignGroup.querySelector('[data-module="Hediye Çekleri"]');
      }
      if(gift && gift.parentElement!==sub) sub.appendChild(gift);
      if(!sub.querySelector('[data-module="Hediye Çekleri"]')){
        sub.insertAdjacentHTML('beforeend','<button data-module="Hediye Çekleri">Hediye Çekleri</button>');
      }
    }
    if(campaignGroup) campaignGroup.remove();

    // Ayarlar altında Ödeme Ayarları; kargo/desi/fiyat zaten Kargo Ayarları içinde.
    const settingsGroup=groups.find(g=>g.querySelector('.group-toggle')?.textContent.includes('Ayarlar'));
    if(settingsGroup){
      const sub=settingsGroup.querySelector('.submenu');
      if(sub && !sub.querySelector('[data-setting-link="payment"]')){
        const general=sub.querySelector('[data-page="settings"]');
        general?.insertAdjacentHTML('afterend','<button data-setting-link="payment">Ödeme Ayarları</button>');
      }
    }
    $$('[data-setting-link="payment"]').forEach(b=>{
      if(b.dataset.pbBound)return;b.dataset.pbBound='1';
      b.onclick=()=>{
        page('settings');
        sessionStorage.setItem('parcanibul-open-setting','payment');
        if(typeof renderUsefulSettings==='function') renderUsefulSettings('payment');
        $$('.submenu button.active').forEach(x=>x.classList.remove('active'));b.classList.add('active');
      };
    });
  }

  /* 2) Ürün kaynağı: API / Manuel + filtre (harici script yoksa da çalışsın) */
  const manualKey='parcanibul-manual-product-ids';
  function productSourceFor(p){
    const manual=safeRead(manualKey,[]).map(String);
    return manual.includes(String(p.id)) || manual.includes(String(p.code)) ? 'Manuel' : 'API';
  }
  function ensureProductSource(){
    const table=$('.products-table'); if(!table)return;
    const head=table.querySelector('thead tr');
    if(head && !head.querySelector('[data-pb-source-head]')){
      const th=document.createElement('th');th.dataset.pbSourceHead='1';th.textContent='GÜNCELLEME YERİ';
      head.insertBefore(th,head.lastElementChild);
    }
    $$('#products-body tr').forEach((tr,i)=>{
      if(tr.querySelector('[data-pb-source-cell]'))return;
      const p=products?.[i]; if(!p)return;
      const td=document.createElement('td');td.dataset.pbSourceCell='1';
      const source=productSourceFor(p);
      td.innerHTML=`<span class="source-badge ${source==='API'?'api':'manual'}">${source}</span>`;
      tr.insertBefore(td,tr.lastElementChild);
    });
    const drawer=$('#product-filter-drawer .filter-grid');
    if(drawer && !$('#product-source-filter')){
      const label=document.createElement('label');
      label.innerHTML='Güncelleme Yeri<select id="product-source-filter"><option value="">Tümü</option><option>API</option><option>Manuel</option></select>';
      drawer.appendChild(label);
      $('#product-source-filter').onchange=()=>{
        const v=$('#product-source-filter').value;
        $$('#products-body tr').forEach(r=>{const s=r.querySelector('[data-pb-source-cell]')?.textContent.trim();r.hidden=!!v&&s!==v});
      };
    }
  }
  document.addEventListener('submit',e=>{
    if(e.target.id!=='product-form')return;
    const id=$('#product-id')?.value;
    if(!id){
      const code=$('#product-code')?.value?.trim();
      const arr=safeRead(manualKey,[]);
      if(code && !arr.map(String).includes(String(code))){arr.push(code);safeWrite(manualKey,arr)}
    }
  },true);

  /* 3) Sepet Hatırlatma: IdeaSoft benzeri iki sekme + filtre */
  const abandonedCarts=[
    {name:'Ahmet Yılmaz',mail:'ahmet@example.com',phone:'0532 111 22 33',count:3,total:'3.250,00 TL',last:'19 Ağu 20:14',mailStatus:'Gönderilmedi',status:'Bekliyor'},
    {name:'Mehmet Kaya',mail:'mehmet@example.com',phone:'0542 222 33 44',count:2,total:'1.840,00 TL',last:'19 Ağu 18:42',mailStatus:'Gönderildi',status:'Mail Gönderildi'},
    {name:'Ayşe Demir',mail:'ayse@example.com',phone:'0553 333 44 55',count:1,total:'890,00 TL',last:'18 Ağu 22:10',mailStatus:'Gönderildi',status:'Geri Kazanıldı'}
  ];
  const abandonedOrders=[
    {name:'Murat Acar',mail:'murat@example.com',total:'4.200,00 TL',last:'19 Ağu 17:21',mailStatus:'Gönderildi',status:'Bekliyor'},
    {name:'Selin Koç',mail:'selin@example.com',total:'2.175,00 TL',last:'18 Ağu 16:08',mailStatus:'Gönderilmedi',status:'Bekliyor'}
  ];
  function renderCartReminder(){
    const root=$('#module-page'); if(!root)return;
    $('#module-section').textContent='SİPARİŞLER';
    $('#module-title').textContent='Sepet Hatırlatma';
    $('#module-description').textContent='Terk edilen sepetleri ve sonuçlanmayan siparişleri takip edin.';
    root.innerHTML=`<div class="page-title"><div><small>SİPARİŞLER</small><h1>Sepet Hatırlatma</h1><p>Terk edilen sepetleri filtreleyin ve müşteriye hızlıca ulaşın.</p></div></div>
      <article class="card reminder-panel has-list-settings">
        <div class="reminder-tabs"><button class="active" data-reminder-tab="cart">Terk Edilen Sepetler</button><button data-reminder-tab="order">Terkedilen Siparişler</button></div>
        <div class="reminder-tools">
          <button class="filter-button" id="reminder-filter-toggle">☷ <span>Filtreler</span><b>⌄</b></button>
          <label class="order-search">⌕<input id="reminder-search" placeholder="Müşteri, e-posta veya telefon ara"></label>
        </div>
        <div class="reminder-filter" id="reminder-filter">
          <label>Durum<select id="reminder-status"><option value="">Tümü</option><option>Bekliyor</option><option>Mail Gönderildi</option><option>Geri Kazanıldı</option></select></label>
          <label>Mail Durumu<select id="reminder-mail"><option value="">Tümü</option><option>Gönderildi</option><option>Gönderilmedi</option></select></label>
          <label>Başlangıç Tarihi<input type="date" id="reminder-date-from"></label>
          <label>Bitiş Tarihi<input type="date" id="reminder-date-to"></label>
          <label>Min. Tutar<input type="number" id="reminder-min"></label>
          <label>Maks. Tutar<input type="number" id="reminder-max"></label>
          <div class="filter-actions"><button class="outline" id="reminder-clear">Temizle</button><button class="primary" id="reminder-apply">Uygula</button></div>
        </div>
        <div class="scroll"><table class="reminder-table"><thead></thead><tbody id="reminder-body"></tbody></table></div>
      </article>`;
    let tab='cart';
    const draw=()=>{
      const q=($('#reminder-search')?.value||'').toLocaleLowerCase('tr');
      const st=$('#reminder-status')?.value||'', ms=$('#reminder-mail')?.value||'';
      const rows=(tab==='cart'?abandonedCarts:abandonedOrders).filter(r=>
        (!q||`${r.name} ${r.mail} ${r.phone||''}`.toLocaleLowerCase('tr').includes(q))&&(!st||r.status===st)&&(!ms||r.mailStatus===ms)
      );
      $('.reminder-table thead').innerHTML=tab==='cart'
        ?'<tr><th>MÜŞTERİ</th><th>E-POSTA</th><th>TELEFON</th><th>ÜRÜN</th><th>SEPET TUTARI</th><th>SON GÜNCELLEME</th><th>MAIL DURUMU</th><th>DURUM</th><th>İŞLEM</th></tr>'
        :'<tr><th>MÜŞTERİ</th><th>E-POSTA</th><th>TUTAR</th><th>SON GÜNCELLEME</th><th>MAIL DURUMU</th><th>DURUM</th><th>İŞLEM</th></tr>';
      $('#reminder-body').innerHTML=rows.map(r=>tab==='cart'
        ?`<tr><td><strong>${r.name}</strong></td><td>${r.mail}</td><td>${r.phone}</td><td>${r.count} ürün</td><td><strong>${r.total}</strong></td><td>${r.last}</td><td>${r.mailStatus}</td><td><span class="status">${r.status}</span></td><td><div class="row-actions"><button title="Sepeti Gör">◉</button><button title="Hatırlatma Gönder">✉</button><button title="Müşteri Kartı">♙</button></div></td></tr>`
        :`<tr><td><strong>${r.name}</strong></td><td>${r.mail}</td><td><strong>${r.total}</strong></td><td>${r.last}</td><td>${r.mailStatus}</td><td><span class="status">${r.status}</span></td><td><div class="row-actions"><button title="Detay">◉</button><button title="Hatırlatma Gönder">✉</button></div></td></tr>`
      ).join('')||'<tr><td colspan="9" class="empty-row">Kriterlere uygun kayıt bulunamadı.</td></tr>';
    };
    $$('.reminder-tabs button').forEach(b=>b.onclick=()=>{$$('.reminder-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');tab=b.dataset.reminderTab;draw()});
    $('#reminder-filter-toggle').onclick=()=>$('#reminder-filter').classList.toggle('open');
    $('#reminder-search').oninput=draw;$('#reminder-apply').onclick=draw;
    $('#reminder-clear').onclick=()=>{$('#reminder-status').value='';$('#reminder-mail').value='';$('#reminder-search').value='';$('#reminder-min').value='';$('#reminder-max').value='';draw()};
    draw();
    if(typeof ensureListGears==='function') ensureListGears();
  }

  /* 4) İptal / İade: yönetici listesindeki bilgi alanlarını zenginleştir */
  function enhanceReturns(){
    if($('#module-title')?.textContent.trim()!=='İptal ve İade')return;
    const root=$('#module-page');
    const table=root?.querySelector('table'); if(!table)return;
    const head=table.querySelector('thead tr');
    if(head && !head.textContent.includes('TALEP TÜRÜ')){
      head.innerHTML='<th>TALEP NO</th><th>SİPARİŞ</th><th>MÜŞTERİ</th><th>SEÇİLEN ÜRÜN</th><th>TALEP TÜRÜ</th><th>NEDEN</th><th>DURUM</th><th>İŞLEM</th>';
      const rows=[
        ['IA-1042','#192580','Ömer Çelik','Renault Fren Balatası','İade','Aracıma uymadı','İnceleniyor'],
        ['IA-1041','#192541','Selin Acar','Megane El Fren Kolu','İptal','Yanlış ürün seçtim','Onaylandı'],
        ['IA-1040','#192502','Burak Koç','Clio Filtre Seti','İade','Hasarlı geldi','Tamamlandı']
      ];
      const body=table.querySelector('tbody');
      body.innerHTML=rows.map(r=>`<tr>${r.map((v,i)=>`<td>${i===0||i===1?`<strong>${v}</strong>`:v}</td>`).join('')}<td><div class="row-actions"><button title="Detay">◉</button><button title="Onayla">✓</button></div></td></tr>`).join('');
    }
  }

  /* 5) Sipariş listesinde Kargoya Verildi -> küçük POPUP; takip no zorunlu değil. */
  function ensureShippingQuickModal(){
    if($('#shipping-quick-modal'))return;
    document.body.insertAdjacentHTML('beforeend',`<div class="modal shipping-quick-modal" id="shipping-quick-modal"><div class="modal-box shipping-quick-box">
      <div class="modal-head"><div><small>SİPARİŞ HIZLI İŞLEM</small><h2>Kargoya Verildi</h2></div><button class="modal-close" id="shipping-quick-close">×</button></div>
      <p class="shipping-quick-note">Sipariş detayına girmeden kargo bilgisini ekleyebilirsiniz. Takip numarası zorunlu değildir.</p>
      <div class="shipping-quick-grid">
        <label>Kargo Firması<select id="shipping-quick-carrier"><option>Yurtiçi Kargo</option><option>Aras Kargo</option><option>MNG Kargo</option><option>Sürat Kargo</option></select></label>
        <label>Takip Numarası <small>(isteğe bağlı)</small><input id="shipping-quick-tracking" placeholder="Takip numarası"></label>
      </div>
      <div class="modal-actions"><button class="outline" id="shipping-quick-cancel">Vazgeç</button><button class="primary" id="shipping-quick-save">Kaydet</button></div>
    </div></div>`);
    $('#shipping-quick-close').onclick=$('#shipping-quick-cancel').onclick=()=>$('#shipping-quick-modal').classList.remove('open');
    $('#shipping-quick-modal').addEventListener('click',e=>{if(e.target.id==='shipping-quick-modal')e.currentTarget.classList.remove('open')});
  }
  let quickOrderId=null;
  document.addEventListener('change',e=>{
    const select=e.target.closest('#orders-body .order-status-select'); if(!select||select.value!=='Kargoya Verildi')return;
    setTimeout(()=>$$('.quick-shipping-row').forEach(x=>x.remove()),0); // eski inline yaklaşımı kapat
    ensureShippingQuickModal();quickOrderId=select.dataset.id;
    const saved=safeRead('parcanibul-order-shipping-v1',{})[quickOrderId]||{};
    $('#shipping-quick-carrier').value=saved.carrier||'Yurtiçi Kargo';$('#shipping-quick-tracking').value=saved.tracking||'';
    $('#shipping-quick-modal').classList.add('open');
  },true);
  document.addEventListener('click',e=>{
    if(e.target.id!=='shipping-quick-save')return;
    const all=safeRead('parcanibul-order-shipping-v1',{});
    all[quickOrderId]={carrier:$('#shipping-quick-carrier').value,tracking:$('#shipping-quick-tracking').value.trim(),updatedAt:new Date().toISOString()};
    safeWrite('parcanibul-order-shipping-v1',all);$('#shipping-quick-modal').classList.remove('open');
    toast?.(`Sipariş #${quickOrderId} kargo bilgisi kaydedildi`);
  });

  /* 6) Sipariş detayında popup YOK: sağ tarafta kargo alanı açılır. */
  function syncDetailShipping(){
    const detail=$('#order-detail-view.open'); if(!detail)return;
    const status=$('#detail-order-status')?.value;
    let card=$('#detail-shipping-card');
    if(status!=='Kargoya Verildi'){card?.remove();return}
    const id=sessionStorage.getItem('parcanibul-open-order');const saved=safeRead('parcanibul-order-shipping-v1',{})[id]||{};
    if(!card){
      const statusCard=$('#detail-order-status')?.closest('.card');
      statusCard?.insertAdjacentHTML('afterend',`<article class="card detail-shipping-card" id="detail-shipping-card"><h3>Kargo Bilgileri</h3>
        <label>Kargo Firması<select id="detail-carrier"><option>Yurtiçi Kargo</option><option>Aras Kargo</option><option>MNG Kargo</option><option>Sürat Kargo</option></select></label>
        <label>Takip Numarası <small>(isteğe bağlı)</small><input id="detail-tracking" placeholder="Takip numarası"></label>
        <small class="detail-shipping-help">Takip numarası daha sonra da eklenebilir.</small></article>`);
      card=$('#detail-shipping-card');
    }
    $('#detail-carrier').value=saved.carrier||'Yurtiçi Kargo';$('#detail-tracking').value=saved.tracking||'';
  }
  document.addEventListener('change',e=>{if(e.target.id==='detail-order-status')setTimeout(syncDetailShipping,0)},true);
  document.addEventListener('click',e=>{
    if(e.target.id!=='save-detail-order')return;
    const id=sessionStorage.getItem('parcanibul-open-order');if(!id||!$('#detail-shipping-card'))return;
    const all=safeRead('parcanibul-order-shipping-v1',{});
    all[id]={carrier:$('#detail-carrier').value,tracking:$('#detail-tracking').value.trim(),updatedAt:new Date().toISOString()};
    safeWrite('parcanibul-order-shipping-v1',all);
  },true);

  /* 7) Ayar dişlisi: başlık çizgisi üzerinde, küçük dropdown; sayfa içeriği tabloya göre otomatik */
  function normalizeGears(){
    $$('.list-settings-gear').forEach(g=>{
      const host=g.closest('.card,.order-panel,.module-card');
      if(host){host.classList.add('pb-gear-host');}
    });
  }

  /* 8) Modern işlem ikonları ve buton hizaları */
  function modernizeActions(){
    $$('.row-actions button,.more').forEach(b=>{
      b.classList.add('modern-icon-button');
      const t=b.getAttribute('title')||'';
      if(/Sil/i.test(t)) b.classList.add('is-danger');
      if(/Düzenle/i.test(t)) b.classList.add('is-edit');
    });
  }

  function run(){
    cleanMenus();ensureProductSource();normalizeGears();modernizeActions();syncDetailShipping();
    if($('#module-title')?.textContent.trim()==='İptal ve İade')enhanceReturns();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();

  // Intercept Sepet Hatırlatma after existing module handler has switched page.
  /* Eski Sepet Hatırlatma capture handler devre dışı: yeni birleşik ekran kullanılıyor. */
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-module="İptal ve İade"]');if(!b)return;
    setTimeout(()=>{enhanceReturns();run()},0);
  },true);

  // Safari düzeltmesi: body-wide MutationObserver kaldırıldı.
  // cleanMenus() ve diğer düzenleyiciler kendi ekran açılış/tıklama akışlarında zaten çağrılıyor.
  // Observer aynı DOM'u tekrar tekrar değiştirerek sonsuz döngü oluşturuyordu.
})();


/* ===== MÜŞTERİ -> YÖNETİCİ İADE/İPTAL ORTAK VERİ PATCH ===== */
(()=>{
  const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  function renderSharedReturns(){
    const title=document.querySelector('#module-title');
    if(!title || title.textContent.trim()!=='İptal ve İade') return;
    const table=document.querySelector('#module-page table');
    if(!table) return;
    const list=read('parcanibul-returns',[]);
    if(!list.length) return; // keep demo rows until real customer request exists
    table.querySelector('thead tr').innerHTML='<th>TALEP NO</th><th>SİPARİŞ</th><th>MÜŞTERİ</th><th>SEÇİLEN ÜRÜN</th><th>TALEP TÜRÜ</th><th>NEDEN</th><th>DURUM</th><th>İŞLEM</th>';
    table.querySelector('tbody').innerHTML=list.map(r=>{
      const products=(r.items||[]).map(i=>`${esc(i.name)}${i.returnQty?` (${esc(i.returnQty)} adet)`:''}`).join('<br>')||'-';
      return `<tr><td><strong>${esc(r.id)}</strong></td><td><strong>${esc(r.ref||r.orderId)}</strong></td><td>${esc(r.customer?.name||'-')}</td><td>${products}</td><td><span class="source-badge manual">${esc(r.type||'İade')}</span></td><td>${esc(r.reason||'-')}</td><td>${esc(r.status||'İnceleme Bekliyor')}</td><td><div class="row-actions"><button title="Detay">◉</button><button title="Onayla" data-return-approve="${esc(r.id)}">✓</button></div></td></tr>`;
    }).join('');
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-module="İptal ve İade"]')) setTimeout(renderSharedReturns,0);
    const approve=e.target.closest('[data-return-approve]');
    if(approve){
      const all=read('parcanibul-returns',[]);
      const r=all.find(x=>String(x.id)===String(approve.dataset.returnApprove));
      if(r){r.status='Onaylandı';localStorage.setItem('parcanibul-returns',JSON.stringify(all));renderSharedReturns();}
    }
  },true);
  window.addEventListener('storage',e=>{if(e.key==='parcanibul-returns')renderSharedReturns()});
  // Safari düzeltmesi: renderSharedReturns kendi tablo HTML'ini değiştirdiği için
  // body MutationObserver ile izlenmesi sonsuz tekrar oluşturuyordu.
  // İade ekranı tıklama ve storage event'i üzerinden güncellenir.
})();


/* ===== 20.08 UI POPUP / PROFIL / AYAR KESIN DUZELTME ===== */
(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

  function closeAllFloating(except=null){
    $$('.notice-popover,.admin-profile-menu,.list-settings-popover,#list-settings-modal').forEach(p=>{
      if(p!==except){p.classList.remove('open');p.classList.remove('show');p.setAttribute('aria-hidden','true');}
    });
    $$('.notice-icon,.admin-profile-trigger,.list-settings-gear').forEach(b=>{
      if(!except || !except.contains?.(b)) b.classList.remove('active');
    });
  }

  function positionFixed(pop,anchor,{rightAlign=true,gap=8}={}){
    if(!pop||!anchor)return;
    const r=anchor.getBoundingClientRect();
    pop.style.position='fixed';
    pop.style.zIndex='10050';
    pop.style.margin='0';
    pop.style.left='auto'; pop.style.right='auto'; pop.style.top=(r.bottom+gap)+'px';
    const w=pop.offsetWidth||320;
    let left=rightAlign ? r.right-w : r.left;
    left=Math.max(12,Math.min(left,window.innerWidth-w-12));
    pop.style.left=left+'px';
  }

  // Notifications: only one can be open. Clicking another closes the previous one.
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('.notice-icon,[data-notice-trigger]');
    if(trigger){
      e.preventDefault(); e.stopPropagation();
      const explicit=trigger.dataset.noticeTarget;
      let pop=explicit?document.querySelector(explicit):null;
      if(!pop){
        const id=trigger.id||'';
        pop=document.querySelector(`[data-notice-popover="${trigger.dataset.notice||id}"]`) ||
            trigger.parentElement?.querySelector('.notice-popover');
      }
      if(pop){
        const wasOpen=pop.classList.contains('open')||pop.classList.contains('show');
        closeAllFloating();
        if(!wasOpen){
          pop.classList.add('open','show'); pop.setAttribute('aria-hidden','false');
          positionFixed(pop,trigger,{rightAlign:true,gap:8});
          trigger.classList.add('active');
        }
      }
      return;
    }

    // Top-right profile only. Do not allow the menu to anchor to the sidebar identity card.
    const profileTrigger=e.target.closest('.admin-profile-trigger,#admin-profile-trigger,.topbar .profile,.topbar .avatar,.topbar [data-profile-trigger]');
    if(profileTrigger){
      e.preventDefault();e.stopPropagation();
      const menu=$('.admin-profile-menu,#admin-profile-menu');
      if(menu){
        const wasOpen=menu.classList.contains('open')||menu.classList.contains('show');
        closeAllFloating();
        if(!wasOpen){
          menu.classList.add('open','show');menu.setAttribute('aria-hidden','false');
          positionFixed(menu,profileTrigger,{rightAlign:true,gap:8});
          profileTrigger.classList.add('active');
        }
      }
      return;
    }

    // IdeaSoft-like compact list settings gear.
    const gear=e.target.closest('.list-settings-gear');
    if(gear){
      e.preventDefault();e.stopPropagation();
      const pop=$('#list-settings-modal,.list-settings-popover');
      if(pop){
        const wasOpen=pop.classList.contains('open')||pop.classList.contains('show');
        closeAllFloating();
        if(!wasOpen){
          pop.classList.add('open','show','pb-compact-settings');pop.setAttribute('aria-hidden','false');
          positionFixed(pop,gear,{rightAlign:true,gap:6});
          gear.classList.add('active');
        }
      }
      return;
    }

    if(!e.target.closest('.notice-popover,.admin-profile-menu,.list-settings-popover,#list-settings-modal')){
      closeAllFloating();
    }
  },true);

  // Escape closes whichever floating panel is open.
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAllFloating()});

  // Keep open popover attached to its top-right control on resize.
  window.addEventListener('resize',()=>closeAllFloating());

  // Force the profile menu out of sidebar layout if an older patch inserted it there.
  function normalizeProfile(){
    const menu=$('.admin-profile-menu,#admin-profile-menu');
    if(menu && menu.parentElement!==document.body) document.body.appendChild(menu);
  }
  function normalizeSettingsGear(){
    $$('.list-settings-gear').forEach(g=>{
      g.innerHTML='<span aria-hidden="true">⚙</span>';
      g.setAttribute('title','Liste ayarları');
      g.setAttribute('aria-label','Liste ayarları');
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{normalizeProfile();normalizeSettingsGear()});
  else {normalizeProfile();normalizeSettingsGear()}
})();


/* ==========================================================================
   PARÇANI BUL — 20 AĞUSTOS GITHUB FINAL
   Bu blok, önceki deneme yamalarının üstünde tek doğrulama katmanıdır.
   ========================================================================== */
(()=>{
  'use strict';
  const q=(s,r=document)=>r.querySelector(s);
  const qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const moneyTR=n=>Number(n||0).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL';

  /* ---------- 1) ÜST BAR / ESKİ ZİL / PROFİL ---------- */
  function closeFloaters(except=null){
    qa('.notice-pop,.notice-popover,.admin-profile-menu,#pb-column-panel,#pb-customer-menu').forEach(el=>{
      if(el!==except) el.classList.remove('open','show');
    });
    qa('.notice-circle,.admin-profile-trigger,.list-settings-gear').forEach(el=>el.classList.remove('active'));
  }

  function positionPopover(pop, anchor, width=320){
    if(!pop||!anchor)return;
    pop.style.width=width+'px';
    pop.style.position='fixed';
    pop.style.zIndex='12000';
    const r=anchor.getBoundingClientRect();
    const w=Math.min(width,window.innerWidth-24);
    const left=Math.max(12,Math.min(r.right-w,window.innerWidth-w-12));
    pop.style.left=left+'px';
    pop.style.right='auto';
    pop.style.top=(r.bottom+8)+'px';
    pop.style.bottom='auto';
  }

  function ensureTopProfile(){
    const actions=q('main>header .actions');
    if(!actions)return;

    // Eski tek zil her durumda silinir.
    q('#admin-notification-wrap')?.remove();

    // Sağ üstteki eski harf rozeti yerine gerçek profil düğmesi.
    qa(':scope > span',actions).forEach(s=>s.remove());
    if(!q('#admin-profile-trigger')){
      actions.insertAdjacentHTML('beforeend',
        '<button type="button" class="admin-profile-trigger" id="admin-profile-trigger" aria-label="Profil menüsü"><span>RY</span><i>⌄</i></button>');
    }

    let menu=q('#admin-profile-menu');
    if(!menu){
      document.body.insertAdjacentHTML('beforeend',`
        <div class="admin-profile-menu" id="admin-profile-menu">
          <div class="admin-profile-menu-head">
            <span class="profile-avatar">RY</span>
            <div><b>Recep Yılmaz</b><small>Yönetici</small></div>
          </div>
          <button type="button" data-profile-final="profile"><span>👤</span><b>Profilim</b></button>
          <button type="button" data-profile-final="settings"><span>⚙</span><b>Genel Ayarlar</b></button>
          <button type="button" data-profile-final="password"><span>🔑</span><b>Şifre Değiştir</b></button>
          <button type="button" data-profile-final="help"><span>?</span><b>Yardım Merkezi</b></button>
          <div class="admin-profile-divider"></div>
          <button type="button" data-profile-final="logout" class="danger"><span>↪</span><b>Çıkış Yap</b></button>
        </div>`);
      menu=q('#admin-profile-menu');
    } else if(menu.parentElement!==document.body) {
      document.body.appendChild(menu);
    }

    // Sol altta eski profil kartı kalmışsa kaldır.
    q('.sidebar > .profile')?.remove();
  }

  function removeLegacyBell(){
    q('#admin-notification-wrap')?.remove();
  }

  // Yalnızca header actions izleniyor; recursive DOM döngüsü oluşturmaz.
  const topActions=q('main>header .actions');
  if(topActions){
    /* Safari güvenliği: bildirim observer'ı kaldırıldı; init sırasında temizlenir. */
  }

  function bindNotificationCenters(){
    qa('.notice-circle').forEach(btn=>{
      btn.onclick=e=>{
        e.preventDefault();e.stopPropagation();
        const pop=btn.parentElement?.querySelector('.notice-pop');
        if(!pop)return;
        const opened=pop.classList.contains('open');
        closeFloaters();
        if(!opened){
          pop.classList.add('open');
          btn.classList.add('active');
          positionPopover(pop,btn,350);
        }
      };
    });
  }

  /* ---------- 2) SOL MENÜ: TEK AKTİF / ANA BAŞLIK İLK SAYFAYI AÇAR ---------- */
  const originalPage = typeof page==='function' ? page : null;
  function sidebarActivate(target){
    qa('.side-nav .submenu button,.side-nav>.nav').forEach(x=>x.classList.remove('active'));
    qa('.side-nav .nav-group').forEach(g=>g.classList.remove('open','current-group'));
    if(!target)return;
    target.classList.add('active');
    const group=target.closest('.nav-group');
    if(group){
      group.classList.add('open','current-group');
      group.querySelector('.group-toggle')?.classList.add('group-current');
    }
  }
  function cleanupGroupStyles(){
    qa('.group-toggle').forEach(x=>x.classList.remove('group-current'));
  }
  function syncSidebarForPage(id){
    cleanupGroupStyles();
    let target=null;
    if(id==='dashboard') target=q('.side-nav>.nav[data-page="dashboard"]');
    else if(id==='analytics') target=q('[data-stats-summary]');
    else if(id==='settings') target=q('.nav-group [data-page="settings"]');
    else if(id==='shipping') target=q('[data-module="Kargo Ayarları"]');
    else if(id==='mail-settings') target=q('[data-module="Mail Yönetimi"]');
    else if(id==='sms-settings') target=q('[data-module="SMS Ayarları"]');
    else if(id==='job-queue') target=q('[data-module="İşlem Kuyruğu"]');
    else target=q(`.side-nav [data-page="${CSS.escape(id)}"]`);
    sidebarActivate(target);
  }

  if(originalPage){
    page=function(id){
      originalPage(id);
      syncSidebarForPage(id);
      closeFloaters();
      setTimeout(()=>{ensureTableGears();},0);
    };
  }

  function bindGroupNavigation(){
    qa('.group-toggle').forEach(toggle=>{
      toggle.onclick=e=>{
        e.preventDefault();e.stopPropagation();
        const group=toggle.closest('.nav-group');
        qa('.nav-group').forEach(g=>{if(g!==group)g.classList.remove('open','current-group')});
        group.classList.add('open','current-group');

        const first=[...group.querySelectorAll('.submenu button')].find(b=>!b.hidden && getComputedStyle(b).display!=='none');
        if(first) first.click();
      };
    });

    document.addEventListener('click',e=>{
      const sub=e.target.closest('.side-nav .submenu button');
      if(!sub)return;
      cleanupGroupStyles();
      sidebarActivate(sub);
    },true);
  }

  /* ---------- 3) HEADER TEMİZLİĞİ ---------- */
  function cleanHeader(){
    const menu=q('#menu'); if(menu) menu.style.display='none';
    const crumb=q('.breadcrumb'); if(crumb) crumb.style.display='none';
    const search=q('main>header .search');
    if(search){
      search.classList.add('pb-clean-search');
      search.querySelector('input')?.setAttribute('placeholder','Ürün, sipariş, müşteri veya ayar ara...');
    }
  }

  /* ---------- 4) IDEASOFT TARZI TABLO AYAR DİŞLİSİ ---------- */
  function tableKey(table){
    const active=q('.page.active');
    const module=q('#module-title')?.textContent.trim()||'';
    return 'pb-columns-'+(active?.id||'page')+'-'+module.replace(/\s+/g,'-').toLocaleLowerCase('tr-TR');
  }

  function applyColumnPrefs(table,prefs){
    const heads=[...table.querySelectorAll('thead th')];
    heads.forEach((th,i)=>{
      const visible=prefs.visible?.[i]!==false;
      th.style.display=visible?'':'none';
      table.querySelectorAll(`tbody tr`).forEach(tr=>{
        const td=tr.children[i]; if(td) td.style.display=visible?'':'none';
      });
    });

    // Önce sticky kalıntılarını temizle.
    table.querySelectorAll('th,td').forEach(c=>{
      c.classList.remove('pb-pinned-col');
      c.style.left='';
    });

    let left=0;
    heads.forEach((th,i)=>{
      if(prefs.pinned?.includes(i) && prefs.visible?.[i]!==false){
        const width=th.getBoundingClientRect().width || 90;
        th.classList.add('pb-pinned-col'); th.style.left=left+'px';
        table.querySelectorAll('tbody tr').forEach(tr=>{
          const td=tr.children[i];
          if(td){td.classList.add('pb-pinned-col');td.style.left=left+'px'}
        });
        left+=width;
      }
    });
  }

  function ensureColumnPanel(){
    if(q('#pb-column-panel'))return q('#pb-column-panel');
    document.body.insertAdjacentHTML('beforeend',`
      <aside id="pb-column-panel" class="pb-column-panel" aria-hidden="true">
        <div class="pb-column-head"><b>Görüntülenen sütunlar</b><button type="button" id="pb-column-close">×</button></div>
        <div id="pb-column-list"></div>
        <div class="pb-column-foot"><button type="button" id="pb-column-reset">Varsayılana dön</button></div>
      </aside>`);
    q('#pb-column-close').onclick=()=>q('#pb-column-panel').classList.remove('open');
    return q('#pb-column-panel');
  }

  let activeSettingsTable=null;
  function openColumnPanel(gear){
    const host=gear.closest('.pb-settings-host,.has-list-settings,.card,.order-panel,.module-card');
    const table=host?.querySelector('table');
    if(!table)return;
    activeSettingsTable=table;
    const panel=ensureColumnPanel();
    const key=tableKey(table);
    const heads=[...table.querySelectorAll('thead th')];
    const saved=read(key,{visible:{},pinned:[]});
    const list=q('#pb-column-list');
    list.innerHTML=heads.map((th,i)=>{
      const label=(th.textContent||'').trim()||`Sütun ${i+1}`;
      const visible=saved.visible?.[i]!==false;
      const pinned=(saved.pinned||[]).includes(i);
      return `<div class="pb-column-row" data-col="${i}">
        <button type="button" class="pb-pin ${pinned?'active':''}" title="Sabitle">⌖</button>
        <span>${esc(label)}</span>
        <button type="button" class="pb-eye ${visible?'active':''}" title="Göster / gizle">${visible?'◉':'○'}</button>
      </div>`;
    }).join('');

    list.onclick=e=>{
      const row=e.target.closest('.pb-column-row'); if(!row)return;
      const i=+row.dataset.col;
      const prefs=read(key,{visible:{},pinned:[]});
      prefs.visible=prefs.visible||{}; prefs.pinned=prefs.pinned||[];
      if(e.target.closest('.pb-eye')){
        prefs.visible[i]=prefs.visible[i]===false;
      }else if(e.target.closest('.pb-pin')){
        prefs.pinned.includes(i)?prefs.pinned=prefs.pinned.filter(x=>x!==i):prefs.pinned.push(i);
      }else return;
      write(key,prefs);
      applyColumnPrefs(table,prefs);
      openColumnPanel(gear);
    };
    q('#pb-column-reset').onclick=()=>{
      localStorage.removeItem(key);
      applyColumnPrefs(table,{visible:{},pinned:[]});
      openColumnPanel(gear);
    };
    applyColumnPrefs(table,saved);
    closeFloaters(panel);
    panel.classList.add('open');
    panel.setAttribute('aria-hidden','false');
    gear.classList.add('active');
    positionPopover(panel,gear,285);
  }

  function ensureTableGears(){
    qa('.page.active').forEach(root=>{
      qa('table',root).forEach(table=>{
        if(table.closest('.refund-detail-tabs-content')||table.closest('#order-detail-view')||table.closest('.pb-member-detail')||table.closest('.pb-category-editor')||table.closest('.pb-brand-editor')||table.closest('.product-editor'))return;
        const host=table.closest('.card,.order-panel,.module-card,.product-list-panel,.shipping-table-card')||table.parentElement;
        if(!host)return;
        host.classList.add('pb-settings-host');
        let gear=host.querySelector(':scope > .list-settings-gear');
        if(!gear){
          gear=document.createElement('button');
          gear.type='button';gear.className='list-settings-gear';
          gear.innerHTML='⚙';gear.title='Görüntülenen sütunlar';
          host.prepend(gear);
        }
        gear.onclick=e=>{e.preventDefault();e.stopPropagation();openColumnPanel(gear)};
        const prefs=read(tableKey(table),{visible:{},pinned:[]});
        applyColumnPrefs(table,prefs);
      });
    });
  }

  /* ---------- 5) MÜŞTERİ İŞLEM BUTONLARI ---------- */
  const originalRenderCustomers = typeof renderCustomers==='function' ? renderCustomers : null;
  function decorateCustomers(){
    qa('#customers-body tr').forEach(tr=>{
      const name=tr.querySelector('.person strong')?.textContent.trim()||'';
      const btn=tr.querySelector('.more');
      if(btn){btn.dataset.customerName=name;btn.title='Müşteri işlemleri';btn.setAttribute('aria-label','Müşteri işlemleri')}
    });
  }
  if(originalRenderCustomers){
    renderCustomers=function(){originalRenderCustomers();decorateCustomers();ensureTableGears()};
    renderCustomers();
  }

  function ensureCustomerMenu(){
    if(q('#pb-customer-menu'))return q('#pb-customer-menu');
    document.body.insertAdjacentHTML('beforeend',`
      <div id="pb-customer-menu" class="pb-customer-menu">
        <button data-customer-action="view">◉ <span>Müşteriyi Gör</span></button>
        <button data-customer-action="orders">▣ <span>Siparişlerini Aç</span></button>
        <button data-customer-action="edit">✎ <span>Düzenle</span></button>
        <button data-customer-action="delete" class="danger">⌫ <span>Sil</span></button>
      </div>`);
    return q('#pb-customer-menu');
  }
  let selectedCustomerName='';
  function openCustomerMenu(btn){
    selectedCustomerName=btn.dataset.customerName||'';
    const menu=ensureCustomerMenu();
    closeFloaters(menu);menu.classList.add('open');
    positionPopover(menu,btn,205);
  }
  function customerByName(name){return typeof customers!=='undefined'?customers.find(c=>c[0]===name):null}
  function customerDetail(c){
    if(!c)return;
    q('#pb-customer-detail')?.remove();
    document.body.insertAdjacentHTML('beforeend',`
      <div class="modal open" id="pb-customer-detail"><div class="modal-box pb-customer-detail-box">
        <div class="modal-head"><div><small>MÜŞTERİ KARTI</small><h2>${esc(c[0])}</h2></div><button type="button" id="pb-customer-detail-close">×</button></div>
        <div class="pb-customer-detail-grid">
          <span><small>E-posta</small><b>${esc(c[2])}</b></span>
          <span><small>Telefon</small><b>${esc(c[3])}</b></span>
          <span><small>Sipariş</small><b>${esc(c[4])}</b></span>
          <span><small>Toplam Harcama</small><b>${esc(c[5])}</b></span>
          <span><small>Kayıt Tarihi</small><b>${esc(c[6])}</b></span>
        </div>
        <div class="modal-actions"><button class="outline" id="pb-customer-detail-orders">Siparişleri</button><button class="primary" id="pb-customer-detail-close2">Kapat</button></div>
      </div></div>`);
    q('#pb-customer-detail-close').onclick=q('#pb-customer-detail-close2').onclick=()=>q('#pb-customer-detail').remove();
    q('#pb-customer-detail-orders').onclick=()=>{q('#pb-customer-detail').remove();page('orders');q('#order-search').value=c[0];renderOrders()};
  }

  /* ---------- 6) SEPET HATIRLATMA: AKTİF SEPETLER AYNI EKRANDA ---------- */
  const cartRows=[
    {name:'Ahmet Yılmaz',mail:'ahmet@example.com',phone:'0532 111 22 33',count:3,total:'3.250,00 TL',last:'2 dk önce',mailStatus:'Gönderilmedi',status:'Aktif'},
    {name:'Mehmet Kaya',mail:'mehmet@example.com',phone:'0542 222 33 44',count:2,total:'1.840,00 TL',last:'8 dk önce',mailStatus:'Gönderildi',status:'Hatırlatıldı'},
    {name:'Ayşe Demir',mail:'ayse@example.com',phone:'0553 333 44 55',count:1,total:'890,00 TL',last:'14 dk önce',mailStatus:'Gönderildi',status:'Geri Kazanıldı'},
    {name:'Misafir Ziyaretçi',mail:'-',phone:'-',count:4,total:'4.125,00 TL',last:'21 dk önce',mailStatus:'Gönderilemez',status:'Aktif'}
  ];
  function renderUnifiedCarts(){
    page('module-page');
    q('#module-title').textContent='Sepet Hatırlatma';
    q('#module-section').textContent='SİPARİŞLER';
    q('#module-description').textContent='Aktif ve terk edilen sepetleri tek ekrandan takip edin.';
    q('#module-page').innerHTML=`
      <div class="page-title"><div><small>SİPARİŞLER</small><h1>Sepet Hatırlatma</h1><p>Aktif sepetleri, terk edilen sepetleri ve hatırlatma sonuçlarını tek yerden yönetin.</p></div></div>
      <div class="pb-cart-kpis">
        <article><small>AKTİF SEPET</small><b>42</b><span>Son 30 dakika</span></article>
        <article><small>TERK EDİLEN</small><b>18</b><span>Bugün</span></article>
        <article><small>HATIRLATMA GÖNDERİLDİ</small><b>12</b><span>Bugün</span></article>
        <article><small>GERİ KAZANILDI</small><b>5</b><span>%27,8 dönüşüm</span></article>
      </div>
      <article class="card pb-cart-panel">
        <div class="pb-cart-tabs">
          <button class="active" data-cart-tab="active">Aktif Sepetler</button>
          <button data-cart-tab="abandoned">Terk Edilen Sepetler</button>
          <button data-cart-tab="history">Hatırlatma Geçmişi</button>
        </div>
        <div class="pb-cart-tools">
          <label class="order-search">⌕<input id="pb-cart-search" placeholder="Müşteri, e-posta veya telefon ara"></label>
          <select id="pb-cart-status"><option value="">Tüm durumlar</option><option>Aktif</option><option>Hatırlatıldı</option><option>Geri Kazanıldı</option></select>
          <button class="outline" id="pb-cart-refresh">↻ Yenile</button>
        </div>
        <div class="scroll"><table><thead><tr><th>MÜŞTERİ</th><th>E-POSTA</th><th>TELEFON</th><th>ÜRÜN</th><th>SEPET TUTARI</th><th>SON HAREKET</th><th>MAIL</th><th>DURUM</th><th></th></tr></thead><tbody id="pb-cart-body"></tbody></table></div>
      </article>`;
    let tab='active';
    const draw=()=>{
      const search=(q('#pb-cart-search')?.value||'').toLocaleLowerCase('tr-TR');
      const status=q('#pb-cart-status')?.value||'';
      let rows=cartRows.filter(r=>(!search||`${r.name} ${r.mail} ${r.phone}`.toLocaleLowerCase('tr-TR').includes(search))&&(!status||r.status===status));
      if(tab==='abandoned')rows=rows.filter(r=>r.status!=='Aktif');
      if(tab==='history')rows=rows.filter(r=>r.mailStatus==='Gönderildi');
      q('#pb-cart-body').innerHTML=rows.map(r=>`<tr>
        <td><strong>${esc(r.name)}</strong></td><td>${esc(r.mail)}</td><td>${esc(r.phone)}</td><td>${r.count} ürün</td>
        <td><strong>${r.total}</strong></td><td>${r.last}</td><td>${r.mailStatus}</td><td><span class="status">${r.status}</span></td>
        <td><div class="row-actions"><button title="Sepeti Gör">◉</button><button title="Hatırlatma Gönder" data-remind="${esc(r.name)}">✉</button></div></td>
      </tr>`).join('')||'<tr><td colspan="9" class="empty-row">Kayıt bulunamadı.</td></tr>';
      qa('[data-remind]').forEach(b=>b.onclick=()=>{if(typeof toast==='function')toast(`${b.dataset.remind} için hatırlatma kuyruğa alındı`)});
      ensureTableGears();
    };
    qa('[data-cart-tab]').forEach(b=>b.onclick=()=>{qa('[data-cart-tab]').forEach(x=>x.classList.toggle('active',x===b));tab=b.dataset.cartTab;draw()});
    q('#pb-cart-search').oninput=draw;q('#pb-cart-status').onchange=draw;q('#pb-cart-refresh').onclick=draw;draw();
  }

  /* ---------- 7) İPTAL / İADE: LİSTE + DETAY GİRİŞİ ---------- */
  const REFUND_V2='parcanibul-refund-requests-v2', REFUND_SHARED='parcanibul-returns';
  function normalizeRefunds(){
    const a=read(REFUND_V2,[]).map((r,i)=>({
      source:REFUND_V2,id:String(r.id||`R${i}`),type:r.type||'İade',orderId:String(r.orderId||''),ref:r.refNo||r.ref||'',
      createdAt:r.createdAt||'',status:r.status||'Onay Bekliyor',reason:r.reason||'',note:r.note||'',payment:r.payment||'-',
      customer:r.customer||{},items:(r.items||[]).map(x=>({name:x.name||'Ürün',code:x.sku||x.code||'',qty:x.quantity||1,returnQty:x.refundQuantity??x.returnQty??1,price:x.price||x.unitPrice||0})),
      messages:r.messages||[],attachments:r.attachments||[]
    }));
    const b=read(REFUND_SHARED,[]).map((r,i)=>({
      source:REFUND_SHARED,id:String(r.id||`C${i}`),type:r.type||'İade',orderId:String(r.orderId||r.ref||''),ref:r.ref||'',
      createdAt:r.createdAt||'',status:r.status||'İnceleme Bekliyor',reason:r.reason||'',note:r.note||'',payment:r.payment||'-',
      customer:r.customer||{},items:(r.items||[]).map(x=>({name:x.name||'Ürün',code:x.code||'',qty:x.orderedQty||1,returnQty:x.returnQty||1,price:x.unitPrice||0})),
      messages:r.messages||[],attachments:r.attachments||[]
    }));
    const map=new Map();[...a,...b].forEach(r=>map.set(r.source+'-'+r.id,r));return [...map.values()];
  }
  function saveRefundField(record,patch){
    const list=read(record.source,[]);
    const idx=list.findIndex(x=>String(x.id)===String(record.id));
    if(idx<0)return;
    Object.assign(list[idx],patch);
    write(record.source,list);
  }
  function refundAmount(r){return r.items.reduce((s,x)=>s+Number(x.price||0)*Number(x.returnQty||0),0)}
  let refundFilter={q:'',status:'',type:''};

  function renderRefundAdmin(){
    page('module-page');
    const all=normalizeRefunds();
    const filtered=all.filter(r=>
      (!refundFilter.q||`${r.id} ${r.orderId} ${r.customer.name||''} ${r.customer.email||''}`.toLocaleLowerCase('tr-TR').includes(refundFilter.q)) &&
      (!refundFilter.status||r.status===refundFilter.status) && (!refundFilter.type||r.type===refundFilter.type)
    );
    const pending=all.filter(r=>/Bekliyor|İnceleme/i.test(r.status)).length;
    const approved=all.filter(r=>/Onaylandı|Tamamlandı/i.test(r.status)).length;
    const rejected=all.filter(r=>/Reddedildi/i.test(r.status)).length;
    q('#module-page').innerHTML=`
      <div class="page-title"><div><small>SİPARİŞLER</small><h1>İptal & İade Yönetimi</h1><p>Müşteri taleplerini inceleyin, ürünleri kontrol edin ve süreci yönetin.</p></div></div>
      <div class="refund-admin-kpis">
        <article><span>◷</span><div><small>İNCELEME BEKLİYOR</small><b>${pending}</b></div></article>
        <article><span>↻</span><div><small>İŞLEMDE</small><b>${all.filter(r=>r.status==='İnceleniyor').length}</b></div></article>
        <article><span>✓</span><div><small>ONAYLANAN / TAMAMLANAN</small><b>${approved}</b></div></article>
        <article><span>×</span><div><small>REDDEDİLEN</small><b>${rejected}</b></div></article>
      </div>
      <article class="card refund-admin-list">
        <div class="refund-admin-tools">
          <label class="order-search">⌕<input id="refund-admin-search" placeholder="Talep no, sipariş no veya müşteri ara"></label>
          <select id="refund-admin-type"><option value="">Tüm talepler</option><option>İade</option><option>İptal</option></select>
          <select id="refund-admin-status"><option value="">Tüm durumlar</option><option>Onay Bekliyor</option><option>İnceleme Bekliyor</option><option>İnceleniyor</option><option>Onaylandı</option><option>Reddedildi</option><option>Tamamlandı</option></select>
        </div>
        <div class="scroll"><table><thead><tr><th>TALEP NO</th><th>SİPARİŞ</th><th>MÜŞTERİ</th><th>ÜRÜNLER</th><th>TÜR</th><th>NEDEN</th><th>İADE TUTARI</th><th>DURUM</th><th></th></tr></thead>
        <tbody id="refund-admin-body">${filtered.map(r=>`<tr data-refund-source="${r.source}" data-refund-id="${esc(r.id)}">
          <td><strong>#${esc(r.id)}</strong><small>${esc(r.createdAt)}</small></td>
          <td><strong>#${esc(r.orderId)}</strong><small>${esc(r.ref)}</small></td>
          <td><strong>${esc(r.customer.name||'-')}</strong><small>${esc(r.customer.email||'')}</small></td>
          <td>${r.items.slice(0,2).map(x=>`${esc(x.name)} (${x.returnQty} adet)`).join('<br>')||'-'}</td>
          <td><span class="refund-type ${r.type==='İptal'?'cancel':''}">${esc(r.type)}</span></td>
          <td>${esc(r.reason||'-')}</td><td><strong>${moneyTR(refundAmount(r))}</strong></td>
          <td><span class="status">${esc(r.status)}</span></td>
          <td><button class="modern-icon-button refund-open" title="Talep detayına gir">→</button></td>
        </tr>`).join('')||'<tr><td colspan="9" class="empty-row">Talep bulunamadı.</td></tr>'}</tbody></table></div>
      </article>`;
    q('#refund-admin-search').value=refundFilter.q;
    q('#refund-admin-status').value=refundFilter.status;
    q('#refund-admin-type').value=refundFilter.type;
    q('#refund-admin-search').oninput=e=>{refundFilter.q=e.target.value.toLocaleLowerCase('tr-TR');renderRefundAdmin()};
    q('#refund-admin-status').onchange=e=>{refundFilter.status=e.target.value;renderRefundAdmin()};
    q('#refund-admin-type').onchange=e=>{refundFilter.type=e.target.value;renderRefundAdmin()};
    qa('#refund-admin-body tr[data-refund-id]').forEach(tr=>tr.onclick=e=>{
      if(e.target.closest('button')||e.target.closest('select'))e.stopPropagation();
      openRefundAdminDetail(tr.dataset.refundSource,tr.dataset.refundId);
    });
    ensureTableGears();
  }

  function openRefundAdminDetail(source,id){
    const r=normalizeRefunds().find(x=>x.source===source&&String(x.id)===String(id));
    if(!r)return;
    const messages=r.messages||[];
    q('#module-page').innerHTML=`
      <div class="refund-admin-detail">
        <div class="refund-detail-top">
          <button class="outline" id="refund-final-back">← İptal & İade</button>
          <div><small>TALEP DETAYI</small><h1>#${esc(r.id)}</h1><p>Sipariş #${esc(r.orderId)} · ${esc(r.createdAt)}</p></div>
          <div class="refund-final-actions">
            <button class="danger-button" data-refund-final-status="Reddedildi">Reddet</button>
            <button class="outline" data-refund-final-status="İnceleniyor">İşleme Al</button>
            <button class="primary" data-refund-final-status="Onaylandı">Onayla</button>
          </div>
        </div>
        <div class="refund-detail-tabs">
          <button class="active" data-rd-tab="overview">Genel Bakış</button>
          <button data-rd-tab="products">Ürünler</button>
          <button data-rd-tab="history">Geçmiş</button>
          <button data-rd-tab="messages">Mesajlar</button>
          <button data-rd-tab="files">Ekler</button>
        </div>
        <div class="refund-detail-tabs-content">
          <section data-rd-content="overview" class="active">
            <div class="refund-detail-layout">
              <div>
                <article class="card"><h2>Talep Özeti</h2><div class="refund-overview-grid">
                  <span><small>Talep Türü</small><b>${esc(r.type)}</b></span><span><small>Durum</small><b>${esc(r.status)}</b></span>
                  <span><small>Neden</small><b>${esc(r.reason||'-')}</b></span><span><small>İade Tutarı</small><b>${moneyTR(refundAmount(r))}</b></span>
                </div><p class="refund-note">${esc(r.note||'Müşteri ek açıklama girmedi.')}</p></article>
                <article class="card"><h2>Seçilen Ürünler</h2><div class="scroll"><table><thead><tr><th>ÜRÜN</th><th>STOK KODU</th><th>SİPARİŞ</th><th>TALEP</th><th>TUTAR</th></tr></thead><tbody>
                  ${r.items.map(x=>`<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.code)}</td><td>${x.qty}</td><td>${x.returnQty}</td><td>${moneyTR(x.price*x.returnQty)}</td></tr>`).join('')}
                </tbody></table></div></article>
              </div>
              <aside>
                <article class="card"><h2>Müşteri</h2><div class="refund-customer-final"><b>${esc(r.customer.name||'-')}</b><span>${esc(r.customer.email||'')}</span><span>${esc(r.customer.phone||'')}</span><p>${esc(r.customer.address||'Adres bilgisi yok.')}</p></div></article>
                <article class="card"><h2>Sipariş</h2><button class="outline" id="refund-final-order">Sipariş #${esc(r.orderId)} →</button><p>${esc(r.payment)}</p></article>
              </aside>
            </div>
          </section>
          <section data-rd-content="products"><article class="card"><h2>Ürün Kontrolü</h2>${r.items.map(x=>`<div class="refund-product-check"><div><b>${esc(x.name)}</b><small>${esc(x.code)}</small></div><span>${x.returnQty} adet</span><select><option>Kontrol bekliyor</option><option>Uygun</option><option>Hasarlı</option><option>Eksik</option></select></div>`).join('')}</article></section>
          <section data-rd-content="history"><article class="card"><h2>İşlem Geçmişi</h2><div class="refund-history"><div><i></i><b>Talep oluşturuldu</b><span>${esc(r.createdAt)}</span></div><div><i></i><b>Mevcut durum: ${esc(r.status)}</b><span>Yönetim paneli</span></div></div></article></section>
          <section data-rd-content="messages"><article class="card"><h2>Müşteri Mesajları</h2><div id="refund-final-messages">${messages.map(m=>`<div class="refund-message"><b>${esc(m.author||'Yönetici')}</b><p>${esc(m.text||m)}</p><small>${esc(m.date||'')}</small></div>`).join('')||'<p class="empty-state">Henüz mesaj yok.</p>'}</div><textarea id="refund-final-message" rows="3" placeholder="Müşteriye not / mesaj yazın"></textarea><button class="primary" id="refund-final-send">Mesaj ekle</button></article></section>
          <section data-rd-content="files"><article class="card"><h2>Ekler</h2><p>Müşterinin veya yöneticinin eklediği dosyalar burada görünür.</p><label class="refund-file-add">＋ Dosya ekle<input type="file" id="refund-final-file" hidden></label><div id="refund-final-files">${(r.attachments||[]).map(a=>`<span>▧ ${esc(a.name||a)}</span>`).join('')||'<span class="empty-state">Henüz ek dosya yok.</span>'}</div></article></section>
        </div>
      </div>`;
    q('#refund-final-back').onclick=renderRefundAdmin;
    qa('[data-rd-tab]').forEach(b=>b.onclick=()=>{
      qa('[data-rd-tab]').forEach(x=>x.classList.toggle('active',x===b));
      qa('[data-rd-content]').forEach(x=>x.classList.toggle('active',x.dataset.rdContent===b.dataset.rdTab));
    });
    qa('[data-refund-final-status]').forEach(b=>b.onclick=()=>{
      saveRefundField(r,{status:b.dataset.refundFinalStatus});
      if(typeof toast==='function')toast('Talep durumu güncellendi');
      openRefundAdminDetail(source,id);
    });
    q('#refund-final-order').onclick=()=>{page('orders');q('#order-search').value=r.orderId;renderOrders()};
    q('#refund-final-send').onclick=()=>{
      const text=q('#refund-final-message').value.trim();if(!text)return;
      const original=read(source,[]),idx=original.findIndex(x=>String(x.id)===String(id));
      if(idx>=0){original[idx].messages=original[idx].messages||[];original[idx].messages.push({author:'Yönetici',text,date:new Date().toLocaleString('tr-TR')});write(source,original)}
      openRefundAdminDetail(source,id);
    };
    q('#refund-final-file').onchange=e=>{
      const file=e.target.files?.[0];if(!file)return;
      const original=read(source,[]),idx=original.findIndex(x=>String(x.id)===String(id));
      if(idx>=0){original[idx].attachments=original[idx].attachments||[];original[idx].attachments.push({name:file.name});write(source,original)}
      openRefundAdminDetail(source,id);
    };
    ensureTableGears();
  }

  /* ---------- 8) DASHBOARD: KOYU AKILLI RAPOR ---------- */
  function ensureDashboardSmartReport(){
    const dashboard=q('#dashboard');if(!dashboard||q('#dashboard-smart-report'))return;
    const stats=q('#dashboard .stats');
    stats?.insertAdjacentHTML('afterend',`
      <article id="dashboard-smart-report" class="dashboard-smart-report">
        <div class="smart-report-copy">
          <small>✦ YAPAY ZEKA DESTEKLİ</small><h2>Akıllı Rapor</h2>
          <p>Mağazanızla ilgili merak ettiğiniz raporu doğal bir cümleyle yazın.</p>
          <div class="smart-report-examples"><button>Bu ay en çok kazandıran 5 ürünü göster</button><button>İade oranı yükselen ürünleri bul</button><button>Son 7 gün sipariş özetini çıkar</button></div>
        </div>
        <div class="smart-report-input"><textarea id="dashboard-smart-prompt" rows="3" placeholder="Örn: Son 30 günde ciro düşüşünün olası nedenlerini özetle"></textarea><button id="dashboard-smart-run">Rapor Oluştur →</button></div>
        <div id="dashboard-smart-result"></div>
      </article>`);
    qa('.smart-report-examples button').forEach(b=>b.onclick=()=>q('#dashboard-smart-prompt').value=b.textContent);
    q('#dashboard-smart-run').onclick=()=>{
      const prompt=q('#dashboard-smart-prompt').value.trim();if(!prompt)return;
      q('#dashboard-smart-result').innerHTML=`<b>Rapor hazır</b><span>${esc(prompt)}</span><div><strong>184.620,80 TL</strong><small>Toplam satış</small></div><div><strong>326</strong><small>Sipariş</small></div><div><strong>12</strong><small>İşlem bekleyen</small></div><button id="dashboard-smart-stats">Detaylı İstatistiklere Git →</button>`;
      q('#dashboard-smart-stats').onclick=()=>{page('analytics');renderStatsSummary()};
    };
  }

  /* ---------- 9) İSTATİSTİKLER ---------- */
  function renderStatsSummary(){
    page('analytics');
    if(typeof renderAnalyticsMode==='function')renderAnalyticsMode('Raporlar');
    q('#analytics .page-title h1').textContent='Özet İstatistikler';
    q('#analytics .page-title p').textContent='Satış, sipariş, müşteri ve ürün performansını tek ekranda izleyin.';
    q('#analytics').classList.add('pb-stats-summary');
    const ai=q('#ai-report-builder');if(ai)ai.hidden=true;
    sidebarActivate(q('[data-stats-summary]'));
  }

  /* ---------- 10) OPENMODULE SON KATMANI ---------- */
  const previousOpenModule = typeof openModule==='function' ? openModule : null;
  if(previousOpenModule){
    openModule=function(name,button){
      if(name==='Sepet Hatırlatma'||name==='Aktif Sepetler'){
        sidebarActivate(q('[data-module="Sepet Hatırlatma"]'));
        renderUnifiedCarts();return;
      }
      if(name==='İptal ve İade'){
        sidebarActivate(button);renderRefundAdmin();return;
      }
      previousOpenModule(name,button);
      cleanupGroupStyles();sidebarActivate(button);
      if(['Sipariş İstatistikleri','Ziyaret İstatistikleri','Ürün İstatistikleri','Raporlar'].includes(name)){
        q('#analytics').classList.remove('pb-stats-summary');
      }
      setTimeout(ensureTableGears,0);
    };
  }

  /* ---------- 11) TOPLU TIKLAMA YÖNETİMİ ---------- */
  document.addEventListener('click',e=>{
    const profile=e.target.closest('#admin-profile-trigger');
    if(profile){
      e.preventDefault();e.stopPropagation();
      const menu=q('#admin-profile-menu'),opened=menu?.classList.contains('open');
      closeFloaters();
      if(menu&&!opened){menu.classList.add('open');profile.classList.add('active');positionPopover(menu,profile,245)}
      return;
    }

    const pf=e.target.closest('[data-profile-final]');
    if(pf){
      const action=pf.dataset.profileFinal;closeFloaters();
      if(action==='settings')page('settings');
      else if(action==='password' && typeof toast==='function')toast('Şifre değiştirme ekranı kullanıcı hesabına bağlanacak');
      else if(action==='profile' && typeof toast==='function')toast('Profil bilgileri');
      else if(action==='help' && typeof toast==='function')toast('Yardım merkezi');
      else if(action==='logout' && confirm('Yönetim panelinden çıkış yapmak istiyor musunuz?')) location.href='index.html';
      return;
    }

    const customerBtn=e.target.closest('#customers-body .more');
    if(customerBtn){e.preventDefault();e.stopPropagation();openCustomerMenu(customerBtn);return}

    const customerAction=e.target.closest('[data-customer-action]');
    if(customerAction){
      const c=customerByName(selectedCustomerName);closeFloaters();
      if(!c)return;
      if(customerAction.dataset.customerAction==='view')customerDetail(c);
      if(customerAction.dataset.customerAction==='orders'){page('orders');q('#order-search').value=c[0];renderOrders()}
      if(customerAction.dataset.customerAction==='edit'){
        const phone=prompt('Telefon',c[3]);if(phone!==null){c[3]=phone;renderCustomers();if(typeof toast==='function')toast('Müşteri güncellendi')}
      }
      if(customerAction.dataset.customerAction==='delete'&&confirm(`${c[0]} silinsin mi?`)){
        customers.splice(customers.indexOf(c),1);renderCustomers();if(typeof toast==='function')toast('Müşteri silindi')
      }
      return;
    }

    if(!e.target.closest('.notice-pop,.admin-profile-menu,#pb-column-panel,#pb-customer-menu,.list-settings-gear')){
      closeFloaters();
    }
  },true);

  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFloaters()});

  /* ---------- 12) BAŞLAT ---------- */
  function initFinal(){
    // Menüde ayrı Aktif Sepetler kalmasın.
    q('[data-module="Aktif Sepetler"]')?.remove();

    ensureTopProfile();removeLegacyBell();bindNotificationCenters();bindGroupNavigation();cleanHeader();
    ensureDashboardSmartReport();decorateCustomers();

    // Özet istatistik tıklaması.
    q('[data-stats-summary]')?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();renderStatsSummary()},true);

    ensureTableGears();
    const active=q('.page.active')?.id||'dashboard';syncSidebarForPage(active);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(initFinal,0));
  else setTimeout(initFinal,0);
  setTimeout(()=>{removeLegacyBell();bindNotificationCenters();ensureTableGears()},100);
})();


/* ==========================================================================
   PARÇANI BUL — KONTROL EDİLDİ / MENÜ & İADE KURTARMA KATMANI
   20 Ağustos 2026
   ========================================================================== */
(()=>{
'use strict';

const Q=(s,r=document)=>r.querySelector(s);
const QA=(s,r=document)=>[...r.querySelectorAll(s)];
const R=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const E=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const MT=n=>Number(n||0).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL';

function note(msg){
  if(typeof toast==='function') return toast(msg);
  const t=Q('#toast'); if(!t)return;
  t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800);
}

/* -------------------- MODÜL KABUĞU -------------------- */
const moduleShell=()=>`
  <div class="page-title">
    <div><small id="module-section">YÖNETİM</small><h1 id="module-title">Modül</h1><p id="module-description">Bu alandaki kayıtları yönetin.</p></div>
    <button class="primary" id="module-add">＋ Yeni kayıt</button>
  </div>
  <div class="toolbar module-toolbar-rescue">
    <button class="outline" id="module-filter-toggle">☷ Filtreler</button>
    <label>⌕<input id="module-search" placeholder="Kayıtlarda ara"></label>
  </div>
  <div class="filter-drawer" id="module-filter-drawer"><div class="filter-grid" id="module-filter-grid"></div><div class="filter-actions"><button class="outline" id="module-filter-clear">Vazgeç</button><button class="primary" id="module-filter-apply">Ara</button></div></div>
  <article class="card table-card module-card"><div class="scroll"><table><thead><tr><th>BAŞLIK</th><th>TÜR</th><th>SON GÜNCELLEME</th><th>DURUM</th><th></th></tr></thead><tbody id="module-body"></tbody></table></div></article>`;

function ensureModuleShell(){
  const root=Q('#module-page');if(!root)return;
  if(!Q('#module-title',root)||!Q('#module-body',root)) root.innerHTML=moduleShell();
}

/* -------------------- FLOATING PANELS -------------------- */
function closeFloating(except=null){
  QA('.notice-pop,.admin-profile-menu,#pb-rescue-columns').forEach(x=>{if(x!==except)x.classList.remove('open','show')});
  QA('.notice-circle,.admin-profile-trigger,.pb-rescue-gear').forEach(x=>x.classList.remove('active'));
}
function position(pop,anchor,width){
  if(!pop||!anchor)return;
  const r=anchor.getBoundingClientRect(),w=Math.min(width,window.innerWidth-20);
  pop.style.position='fixed';pop.style.width=w+'px';pop.style.zIndex='15000';
  pop.style.left=Math.max(10,Math.min(r.right-w,window.innerWidth-w-10))+'px';
  pop.style.right='auto';pop.style.top=(r.bottom+8)+'px';pop.style.bottom='auto';
}

/* -------------------- 3 BİLDİRİM -------------------- */
function bindTopbar(){
  Q('#admin-notification-wrap')?.remove();
  QA('#triple-admin-notices .notice-circle').forEach(btn=>{
    btn.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      const pop=btn.parentElement.querySelector('.notice-pop'),was=pop.classList.contains('open');
      closeFloating();
      if(!was){pop.classList.add('open');btn.classList.add('active');position(pop,btn,350)}
    };
  });

  QA('#triple-admin-notices [data-go-page]').forEach(b=>b.onclick=e=>{
    e.preventDefault();e.stopPropagation();closeFloating();
    const target=Q(`.side-nav [data-page="${b.dataset.goPage}"]`);
    target?.click();
  });
  QA('#triple-admin-notices [data-go-module]').forEach(b=>b.onclick=e=>{
    e.preventDefault();e.stopPropagation();closeFloating();
    Q(`.side-nav [data-module="${b.dataset.goModule}"]`)?.click();
  });
  QA('#triple-admin-notices [data-rescue-refunds]').forEach(b=>b.onclick=e=>{
    e.preventDefault();e.stopPropagation();closeFloating();
    Q('.side-nav [data-module="İptal ve İade"]')?.click();
  });

  let menu=Q('#admin-profile-menu');
  if(!menu){
    document.body.insertAdjacentHTML('beforeend',`
      <div class="admin-profile-menu" id="admin-profile-menu">
        <div class="admin-profile-menu-head"><span class="profile-avatar">RY</span><div><b>Recep Yılmaz</b><small>Yönetici</small></div></div>
        <button type="button" data-rescue-profile="profile"><span>👤</span><b>Profilim</b></button>
        <button type="button" data-rescue-profile="settings"><span>⚙</span><b>Genel Ayarlar</b></button>
        <button type="button" data-rescue-profile="password"><span>🔑</span><b>Şifre Değiştir</b></button>
        <button type="button" data-rescue-profile="help"><span>?</span><b>Yardım Merkezi</b></button>
        <div class="admin-profile-divider"></div>
        <button type="button" data-rescue-profile="logout" class="danger"><span>↪</span><b>Çıkış Yap</b></button>
      </div>`);
    menu=Q('#admin-profile-menu');
  }else if(menu.parentElement!==document.body) document.body.appendChild(menu);

  const trigger=Q('#admin-profile-trigger');
  if(trigger){
    trigger.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      const was=menu.classList.contains('open');
      closeFloating();
      if(!was){menu.classList.add('open');trigger.classList.add('active');position(menu,trigger,250)}
    };
  }
  QA('[data-rescue-profile]').forEach(b=>b.onclick=e=>{
    e.preventDefault();e.stopPropagation();
    const a=b.dataset.rescueProfile;closeFloating();
    if(a==='settings') Q('.side-nav [data-page="settings"]')?.click();
    else if(a==='profile') note('Profil bilgileri');
    else if(a==='password') note('Şifre değiştirme alanı');
    else if(a==='help') note('Yardım merkezi');
    else if(a==='logout' && confirm('Yönetim panelinden çıkış yapmak istiyor musunuz?')) location.href='index.html';
  });
}

/* -------------------- TEK AKTİF SOL MENÜ -------------------- */
function activateMenu(button){
  QA('.side-nav .submenu button,.side-nav>.nav').forEach(x=>x.classList.remove('active'));
  QA('.side-nav .nav-group').forEach(g=>g.classList.remove('open','current-group'));
  QA('.side-nav .group-toggle').forEach(x=>x.classList.remove('group-current'));
  if(!button)return;
  button.classList.add('active');
  const g=button.closest('.nav-group');
  if(g){g.classList.add('open','current-group');g.querySelector('.group-toggle')?.classList.add('group-current')}
}
function bindGroups(){
  QA('.group-toggle').forEach(toggle=>{
    toggle.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      const g=toggle.closest('.nav-group');
      const first=[...g.querySelectorAll('.submenu button')].find(x=>getComputedStyle(x).display!=='none');
      if(first) first.click();
    };
  });
  QA('.side-nav .submenu button,.side-nav>.nav[data-page]').forEach(b=>{
    b.addEventListener('click',()=>setTimeout(()=>activateMenu(b),0));
  });
}

/* -------------------- SAĞLAM TABLO AYAR DİŞLİSİ -------------------- */
let gearTable=null;
function colKey(table){
  const page=Q('.page.active')?.id||'page';
  const mod=Q('#module-title')?.textContent.trim()||'';
  const heads=[...table.querySelectorAll('thead th')].map(x=>x.textContent.trim()).join('|');
  return 'parcanibul-column-rescue-'+page+'-'+mod+'-'+heads.slice(0,60);
}
function applyCols(table,prefs){
  [...table.querySelectorAll('thead th')].forEach((th,i)=>{
    const show=prefs.visible?.[i]!==false;
    th.style.display=show?'':'none';
    table.querySelectorAll('tbody tr').forEach(tr=>{if(tr.children[i])tr.children[i].style.display=show?'':'none'});
  });
  table.querySelectorAll('th,td').forEach(c=>{c.classList.remove('pb-pinned-col');c.style.left=''});
  let left=0;
  [...table.querySelectorAll('thead th')].forEach((th,i)=>{
    if((prefs.pinned||[]).includes(i)&&prefs.visible?.[i]!==false){
      const width=th.getBoundingClientRect().width||90;
      th.classList.add('pb-pinned-col');th.style.left=left+'px';
      table.querySelectorAll('tbody tr').forEach(tr=>{const td=tr.children[i];if(td){td.classList.add('pb-pinned-col');td.style.left=left+'px'}});
      left+=width;
    }
  });
}
function ensureColPanel(){
  if(Q('#pb-rescue-columns'))return Q('#pb-rescue-columns');
  document.body.insertAdjacentHTML('beforeend',`
    <aside id="pb-rescue-columns" class="pb-column-panel">
      <div class="pb-column-head"><b>Görüntülenen sütunlar</b><button type="button" id="pb-rescue-col-close">×</button></div>
      <div id="pb-rescue-col-list"></div>
      <div class="pb-column-foot"><button type="button" id="pb-rescue-col-reset">Varsayılana dön</button></div>
    </aside>`);
  Q('#pb-rescue-col-close').onclick=()=>Q('#pb-rescue-columns').classList.remove('open');
  return Q('#pb-rescue-columns');
}
function openCols(gear,table){
  gearTable=table;
  const panel=ensureColPanel(),key=colKey(table),prefs=R(key,{visible:{},pinned:[]});
  const heads=[...table.querySelectorAll('thead th')];
  Q('#pb-rescue-col-list').innerHTML=heads.map((th,i)=>{
    const label=th.textContent.trim()||`Sütun ${i+1}`;
    const v=prefs.visible?.[i]!==false,p=(prefs.pinned||[]).includes(i);
    return `<div class="pb-column-row" data-ci="${i}">
      <button class="pb-pin ${p?'active':''}" type="button" title="Sabitle">⌖</button>
      <span>${E(label)}</span>
      <button class="pb-eye ${v?'active':''}" type="button" title="Göster / gizle">${v?'◉':'○'}</button>
    </div>`;
  }).join('');
  Q('#pb-rescue-col-list').onclick=e=>{
    const row=e.target.closest('.pb-column-row');if(!row)return;
    const i=+row.dataset.ci,pref=R(key,{visible:{},pinned:[]});pref.visible=pref.visible||{};pref.pinned=pref.pinned||[];
    if(e.target.closest('.pb-eye'))pref.visible[i]=pref.visible[i]===false;
    else if(e.target.closest('.pb-pin'))pref.pinned.includes(i)?pref.pinned=pref.pinned.filter(x=>x!==i):pref.pinned.push(i);
    else return;
    W(key,pref);applyCols(table,pref);openCols(gear,table);
  };
  Q('#pb-rescue-col-reset').onclick=()=>{localStorage.removeItem(key);applyCols(table,{visible:{},pinned:[]});openCols(gear,table)};
  applyCols(table,prefs);closeFloating(panel);panel.classList.add('open');gear.classList.add('active');position(panel,gear,285);
}
function installGearsStable(){
  const root=Q('.page.active');if(!root)return;
  QA('.list-settings-gear',root).forEach(x=>x.remove());
  QA('table',root).forEach(table=>{
    if(table.closest('.refund-detail-tabs-content')||table.closest('#order-detail-view')||table.closest('.pb-member-detail')||table.closest('.pb-category-editor')||table.closest('.pb-brand-editor')||table.closest('.product-editor'))return;
    const host=table.closest('.card,.order-panel,.module-card,.product-list-panel,.queue-panel,.shipping-table-card')||table.parentElement;
    if(!host||host.querySelector(':scope > .pb-rescue-gear'))return;
    host.classList.add('pb-settings-host');
    const g=document.createElement('button');
    g.type='button';g.className='list-settings-gear pb-rescue-gear';g.innerHTML='⚙';g.title='Liste ayarları';g.setAttribute('aria-label','Liste ayarları');
    g.onclick=e=>{e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();openCols(g,table)};
    host.prepend(g);applyCols(table,R(colKey(table),{visible:{},pinned:[]}));
  });
}

/* -------------------- İADE / İPTAL: ORTAK VERİ -------------------- */
const RK='parcanibul-returns',R2='parcanibul-refund-requests-v2';
function refunds(){
  const customer=R(RK,[]).map((r,i)=>({
    source:RK,id:String(r.id||'T'+i),type:r.type||'İade',orderId:String(r.orderId||r.ref||''),ref:r.ref||'',
    createdAt:r.createdAt||'',status:r.status||'İnceleme Bekliyor',reason:r.reason||'',note:r.note||'',
    payment:r.payment||'-',customer:r.customer||{},messages:r.messages||[],attachments:r.attachments||[],
    items:(r.items||[]).map(x=>({name:x.name||'Ürün',code:x.code||x.sku||'',qty:x.orderedQty||x.quantity||1,returnQty:x.returnQty||x.refundQuantity||1,price:x.unitPrice||x.price||0}))
  }));
  const legacy=R(R2,[]).map((r,i)=>({
    source:R2,id:String(r.id||'L'+i),type:r.type||'İade',orderId:String(r.orderId||''),ref:r.refNo||r.ref||'',
    createdAt:r.createdAt||'',status:r.status||'Onay Bekliyor',reason:r.reason||'',note:r.note||'',
    payment:r.payment||'-',customer:r.customer||{},messages:r.messages||[],attachments:r.attachments||[],
    items:(r.items||[]).map(x=>({name:x.name||'Ürün',code:x.sku||x.code||'',qty:x.quantity||1,returnQty:x.refundQuantity||x.returnQty||1,price:x.price||x.unitPrice||0}))
  }));
  const map=new Map();[...customer,...legacy].forEach(r=>map.set(r.source+'|'+r.id,r));return [...map.values()];
}
function refundTotal(r){return r.items.reduce((s,x)=>s+Number(x.price||0)*Number(x.returnQty||0),0)}
function writeRefund(r,patch){
  const list=R(r.source,[]),i=list.findIndex(x=>String(x.id)===String(r.id));if(i<0)return;
  Object.assign(list[i],patch);W(r.source,list);
}
let rf={q:'',type:'',status:''};

function renderRefundsRescue(){
  if(typeof page==='function')page('module-page');
  const root=Q('#module-page');if(!root)return;
  const all=refunds(),list=all.filter(r=>{
    const text=`${r.id} ${r.orderId} ${r.ref} ${r.customer.name||''} ${r.customer.email||''} ${r.reason}`.toLocaleLowerCase('tr-TR');
    return(!rf.q||text.includes(rf.q))&&(!rf.type||r.type===rf.type)&&(!rf.status||r.status===rf.status);
  });
  root.innerHTML=`
    <div class="page-title"><div><small>SİPARİŞLER</small><h1>İptal & İade Talepleri</h1><p>Müşteri tarafından oluşturulan iade ve iptal taleplerini ürün bazında yönetin.</p></div></div>
    <div class="refund-admin-kpis">
      <article><span>▣</span><div><small>TOPLAM TALEP</small><b>${all.length}</b></div></article>
      <article><span>◷</span><div><small>BEKLEYEN</small><b>${all.filter(x=>/Bekliyor|İnceleme/i.test(x.status)).length}</b></div></article>
      <article><span>✓</span><div><small>ONAYLANAN</small><b>${all.filter(x=>/Onaylandı|Tamamlandı/i.test(x.status)).length}</b></div></article>
      <article><span>×</span><div><small>REDDEDİLEN</small><b>${all.filter(x=>/Reddedildi/i.test(x.status)).length}</b></div></article>
    </div>
    <article class="card refund-admin-list">
      <div class="refund-admin-tools">
        <label class="order-search">⌕<input id="rescue-refund-search" placeholder="Talep no, sipariş no, müşteri veya ürün ara"></label>
        <select id="rescue-refund-type"><option value="">Tüm türler</option><option>İade</option><option>İptal</option></select>
        <select id="rescue-refund-status"><option value="">Tüm durumlar</option>${['İnceleme Bekliyor','Onay Bekliyor','İnceleniyor','Onaylandı','Reddedildi','Tamamlandı'].map(x=>`<option>${x}</option>`).join('')}</select>
      </div>
      <div class="scroll"><table><thead><tr><th>TALEP NO</th><th>SİPARİŞ</th><th>MÜŞTERİ</th><th>ÜRÜNLER</th><th>TÜR</th><th>NEDEN</th><th>TUTAR</th><th>DURUM</th><th></th></tr></thead>
      <tbody id="rescue-refund-body">${list.map(r=>`<tr data-rs="${E(r.source)}" data-ri="${E(r.id)}">
        <td><strong>#${E(r.id)}</strong><small>${E(r.createdAt)}</small></td>
        <td><strong>#${E(r.orderId||'-')}</strong><small>${E(r.ref)}</small></td>
        <td><strong>${E(r.customer.name||'-')}</strong><small>${E(r.customer.email||'')}</small></td>
        <td>${r.items.map(x=>`${E(x.name)} <small>(${x.returnQty} adet)</small>`).join('<br>')||'-'}</td>
        <td><span class="refund-type ${r.type==='İptal'?'cancel':''}">${E(r.type)}</span></td>
        <td>${E(r.reason||'-')}</td><td><strong>${MT(refundTotal(r))}</strong></td>
        <td><span class="status">${E(r.status)}</span></td>
        <td><button type="button" class="modern-icon-button rescue-refund-open" title="Talep detayına gir">→</button></td>
      </tr>`).join('')||'<tr><td colspan="9" class="empty-row">Henüz talep yok.</td></tr>'}</tbody></table></div>
    </article>`;
  Q('#rescue-refund-search').value=rf.q;Q('#rescue-refund-type').value=rf.type;Q('#rescue-refund-status').value=rf.status;
  Q('#rescue-refund-search').oninput=e=>{rf.q=e.target.value.toLocaleLowerCase('tr-TR');renderRefundsRescue()};
  Q('#rescue-refund-type').onchange=e=>{rf.type=e.target.value;renderRefundsRescue()};
  Q('#rescue-refund-status').onchange=e=>{rf.status=e.target.value;renderRefundsRescue()};
  QA('#rescue-refund-body tr[data-ri]').forEach(tr=>tr.onclick=()=>renderRefundDetailRescue(tr.dataset.rs,tr.dataset.ri));
  activateMenu(Q('.side-nav [data-module="İptal ve İade"]'));
  setTimeout(installGearsStable,0);
}
function renderRefundDetailRescue(source,id){
  const r=refunds().find(x=>x.source===source&&String(x.id)===String(id));if(!r)return note('Talep bulunamadı');
  const root=Q('#module-page');
  root.innerHTML=`
    <div class="refund-admin-detail">
      <div class="refund-detail-top">
        <button class="outline" id="rs-refund-back">← İptal & İade</button>
        <div><small>TALEP DETAYI</small><h1>#${E(r.id)}</h1><p>Sipariş #${E(r.orderId||'-')} · ${E(r.createdAt)}</p></div>
        <div class="refund-final-actions"><button class="danger-button" data-rs-status="Reddedildi">Reddet</button><button class="outline" data-rs-status="İnceleniyor">İşleme Al</button><button class="primary" data-rs-status="Onaylandı">Onayla</button></div>
      </div>
      <div class="refund-detail-tabs">
        <button class="active" data-rs-tab="overview">Genel Bakış</button><button data-rs-tab="products">Ürünler (${r.items.length})</button>
        <button data-rs-tab="history">Süreç Geçmişi</button><button data-rs-tab="messages">Mesajlar</button><button data-rs-tab="files">Ek Dosyalar</button>
      </div>
      <div class="refund-detail-tabs-content">
        <section class="active" data-rs-content="overview"><div class="refund-detail-layout"><div>
          <article class="card"><h2>Talep Bilgileri</h2><div class="refund-overview-grid">
            <span><small>Talep Türü</small><b>${E(r.type)}</b></span><span><small>Durum</small><b>${E(r.status)}</b></span>
            <span><small>Neden</small><b>${E(r.reason||'-')}</b></span><span><small>Talep Tutarı</small><b>${MT(refundTotal(r))}</b></span>
          </div><p class="refund-note">${E(r.note||'Müşteri ek açıklama girmedi.')}</p></article>
          <article class="card"><h2>Ürün Bilgileri</h2><div class="scroll"><table><thead><tr><th>ÜRÜN</th><th>STOK KODU</th><th>SİPARİŞ ADEDİ</th><th>TALEP ADEDİ</th><th>TUTAR</th></tr></thead><tbody>
            ${r.items.map(x=>`<tr><td><strong>${E(x.name)}</strong></td><td>${E(x.code)}</td><td>${x.qty}</td><td>${x.returnQty}</td><td>${MT(x.price*x.returnQty)}</td></tr>`).join('')}
          </tbody></table></div></article>
        </div><aside>
          <article class="card"><h2>Müşteri</h2><div class="refund-customer-final"><b>${E(r.customer.name||'-')}</b><span>${E(r.customer.email||'')}</span><span>${E(r.customer.phone||'')}</span><p>${E(r.customer.address||'Adres bilgisi yok.')}</p></div></article>
          <article class="card"><h2>Sipariş</h2><button class="outline" id="rs-open-order">Sipariş #${E(r.orderId||'-')} →</button><p>${E(r.payment||'-')}</p></article>
        </aside></div></section>
        <section data-rs-content="products"><article class="card"><h2>Ürün Kontrolü</h2>${r.items.map(x=>`<div class="refund-product-check"><div><b>${E(x.name)}</b><small>${E(x.code)}</small></div><span>${x.returnQty} adet</span><select><option>Kontrol bekliyor</option><option>Uygun</option><option>Hasarlı</option><option>Eksik</option></select></div>`).join('')}</article></section>
        <section data-rs-content="history"><article class="card"><h2>Süreç Geçmişi</h2><div class="refund-history"><div><i></i><b>Talep oluşturuldu</b><span>${E(r.createdAt)}</span></div><div><i></i><b>Mevcut durum: ${E(r.status)}</b><span>Yönetim paneli</span></div></div></article></section>
        <section data-rs-content="messages"><article class="card"><h2>Mesajlar</h2><div>${(r.messages||[]).map(m=>`<div class="refund-message"><b>${E(m.author||'Yönetici')}</b><p>${E(m.text||m)}</p><small>${E(m.date||'')}</small></div>`).join('')||'<p class="empty-state">Henüz mesaj yok.</p>'}</div><textarea id="rs-message" rows="3" placeholder="Müşteriye mesaj / not yazın"></textarea><button class="primary" id="rs-send-message">Mesaj ekle</button></article></section>
        <section data-rs-content="files"><article class="card"><h2>Ek Dosyalar</h2><label class="refund-file-add">＋ Dosya ekle<input type="file" id="rs-file" hidden></label><div id="rs-files">${(r.attachments||[]).map(a=>`<span>▧ ${E(a.name||a)}</span>`).join('')||'<span class="empty-state">Henüz ek dosya yok.</span>'}</div></article></section>
      </div>
    </div>`;
  Q('#rs-refund-back').onclick=renderRefundsRescue;
  QA('[data-rs-tab]').forEach(b=>b.onclick=()=>{QA('[data-rs-tab]').forEach(x=>x.classList.toggle('active',x===b));QA('[data-rs-content]').forEach(x=>x.classList.toggle('active',x.dataset.rsContent===b.dataset.rsTab))});
  QA('[data-rs-status]').forEach(b=>b.onclick=()=>{writeRefund(r,{status:b.dataset.rsStatus});note('Talep durumu güncellendi');renderRefundDetailRescue(source,id)});
  Q('#rs-open-order').onclick=()=>{Q('.side-nav [data-page="orders"]')?.click();setTimeout(()=>{const input=Q('#order-search');if(input){input.value=r.orderId;input.dispatchEvent(new Event('input',{bubbles:true}))}},0)};
  Q('#rs-send-message').onclick=()=>{
    const text=Q('#rs-message').value.trim();if(!text)return;
    const raw=R(source,[]),i=raw.findIndex(x=>String(x.id)===String(id));if(i<0)return;
    raw[i].messages=raw[i].messages||[];raw[i].messages.push({author:'Yönetici',role:'admin',text,date:new Date().toLocaleString('tr-TR')});W(source,raw);renderRefundDetailRescue(source,id);
  };
  Q('#rs-file').onchange=e=>{
    const f=e.target.files?.[0];if(!f)return;
    const raw=R(source,[]),i=raw.findIndex(x=>String(x.id)===String(id));if(i<0)return;
    raw[i].attachments=raw[i].attachments||[];raw[i].attachments.push({name:f.name});W(source,raw);renderRefundDetailRescue(source,id);
  };
  activateMenu(Q('.side-nav [data-module="İptal ve İade"]'));
}

/* -------------------- SEPET HATIRLATMA: TEK MENÜ -------------------- */
const carts=[
  ['Ahmet Yılmaz','ahmet@example.com','3 ürün','3.250,00 TL','2 dk önce','Aktif'],
  ['Mehmet Kaya','mehmet@example.com','2 ürün','1.840,00 TL','8 dk önce','Hatırlatıldı'],
  ['Ayşe Demir','ayse@example.com','1 ürün','890,00 TL','14 dk önce','Geri Kazanıldı'],
  ['Misafir Ziyaretçi','-','4 ürün','4.125,00 TL','21 dk önce','Terk Edildi']
];
function renderCartsRescue(){
  if(typeof page==='function')page('module-page');
  const root=Q('#module-page');if(!root)return;

  const CART_KEY='parcanibul-cart-reminder-v2';
  const seed=[
    {id:'CRT-1001',name:'Ahmet Yılmaz',mail:'ahmet@example.com',phone:'0532 111 22 33',count:3,total:'3.250,00 TL',last:'2 dk önce',status:'Aktif',mailStatus:'Gönderilmedi',kind:'cart'},
    {id:'CRT-1002',name:'Mehmet Kaya',mail:'mehmet@example.com',phone:'0542 222 33 44',count:2,total:'1.840,00 TL',last:'8 dk önce',status:'Terk Edildi',mailStatus:'Gönderilmedi',kind:'cart'},
    {id:'CRT-1003',name:'Ayşe Demir',mail:'ayse@example.com',phone:'0553 333 44 55',count:1,total:'890,00 TL',last:'14 dk önce',status:'Hatırlatıldı',mailStatus:'Gönderildi',kind:'cart'},
    {id:'ORD-1004',name:'Emre Kaya',mail:'emre@example.com',phone:'0535 618 24 10',count:2,total:'2.650,00 TL',last:'25 dk önce',status:'Terk Edildi',mailStatus:'Gönderilmedi',kind:'order'},
    {id:'ORD-1005',name:'Selin Aksoy',mail:'selin@example.com',phone:'0553 881 02 34',count:1,total:'1.250,00 TL',last:'1 saat önce',status:'Geri Kazanıldı',mailStatus:'Gönderildi',kind:'order'}
  ];
  let records=R(CART_KEY,null);
  if(!Array.isArray(records)||!records.length){records=seed;W(CART_KEY,records)}
  let tab=window.__pbCartReminderTab||'active';

  root.innerHTML=`
    <div class="page-title"><div><small>SİPARİŞLER</small><h1>Sepet Hatırlatma</h1><p>Aktif ve terk edilen sepetleri, hatırlatma sonuçlarıyla birlikte tek ekrandan yönetin.</p></div></div>
    <div class="pb-cart-kpis" id="rs-cart-kpis"></div>
    <article class="card pb-cart-panel">
      <div class="pb-cart-tabs">
        <button type="button" data-rs-cart="active">Aktif Sepetler</button>
        <button type="button" data-rs-cart="abandoned">Terk Edilen Sepetler</button>
        <button type="button" data-rs-cart="history">Hatırlatma Geçmişi</button>
      </div>
      <div class="pb-cart-tools">
        <label class="order-search">⌕<input id="rs-cart-search" placeholder="Müşteri, e-posta veya telefon ara"></label>
        <select id="rs-cart-filter"><option value="">Tüm durumlar</option><option>Aktif</option><option>Terk Edildi</option><option>Hatırlatıldı</option><option>Geri Kazanıldı</option></select>
        <button class="outline" id="rs-cart-refresh" type="button">↻ Yenile</button>
      </div>
      <div class="scroll"><table><thead><tr><th>MÜŞTERİ</th><th>E-POSTA</th><th>ÜRÜNLER</th><th>SEPET TUTARI</th><th>SON HAREKET</th><th>MAIL</th><th>DURUM</th><th>İŞLEM</th></tr></thead><tbody id="rs-cart-body"></tbody></table></div>
    </article>`;

  const refreshRecords=()=>{records=R(CART_KEY,seed);if(!Array.isArray(records))records=seed};

  function queueReminder(id){
    refreshRecords();
    const rec=records.find(x=>String(x.id)===String(id));if(!rec)return note('Sepet kaydı bulunamadı');
    const now=new Date();
    const job={
      id:'JOB-'+String(Date.now()).slice(-7),
      name:`Sepet hatırlatma e-postası · ${rec.name}`,
      type:'E-posta',
      created:now.toLocaleString('tr-TR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}),
      progress:0,status:'Bekliyor',attempt:0,
      source:'Sepet Hatırlatma',sourceId:rec.id,recipient:rec.mail
    };

    // Kalıcı İşlem Kuyruğu verisine yaz.
    const stored=R('parcanibul-job-queue',[]);
    if(!stored.some(x=>x.id===job.id))stored.unshift(job);
    W('parcanibul-job-queue',stored);

    // admin.js içindeki canlı queueJobs değişkenini de senkronla.
    try{
      if(typeof queueJobs!=='undefined'&&Array.isArray(queueJobs)){
        if(!queueJobs.some(x=>x.id===job.id))queueJobs.unshift(job);
        if(typeof saveQueue==='function')saveQueue();
        if(Q('#job-queue')?.classList.contains('active')&&typeof renderQueue==='function')renderQueue();
      }
    }catch(err){console.warn('Queue sync',err)}

    rec.status='Hatırlatıldı';
    rec.mailStatus='Gönderildi';
    rec.last='Şimdi';
    rec.remindedAt=now.toISOString();
    W(CART_KEY,records);
    window.__pbCartReminderTab='history';
    tab='history';
    draw();
    note('Hatırlatma İşlem Kuyruğu’na eklendi');
  }

  function showCartDetail(id){
    refreshRecords();
    const rec=records.find(x=>String(x.id)===String(id));if(!rec)return;
    Q('#pb-cart-detail-modal')?.remove();
    document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="pb-cart-detail-modal"><div class="modal-box pb-cart-detail-box">
      <div class="modal-head"><div><small>SEPET DETAYI</small><h2>${E(rec.name)}</h2></div><button type="button" id="pb-cart-detail-close">×</button></div>
      <div class="pb-cart-detail-grid"><span><small>E-posta</small><b>${E(rec.mail)}</b></span><span><small>Telefon</small><b>${E(rec.phone||'-')}</b></span><span><small>Ürün</small><b>${rec.count} ürün</b></span><span><small>Sepet Tutarı</small><b>${E(rec.total)}</b></span><span><small>Durum</small><b>${E(rec.status)}</b></span><span><small>Mail</small><b>${E(rec.mailStatus)}</b></span></div>
      <div class="modal-actions"><button class="outline" id="pb-cart-detail-cancel">Kapat</button><button class="primary" id="pb-cart-detail-remind">Hatırlatma Gönder</button></div>
    </div></div>`);
    Q('#pb-cart-detail-close').onclick=Q('#pb-cart-detail-cancel').onclick=()=>Q('#pb-cart-detail-modal').remove();
    Q('#pb-cart-detail-remind').onclick=()=>{Q('#pb-cart-detail-modal').remove();queueReminder(id)};
  }

  function draw(){
    refreshRecords();
    const search=(Q('#rs-cart-search')?.value||'').toLocaleLowerCase('tr-TR');
    const status=Q('#rs-cart-filter')?.value||'';

    let visible=records.filter(r=>
      (!search||`${r.name} ${r.mail} ${r.phone||''}`.toLocaleLowerCase('tr-TR').includes(search)) &&
      (!status||r.status===status)
    );
    if(tab==='active')visible=visible.filter(r=>r.status==='Aktif');
    if(tab==='abandoned')visible=visible.filter(r=>r.status==='Terk Edildi');
    if(tab==='history')visible=visible.filter(r=>r.status==='Hatırlatıldı'||r.status==='Geri Kazanıldı');

    QA('[data-rs-cart]').forEach(b=>b.classList.toggle('active',b.dataset.rsCart===tab));
    Q('#rs-cart-kpis').innerHTML=`
      <article><small>AKTİF SEPET</small><b>${records.filter(r=>r.status==='Aktif').length}</b><span>Şu an</span></article>
      <article><small>TERK EDİLEN</small><b>${records.filter(r=>r.status==='Terk Edildi').length}</b><span>Takip bekliyor</span></article>
      <article><small>HATIRLATMA</small><b>${records.filter(r=>r.status==='Hatırlatıldı').length}</b><span>Gönderildi</span></article>
      <article><small>GERİ KAZANILDI</small><b>${records.filter(r=>r.status==='Geri Kazanıldı').length}</b><span>Başarılı dönüş</span></article>`;

    Q('#rs-cart-body').innerHTML=visible.map(r=>`<tr data-cart-id="${E(r.id)}">
      <td><strong>${E(r.name)}</strong><small>${E(r.phone||'')}</small></td>
      <td>${E(r.mail)}</td><td>${r.count} ürün</td><td><strong>${E(r.total)}</strong></td><td>${E(r.last)}</td>
      <td>${E(r.mailStatus)}</td><td><span class="status">${E(r.status)}</span></td>
      <td><div class="row-actions"><button type="button" class="modern-icon-button" data-rs-cart-detail="${E(r.id)}" title="Sepeti Gör">◉</button>
      ${r.status==='Geri Kazanıldı'?'' : `<button type="button" class="modern-icon-button" data-rs-remind="${E(r.id)}" title="Hatırlatma Gönder">✉</button>`}</div></td>
    </tr>`).join('')||'<tr><td colspan="8" class="empty-row">Bu sekmede kayıt bulunamadı.</td></tr>';

    QA('[data-rs-remind]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();queueReminder(b.dataset.rsRemind)});
    QA('[data-rs-cart-detail]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();showCartDetail(b.dataset.rsCartDetail)});
    if(typeof installGearsStable==='function')installGearsStable();
  }

  window.pbCartReminderSetTab=function(next){
    if(!['active','abandoned','history'].includes(next))return;
    tab=next;window.__pbCartReminderTab=next;draw();
  };
  window.pbCartReminderQueue=queueReminder;
  window.pbCartReminderDetail=showCartDetail;
  window.pbCartReminderDraw=draw;

  QA('[data-rs-cart]').forEach(b=>b.onclick=e=>{e.preventDefault();window.pbCartReminderSetTab(b.dataset.rsCart)});
  Q('#rs-cart-search').oninput=draw;
  Q('#rs-cart-filter').onchange=draw;
  Q('#rs-cart-refresh').onclick=()=>{refreshRecords();draw();note('Sepet listesi yenilendi')};
  draw();
  activateMenu(Q('.side-nav [data-module="Sepet Hatırlatma"]'));
}
/* -------------------- OPENMODULE KORUMASI -------------------- */
const previousOpenModule=typeof window.openModule==='function'?window.openModule:(typeof openModule==='function'?openModule:null);
if(previousOpenModule){
  window.openModule=openModule=function(name,button){
    try{
      ensureModuleShell();
      if(name==='İptal ve İade'){renderRefundsRescue();return}
      if(name==='Sepet Hatırlatma'||name==='Aktif Sepetler'){renderCartsRescue();return}
      const result=previousOpenModule(name,button);
      setTimeout(()=>{activateMenu(button);installGearsStable();bindTopbar()},0);
      return result;
    }catch(err){
      console.error('Modül kurtarma:',name,err);
      ensureModuleShell();
      if(typeof renderModule==='function'){
        try{
          Q('#module-title').textContent=name;
          Q('#module-section').textContent=button?.closest('.nav-group')?.querySelector('.group-toggle')?.textContent.replace('⌄','').trim()||'YÖNETİM';
          if(typeof page==='function')page('module-page');
          renderModule(name);activateMenu(button);installGearsStable();
          note(`${name} ekranı kurtarma modunda açıldı`);
          return;
        }catch(e){console.error(e)}
      }
      note(`${name} ekranı açılamadı`);
    }
  };
}

/* -------------------- ÖDEME AYARLARI -------------------- */
function bindPayment(){
  QA('[data-setting-link="payment"]').forEach(b=>{
    b.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      if(typeof page==='function')page('settings');
      if(typeof renderUsefulSettings==='function')renderUsefulSettings('payment');
      activateMenu(b);setTimeout(installGearsStable,0);
    };
  });
}

/* -------------------- MÜŞTERİ ... BUTONLARI -------------------- */
let cmName='';
function ensureCustomerActions(){
  if(Q('#pb-rescue-customer-actions'))return Q('#pb-rescue-customer-actions');
  document.body.insertAdjacentHTML('beforeend',`<div class="pb-customer-menu" id="pb-rescue-customer-actions">
    <button data-rs-ca="view">◉ <span>Detayları Görüntüle</span></button><button data-rs-ca="orders">▣ <span>Siparişlerini Görüntüle</span></button>
    <button data-rs-ca="edit">✎ <span>Düzenle</span></button><button data-rs-ca="delete" class="danger">⌫ <span>Sil</span></button></div>`);
  return Q('#pb-rescue-customer-actions');
}
function bindCustomerButtons(){
  QA('#customers-body tr').forEach(tr=>{
    const b=tr.querySelector('.more');if(!b)return;
    b.onclick=e=>{
      e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
      cmName=tr.querySelector('.person strong,.person b,strong')?.textContent.trim()||'';
      const m=ensureCustomerActions();closeFloating(m);m.classList.add('open');position(m,b,215);
    };
  });
  const m=ensureCustomerActions();
  QA('[data-rs-ca]',m).forEach(b=>b.onclick=()=>{
    const c=typeof customers!=='undefined'?customers.find(x=>x[0]===cmName):null;m.classList.remove('open');if(!c)return;
    if(b.dataset.rsCa==='view'){
      Q('#pb-rescue-customer-detail')?.remove();
      document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="pb-rescue-customer-detail"><div class="modal-box pb-customer-detail-box"><div class="modal-head"><div><small>MÜŞTERİ KARTI</small><h2>${E(c[0])}</h2></div><button type="button" id="pb-rs-c-close">×</button></div><div class="pb-customer-detail-grid"><span><small>E-posta</small><b>${E(c[2])}</b></span><span><small>Telefon</small><b>${E(c[3])}</b></span><span><small>Sipariş</small><b>${E(c[4])}</b></span><span><small>Toplam Harcama</small><b>${E(c[5])}</b></span><span><small>Kayıt Tarihi</small><b>${E(c[6])}</b></span></div></div></div>`);
      Q('#pb-rs-c-close').onclick=()=>Q('#pb-rescue-customer-detail').remove();
    }
    if(b.dataset.rsCa==='orders'){Q('.side-nav [data-page="orders"]')?.click();setTimeout(()=>{const i=Q('#order-search');if(i){i.value=c[0];i.dispatchEvent(new Event('input',{bubbles:true}))}},0)}
    if(b.dataset.rsCa==='edit'){const phone=prompt('Telefon',c[3]);if(phone!==null){c[3]=phone;if(typeof renderCustomers==='function')renderCustomers();note('Müşteri güncellendi')}}
    if(b.dataset.rsCa==='delete'&&confirm(`${c[0]} silinsin mi?`)){customers.splice(customers.indexOf(c),1);if(typeof renderCustomers==='function')renderCustomers();note('Müşteri silindi')}
  });
}

/* -------------------- GÜVENLİ YENİLEME -------------------- */
function refreshUI(){
  Q('#menu')?.style.setProperty('display','none','important');
  Q('.breadcrumb')?.style.setProperty('display','none','important');
  Q('.sidebar>.profile')?.remove();
  Q('[data-module="Aktif Sepetler"]')?.remove();
  bindTopbar();bindGroups();bindPayment();installGearsStable();bindCustomerButtons();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(refreshUI,0));else setTimeout(refreshUI,0);

document.addEventListener('click',e=>{
  if(!e.target.closest('.notice-pop,.admin-profile-menu,#pb-rescue-columns,#pb-rescue-customer-actions,.notice-circle,#admin-profile-trigger,.pb-rescue-gear'))closeFloating();
  const nav=e.target.closest('.side-nav button,.quick-dock button,[data-page-link]');
  if(nav)setTimeout(()=>{installGearsStable();bindCustomerButtons();bindTopbar();bindPayment()},0);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFloating()});
window.addEventListener('resize',()=>closeFloating());
})();


/* ==========================================================================
   GENEL AYARLAR <-> ÖDEME AYARLARI GEÇİŞ DÜZELTMESİ — 20.08.2026
   ========================================================================== */
(()=>{
  'use strict';
  const q=(s,r=document)=>r.querySelector(s);
  const qa=(s,r=document)=>[...r.querySelectorAll(s)];

  function openGeneralSettings(button){
    sessionStorage.removeItem('parcanibul-open-setting');
    if(typeof page==='function') page('settings');
    if(typeof renderUsefulSettings==='function') renderUsefulSettings();

    // Sol menüde yalnızca Genel Ayarlar aktif kalsın.
    qa('.side-nav .submenu button,.side-nav>.nav').forEach(x=>x.classList.remove('active'));
    qa('.side-nav .nav-group').forEach(g=>g.classList.remove('open','current-group'));
    qa('.side-nav .group-toggle').forEach(x=>x.classList.remove('group-current'));

    const general=button || q('.side-nav [data-page="settings"]');
    if(general){
      general.classList.add('active');
      const group=general.closest('.nav-group');
      if(group){
        group.classList.add('open','current-group');
        group.querySelector('.group-toggle')?.classList.add('group-current');
      }
    }

    if(typeof installGearsStable==='function') setTimeout(installGearsStable,0);
  }

  function openPaymentSettings(button){
    sessionStorage.setItem('parcanibul-open-setting','payment');
    if(typeof page==='function') page('settings');
    if(typeof renderUsefulSettings==='function') renderUsefulSettings('payment');

    qa('.side-nav .submenu button,.side-nav>.nav').forEach(x=>x.classList.remove('active'));
    qa('.side-nav .nav-group').forEach(g=>g.classList.remove('open','current-group'));
    qa('.side-nav .group-toggle').forEach(x=>x.classList.remove('group-current'));

    const payment=button || q('.side-nav [data-setting-link="payment"]');
    if(payment){
      payment.classList.add('active');
      const group=payment.closest('.nav-group');
      if(group){
        group.classList.add('open','current-group');
        group.querySelector('.group-toggle')?.classList.add('group-current');
      }
    }
  }

  function bindSettingsNavigation(){
    const general=q('.side-nav [data-page="settings"]');
    if(general){
      general.onclick=e=>{
        e.preventDefault();
        e.stopPropagation();
        openGeneralSettings(general);
      };
    }

    qa('.side-nav [data-setting-link="payment"]').forEach(payment=>{
      payment.onclick=e=>{
        e.preventDefault();
        e.stopPropagation();
        openPaymentSettings(payment);
      };
    });

    // Ödeme detayındaki "Genel Ayarlar" geri butonu her render sonrası doğrudan listeye döner.
    const back=q('#settings-back');
    if(back && q('#settings .settings-detail-head h1')?.textContent.trim()==='Ödeme Ayarları'){
      back.onclick=e=>{
        e.preventDefault();
        openGeneralSettings(general);
      };
    }

    const cancel=q('#settings-cancel');
    if(cancel && q('#settings .settings-detail-head h1')?.textContent.trim()==='Ödeme Ayarları'){
      cancel.onclick=e=>{
        e.preventDefault();
        openGeneralSettings(general);
      };
    }
  }

  // Profil menüsündeki Genel Ayarlar da ödeme ekranında takılı kalmasın.
  document.addEventListener('click',e=>{
    const profileSettings=e.target.closest('[data-rescue-profile="settings"],[data-profile-final="settings"]');
    if(profileSettings){
      e.preventDefault();
      e.stopImmediatePropagation();
      openGeneralSettings(q('.side-nav [data-page="settings"]'));
    }
  },true);

  // Ayarlar bölümü ana başlığına basıldığında da ilk ekran olan Genel Ayarlar açılsın.
  const settingsGroup=qa('.side-nav .nav-group').find(g=>g.querySelector('.group-toggle')?.textContent.includes('Ayarlar'));
  if(settingsGroup){
    const toggle=settingsGroup.querySelector('.group-toggle');
    toggle.onclick=e=>{
      e.preventDefault();
      e.stopPropagation();
      openGeneralSettings(settingsGroup.querySelector('[data-page="settings"]'));
    };
  }

  // renderUsefulSettings her ekran çizdiğinde geri tuşlarını yeniden bağla.
  if(typeof renderUsefulSettings==='function' && !window.__pbSettingsNavWrapped){
    window.__pbSettingsNavWrapped=true;
    const base=renderUsefulSettings;
    renderUsefulSettings=function(...args){
      const result=base.apply(this,args);
      setTimeout(bindSettingsNavigation,0);
      return result;
    };
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',()=>setTimeout(bindSettingsNavigation,0));
  }else{
    setTimeout(bindSettingsNavigation,0);
  }
})();


/* ==========================================================================
   ÜYELER / ÜÇ NOKTA / LİSTE AYARI — IDEASOFT REFERANSINA GÖRE
   TOPLU ÇALIŞMA PATCH — ZIP SONRA VERİLECEK
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const CUSTOMER_META_KEY='parcanibul-customer-admin-meta-v2';

function cmeta(name){
  const all=read(CUSTOMER_META_KEY,{});
  return {points:0,mail:true,sms:true,phoneOpt:true,status:'Aktif',group:'Üyeler',gender:'Belirtmek istemiyorum',
    birth:'',country:'Türkiye',city:'',district:'',address:'',postal:'',taxNumber:'',taxOffice:'',identity:'',
    createdAt:'',updatedAt:'',lastLogin:'',ip:'',device:'Masaüstü',deviceInfo:'Safari',
    ...(all[name]||{})};
}
function saveMeta(name,patch){
  const all=read(CUSTOMER_META_KEY,{});
  all[name]={...cmeta(name),...patch};
  write(CUSTOMER_META_KEY,all);
}
function splitName(name){
  const p=String(name||'').trim().split(/\s+/);
  return {first:p.slice(0,-1).join(' ')||p[0]||'',last:p.length>1?p[p.length-1]:''};
}
function customerOrders(c){
  if(typeof orders==='undefined')return [];
  const email=String(c?.[2]||'').toLowerCase();
  const name=String(c?.[0]||'').toLowerCase();
  return orders.filter(o=>String(o.email||'').toLowerCase()===email || String(o.name||'').toLowerCase()===name);
}
function numMoney(s){return Number(String(s||'').replace(/[^\d,.-]/g,'').replace(/\./g,'').replace(',','.'))||0}

/* ----------------- IDEASOFT BENZERİ ÜYE LİSTESİ ----------------- */
let customerQuery='';
function renderCustomerListIdea(){
  const root=q('#customers');if(!root||typeof customers==='undefined')return;
  root.innerHTML=`
    <div class="pb-member-page-head">
      <div><small>ÜYE VE BAYİLER</small><h1>Üyeler</h1></div>
      <button class="primary pb-add-member" type="button">＋ Üye Ekle</button>
    </div>
    <article class="card pb-ideasoft-list-card">
      <div class="pb-list-topline">
        <button class="pb-list-tab active" type="button">Tümü</button>
        <button class="pb-global-list-gear" type="button" title="Görüntülenen sütunlar" aria-label="Görüntülenen sütunlar">⚙</button>
      </div>
      <div class="pb-list-toolbar">
        <button class="outline pb-filter-button" type="button">☷ Filtreler⌄</button>
        <label class="pb-list-search">⌕<input id="customer-search-idea" placeholder="Adı, soyadı, e-mail veya telefon ile ara"></label>
      </div>
      <div class="pb-list-pagination-top"><select><option>20</option><option>50</option><option>100</option></select><span>‹</span><b>1</b><span>2</span><span>3</span><span>4</span><span>5</span><span>›</span></div>
      <div class="scroll"><table class="pb-member-table">
        <thead><tr>
          <th><input type="checkbox" id="pb-member-all"></th><th>ADI SOYADI</th><th>E-MAİL</th><th>PUAN</th><th>TELEFON</th><th>MAİL LİSTESİ</th><th>SMS</th><th>DURUM</th><th>KAYIT TARİHİ</th><th></th>
        </tr></thead><tbody id="customers-body-idea"></tbody>
      </table></div>
      <div class="pb-list-footer"><small id="pb-member-count"></small></div>
    </article>`;

  const body=q('#customers-body-idea');
  const filtered=customers.filter(c=>`${c[0]} ${c[2]} ${c[3]}`.toLocaleLowerCase('tr-TR').includes(customerQuery));
  body.innerHTML=filtered.map((c,i)=>{
    const m=cmeta(c[0]), date=m.createdAt||c[6]||'-';
    return `<tr data-member-name="${esc(c[0])}">
      <td><input type="checkbox" class="pb-member-check"></td>
      <td><button type="button" class="pb-member-name">${esc(c[0])}</button></td>
      <td>${esc(c[2])}</td><td>${esc(m.points)}</td><td>${esc(c[3])}</td>
      <td><span class="pb-mini-state ${m.mail?'on':'off'}">${m.mail?'açık':'kapalı'}</span></td>
      <td><span class="pb-mini-state ${m.sms?'on':'off'}">${m.sms?'açık':'kapalı'}</span></td>
      <td><span class="pb-mini-state status ${String(m.status).toLowerCase()==='aktif'?'on':'off'}">${esc(String(m.status).toLowerCase())}</span></td>
      <td>${esc(date)}</td>
      <td><button type="button" class="more pb-member-more" aria-label="Üye işlemleri">⋯</button></td>
    </tr>`;
  }).join('')||'<tr><td colspan="10" class="empty-row">Üye bulunamadı.</td></tr>';

  q('#pb-member-count').textContent=`Kayıt Sayısı: ${filtered.length}`;
  q('#customer-search-idea').value=customerQuery;
  q('#customer-search-idea').oninput=e=>{customerQuery=e.target.value.toLocaleLowerCase('tr-TR');renderCustomerListIdea()};
  q('#pb-member-all').onchange=e=>qa('.pb-member-check').forEach(x=>x.checked=e.target.checked);
  qa('.pb-member-name').forEach(b=>b.onclick=()=>openMemberDetail(b.closest('tr').dataset.memberName));
  qa('#customers-body-idea tr[data-member-name]').forEach(tr=>tr.ondblclick=e=>{if(!e.target.closest('button,input'))openMemberDetail(tr.dataset.memberName)});
  qa('.pb-member-more').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();openMemberActions(b,b.closest('tr').dataset.memberName)});
  q('.pb-add-member').onclick=()=>openMemberDetail(null);
  const gear=q('.pb-global-list-gear');
  gear.onclick=e=>{e.preventDefault();e.stopPropagation();openMemberColumns(gear,q('.pb-member-table'))};
}

/* ----------------- ÜÇ NOKTA: REFERANSLA UYUMLU AKSİYON ----------------- */
function ensureMemberActionMenu(){
  let m=q('#pb-idea-member-actions');
  if(m)return m;
  document.body.insertAdjacentHTML('beforeend',`
    <div id="pb-idea-member-actions" class="pb-member-actions-pop">
      <button type="button" data-ma="detail"><span>◉</span><b>Üye detayını aç</b></button>
      <button type="button" data-ma="orders"><span>▣</span><b>Siparişlerini görüntüle</b></button>
      <button type="button" data-ma="edit"><span>✎</span><b>Düzenle</b></button>
      <div></div>
      <button type="button" data-ma="delete" class="danger"><span>⌫</span><b>Üyeyi sil</b></button>
    </div>`);
  return q('#pb-idea-member-actions');
}
let actionMember='';
function placePop(pop,anchor,width=225){
  const r=anchor.getBoundingClientRect(),w=Math.min(width,window.innerWidth-20);
  pop.style.width=w+'px';pop.style.position='fixed';pop.style.zIndex='20000';
  pop.style.left=Math.max(10,Math.min(r.right-w,window.innerWidth-w-10))+'px';
  pop.style.top=(r.bottom+6)+'px';
}
function closeMemberActions(){q('#pb-idea-member-actions')?.classList.remove('open')}
function openMemberActions(btn,name){
  actionMember=name;
  const menu=ensureMemberActionMenu();
  menu.classList.add('open');placePop(menu,btn);
  qa('[data-ma]',menu).forEach(x=>x.onclick=()=>{
    closeMemberActions();
    const c=customers.find(z=>z[0]===actionMember);if(!c)return;
    if(x.dataset.ma==='detail'||x.dataset.ma==='edit')openMemberDetail(actionMember);
    if(x.dataset.ma==='orders'){
      q('.side-nav [data-page="orders"]')?.click();
      setTimeout(()=>{const s=q('#order-search');if(s){s.value=c[0];s.dispatchEvent(new Event('input',{bubbles:true}))}},0);
    }
    if(x.dataset.ma==='delete'&&confirm(`${c[0]} üyesi silinsin mi?`)){
      customers.splice(customers.indexOf(c),1);renderCustomerListIdea();
    }
  });
}

/* ----------------- ÜYE DETAY SAYFASI: REFERANS EKRAN ----------------- */
function openMemberDetail(name){
  const root=q('#customers');if(!root)return;
  let c=name?customers.find(x=>x[0]===name):null;
  const isNew=!c;
  if(isNew)c=['Yeni Üye','YU','','',0,'₺0',''];
  const m=cmeta(c[0]),n=splitName(c[0]),ords=customerOrders(c);
  const spent=ords.reduce((s,o)=>s+numMoney(o.amount),0)||numMoney(c[5]);
  root.innerHTML=`
    <div class="pb-member-detail">
      <button type="button" class="pb-member-back">‹ Üyeler</button>
      <div class="pb-member-detail-title">
        <div><h1>${isNew?'Yeni Üye':esc(c[0])}</h1>
          <div class="pb-member-contact-actions">
            <button type="button">▣ Whatsapp</button><button type="button">⌕ Ara</button><button type="button">✉ Mail</button>
          </div>
        </div>
        <button class="pb-detail-gear" type="button" title="Üye görünüm ayarları">⚙</button>
      </div>
      <div class="pb-member-detail-grid">
        <main>
          <article class="card pb-detail-card">
            <div class="pb-form-two">
              <label>Adı *<input id="md-first" value="${esc(n.first)}"></label>
              <label>Soyadı *<input id="md-last" value="${esc(n.last)}"></label>
            </div>
            <label>E-mail *<input id="md-email" value="${esc(c[2])}"></label>
            <div class="pb-member-toggles">
              <label><input type="checkbox" id="md-phone-opt"${m.phoneOpt?' checked':''}><span></span>Telefon</label>
              <label><input type="checkbox" id="md-mail"${m.mail?' checked':''}><span></span>Mail Listesi</label>
              <label><input type="checkbox" id="md-sms"${m.sms?' checked':''}><span></span>Sms</label>
              <label><input type="checkbox" id="md-password"><span></span>Şifreyi Değiştir</label>
            </div>
            <div class="pb-form-two">
              <label>Telefon Numarası<input id="md-phone2" value=""></label>
              <label>Mobil Telefon Numarası *<input id="md-phone" value="${esc(c[3])}"></label>
              <label>Cinsiyet *<select id="md-gender"><option>${esc(m.gender)}</option><option>Kadın</option><option>Erkek</option><option>Belirtmek istemiyorum</option></select></label>
              <label>Doğum Tarihi<input id="md-birth" type="date" value="${esc(m.birth)}"></label>
              <label>Puan<input id="md-points" type="number" value="${esc(m.points)}"></label>
            </div>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ADRES BİLGİLERİ</h3><span>⌃</span></div>
            <div class="pb-form-two">
              <label>Ülke *<input id="md-country" value="${esc(m.country)}"></label>
              <label>Şehir *<input id="md-city" value="${esc(m.city)}"></label>
              <label>Diğer Şehir<input></label><label>İlçe<input id="md-district" value="${esc(m.district)}"></label>
            </div>
            <label>Adres<textarea id="md-address" rows="4">${esc(m.address)}</textarea></label>
            <label>Posta Kodu<input id="md-postal" value="${esc(m.postal)}"></label>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ADRES DEFTERİ</h3><button type="button">Yeni Ekle</button></div>
            <label>Adresler<div class="pb-address-select">Kayıtlı adres seçin <span>⋮</span></div></label>
          </article>

          <article class="card pb-detail-card">
            <h3>ÜYENİN SİPARİŞLERİ</h3>
            <div class="scroll"><table><thead><tr><th>ID</th><th>SİPARİŞ DURUMU</th><th>SİPARİŞ TARİHİ</th><th>TOPLAM</th></tr></thead><tbody>
              ${ords.length?ords.map(o=>`<tr><td>${esc(o.id)}</td><td><span class="pb-order-status">${esc(o.status)}</span></td><td>${esc(o.date)}</td><td>${esc(o.amount)}</td></tr>`).join(''):`<tr><td colspan="4">Bu üyeye ait eşleşen sipariş bulunamadı.</td></tr>`}
            </tbody></table></div>
            <button type="button" class="outline pb-all-orders">Tüm Siparişler</button>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>KİMLİK BİLGİLERİ</h3><span>⌃</span></div>
            <label>Ticari Ünvan<input id="md-company" value="${esc(c[0])}"></label>
            <div class="pb-form-three">
              <label>T.C. Kimlik Numarası<input id="md-identity" value="${esc(m.identity)}"></label>
              <label>Vergi Numarası<input id="md-tax-number" value="${esc(m.taxNumber)}"></label>
              <label>Vergi Dairesi<input id="md-tax-office" value="${esc(m.taxOffice)}"></label>
            </div>
          </article>
          <div class="pb-detail-bottom-actions">
            ${!isNew?'<button type="button" class="danger pb-delete-member">Sil</button>':''}
            <button type="button" class="primary pb-save-member">${isNew?'Üyeyi Kaydet':'Değişiklikleri Kaydet'}</button>
          </div>
        </main>

        <aside>
          <article class="card pb-side-card"><h3>DURUMU</h3><select id="md-status"><option${m.status==='Aktif'?' selected':''}>Aktif</option><option${m.status==='Pasif'?' selected':''}>Pasif</option></select></article>
          <article class="card pb-side-card"><h3>ÜYE/BAYİ GRUBU *</h3><input id="md-group" value="${esc(m.group)}"></article>
          <article class="card pb-side-card"><h3>ÜYE BİLGİLERİ</h3>
            <dl><dt>Kayıt Tarihi</dt><dd>${esc(m.createdAt||c[6]||'-')}</dd><dt>Güncellenme Tarihi</dt><dd>${esc(m.updatedAt||'-')}</dd>
            <dt>Son Giriş Tarihi</dt><dd>${esc(m.lastLogin||'-')}</dd><dt>KVKK Onayı</dt><dd>Hayır</dd><dt>Son Giriş Yapılan IP</dt><dd>${esc(m.ip||'-')}</dd>
            <dt>Cihaz Tipi</dt><dd>${esc(m.device)}</dd><dt>Cihaz Bilgisi</dt><dd>${esc(m.deviceInfo)}</dd></dl>
          </article>
          <article class="card pb-side-card"><h3>KAMPANYA BİLGİLERİ</h3>
            <dl><dt>Sipariş Sayısı</dt><dd>${ords.length||c[4]}</dd><dt>Sipariş Verdiği Ürün Sayısı</dt><dd>${Math.max(ords.length,Number(c[4]||0))}</dd>
            <dt>Sipariş Tutarı</dt><dd>${spent.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})} TL</dd>
            <dt>Kazanılan Puan</dt><dd>${esc(m.points)}</dd><dt>Harcanan Puan</dt><dd>0</dd><dt>Toplam Puan</dt><dd>${esc(m.points)}</dd></dl>
          </article>
        </aside>
      </div>
    </div>`;

  q('.pb-member-back').onclick=renderCustomerListIdea;
  q('.pb-all-orders').onclick=()=>{q('.side-nav [data-page="orders"]')?.click();setTimeout(()=>{const s=q('#order-search');if(s){s.value=c[0];s.dispatchEvent(new Event('input',{bubbles:true}))}},0)};
  q('.pb-save-member').onclick=()=>{
    const first=q('#md-first').value.trim(),last=q('#md-last').value.trim(),full=`${first} ${last}`.trim();
    const email=q('#md-email').value.trim(),phone=q('#md-phone').value.trim();
    if(!full||!email)return alert('Ad soyad ve e-posta zorunludur.');
    if(isNew){
      const ini=full.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
      c=[full,ini,email,phone,0,'₺0',new Date().toLocaleDateString('tr-TR')];customers.unshift(c);
    }else{
      const old=c[0];c[0]=full;c[1]=full.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();c[2]=email;c[3]=phone;
      if(old!==full){const all=read(CUSTOMER_META_KEY,{});all[full]=all[old]||m;delete all[old];write(CUSTOMER_META_KEY,all)}
    }
    saveMeta(full,{points:+q('#md-points').value||0,mail:q('#md-mail').checked,sms:q('#md-sms').checked,phoneOpt:q('#md-phone-opt').checked,
      status:q('#md-status').value,group:q('#md-group').value,gender:q('#md-gender').value,birth:q('#md-birth').value,
      country:q('#md-country').value,city:q('#md-city').value,district:q('#md-district').value,address:q('#md-address').value,postal:q('#md-postal').value,
      identity:q('#md-identity').value,taxNumber:q('#md-tax-number').value,taxOffice:q('#md-tax-office').value,updatedAt:new Date().toLocaleString('tr-TR')});
    renderCustomerListIdea();
  };
  q('.pb-delete-member')?.addEventListener('click',()=>{
    if(confirm(`${c[0]} üyesi silinsin mi?`)){customers.splice(customers.indexOf(c),1);renderCustomerListIdea()}
  });
}

/* ----------------- ÇALIŞAN SÜTUN AYARI ----------------- */
function memberColKey(table){
  const page=q('.page.active')?.id||'page';
  const heads=qa('thead th',table).map(x=>x.textContent.trim()).join('|');
  return 'pb-idea-columns-'+page+'-'+heads;
}
function ensureMemberColumns(){
  let panel=q('#pb-idea-column-panel');
  if(panel)return panel;
  document.body.insertAdjacentHTML('beforeend',`<aside id="pb-idea-column-panel" class="pb-idea-column-panel"><div class="pb-idea-col-head"><b>Görüntülenen sütunlar</b><button type="button">×</button></div><div class="pb-idea-col-list"></div><div class="pb-idea-col-foot"><button type="button">Varsayılana dön</button></div></aside>`);
  panel=q('#pb-idea-column-panel');q('.pb-idea-col-head button',panel).onclick=()=>panel.classList.remove('open');return panel;
}
function applyMemberCols(table,prefs){
  qa('thead th',table).forEach((th,i)=>{
    const show=prefs[i]!==false;th.style.display=show?'':'none';
    qa('tbody tr',table).forEach(tr=>{if(tr.children[i])tr.children[i].style.display=show?'':'none'});
  });
}
function openMemberColumns(gear,table){
  if(!table)return;
  // Eski dişli panellerini zorla kapat: eski capture handler kullanıcıyı yanlış pencereye götürmesin.
  q('#list-settings-modal')?.classList.remove('open','show');
  q('#pb-rescue-columns')?.classList.remove('open','show');
  const panel=ensureMemberColumns(),key=memberColKey(table),prefs=read(key,{});
  const heads=qa('thead th',table);
  q('.pb-idea-col-list',panel).innerHTML=heads.map((th,i)=>{
    const label=th.textContent.trim()||`Sütun ${i+1}`,on=prefs[i]!==false;
    return `<label class="pb-idea-col-row"><span>⌖</span><b>${esc(label)}</b><input type="checkbox" data-col="${i}"${on?' checked':''}></label>`;
  }).join('');
  qa('[data-col]',panel).forEach(x=>x.onchange=()=>{const p=read(key,{});p[+x.dataset.col]=x.checked;write(key,p);applyMemberCols(table,p)});
  q('.pb-idea-col-foot button',panel).onclick=()=>{localStorage.removeItem(key);applyMemberCols(table,{});openMemberColumns(gear,table)};
  applyMemberCols(table,prefs);panel.classList.add('open');placePop(panel,gear,285);
}

/* Global: eski capture event gear'a ulaşmayı kesiyordu. Aynı document capture aşamasında
   kendi çalışan panelimizi açıyoruz. Bu tüm aktif tablo sayfaları için uygulanır. */
document.addEventListener('click',e=>{
  const gear=e.target.closest('.list-settings-gear,.pb-rescue-gear,.pb-global-list-gear');
  if(!gear)return;
  const active=q('.page.active');
  const table=gear.closest('.card,.order-panel,.module-card,.pb-settings-host')?.querySelector('table') || active?.querySelector('table');
  if(!table)return;
  e.preventDefault();e.stopImmediatePropagation();
  openMemberColumns(gear,table);
},true);

/* Eski müşteri üç nokta capture/onclick karmaşasını ez. */
document.addEventListener('click',e=>{
  const b=e.target.closest('#customers .more,#customers .pb-member-more');
  if(!b)return;
  const tr=b.closest('tr');
  const name=tr?.dataset.memberName||q('.person strong',tr)?.textContent.trim();
  if(!name)return;
  e.preventDefault();e.stopImmediatePropagation();
  openMemberActions(b,name);
},true);

document.addEventListener('click',e=>{
  if(!e.target.closest('#pb-idea-member-actions,.pb-member-more'))closeMemberActions();
  if(!e.target.closest('#pb-idea-column-panel,.list-settings-gear,.pb-rescue-gear,.pb-global-list-gear'))q('#pb-idea-column-panel')?.classList.remove('open');
});

/* Üyeler sayfasına her girildiğinde referans görünümü yeniden çiz. */
const customerNav=q('.side-nav [data-page="customers"]');
customerNav?.addEventListener('click',()=>setTimeout(renderCustomerListIdea,0));

/* Orijinal renderCustomers çağrıları müşteri detay/listesini bozmasın. */
if(typeof renderCustomers==='function'&&!window.__pbCustomerIdeaWrapped){
  window.__pbCustomerIdeaWrapped=true;
  const oldRender=renderCustomers;
  renderCustomers=function(){
    const page=q('#customers');
    if(page?.classList.contains('active'))return renderCustomerListIdea();
    return oldRender();
  };
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>{if(q('#customers')?.classList.contains('active'))renderCustomerListIdea()});
}else if(q('#customers')?.classList.contains('active'))renderCustomerListIdea();
})();


/* ==========================================================================
   ÜRÜNLER — IDEASOFT TARZI TOPLU SEÇİM / GÜNCELLE / İŞLEMLER
   TOPLU ÇALIŞMA PATCH
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

function selectedIds(){
  try{
    if(typeof selectedProductIds!=='undefined' && selectedProductIds instanceof Set) return selectedProductIds;
  }catch{}
  window.__pbSelectedProducts=window.__pbSelectedProducts||new Set();
  return window.__pbSelectedProducts;
}
function visibleProductChecks(){
  return qa('#products-body tr.product-row input[type="checkbox"]');
}
function syncChecksFromSet(){
  const ids=selectedIds();
  visibleProductChecks().forEach(ch=>{
    const id=+ch.closest('tr').dataset.id;
    ch.checked=ids.has(id);
    ch.closest('tr').classList.toggle('selected',ch.checked);
  });
  const all=q('.products-table thead input[type="checkbox"]');
  if(all){
    const checks=visibleProductChecks(),sel=checks.filter(x=>x.checked);
    all.checked=checks.length>0&&sel.length===checks.length;
    all.indeterminate=sel.length>0&&sel.length<checks.length;
  }
}

function ensureIdeaBulkUI(){
  const panel=q('#products .product-list-panel');
  if(!panel)return;

  // Eski büyük üst şerit kullanılmıyor.
  q('#product-bulk-bar')?.classList.remove('show');

  let strip=q('#pb-idea-product-selection');
  if(!strip){
    strip=document.createElement('div');
    strip.id='pb-idea-product-selection';
    strip.className='pb-idea-product-selection';
    strip.innerHTML=`
      <div class="pb-idea-selection-left">
        <input type="checkbox" id="pb-idea-bulk-check" aria-label="Seçili ürünler">
        <b id="pb-idea-bulk-count">0 adet kayıt seçildi.</b>
        <button type="button" class="pb-idea-bulk-btn" id="pb-idea-bulk-update">Güncelle</button>
        <button type="button" class="pb-idea-bulk-btn" id="pb-idea-bulk-actions">İşlemler <span>⋮</span></button>
        <button type="button" class="pb-idea-select-all-link" id="pb-idea-select-all-records"></button>
      </div>
      <div class="pb-idea-bulk-update-pop" id="pb-idea-bulk-update-pop">
        <button type="button" data-pb-update="active">Aktif yap</button>
        <button type="button" data-pb-update="passive">Pasif yap</button>
        <button type="button" data-pb-update="stock">Stok güncelle</button>
        <button type="button" data-pb-update="price">Fiyat güncelle</button>
        <button type="button" data-pb-update="category">Kategori ata</button>
        <button type="button" data-pb-update="brand">Marka ata</button>
      </div>
      <div class="pb-idea-bulk-actions-pop" id="pb-idea-bulk-actions-pop">
        <button type="button" class="danger" data-pb-action="delete">Sil</button>
        <div class="pb-idea-showcase-parent">
          <button type="button" data-pb-action="showcase">Vitrine ekle <span>›</span></button>
          <div class="pb-idea-showcase-sub">
            <button data-showcase="Anasayfa">Anasayfa</button>
            <button data-showcase="Kategori">Kategori</button>
            <button data-showcase="Marka">Marka</button>
            <button data-showcase="Popüler">Popüler</button>
            <button data-showcase="Yeni">Yeni</button>
            <button data-showcase="Sponsor">Sponsor</button>
            <button data-showcase="Kampanyalı">Kampanyalı</button>
            <button data-showcase="İndirimli">İndirimli</button>
            <button data-showcase="Koleksiyon">Koleksiyon</button>
          </div>
        </div>
      </div>`;

    const scroll=q('.scroll',panel);
    if(scroll)panel.insertBefore(strip,scroll);
    else panel.appendChild(strip);

    q('#pb-idea-bulk-check').onchange=e=>{
      const ids=selectedIds();
      visibleProductChecks().forEach(ch=>{
        ch.checked=e.target.checked;
        const id=+ch.closest('tr').dataset.id;
        e.target.checked?ids.add(id):ids.delete(id);
      });
      updateIdeaBulkUI();
    };

    q('#pb-idea-bulk-update').onclick=e=>{
      e.stopPropagation();
      const pop=q('#pb-idea-bulk-update-pop');
      q('#pb-idea-bulk-actions-pop').classList.remove('open');
      pop.classList.toggle('open');
    };
    q('#pb-idea-bulk-actions').onclick=e=>{
      e.stopPropagation();
      const pop=q('#pb-idea-bulk-actions-pop');
      q('#pb-idea-bulk-update-pop').classList.remove('open');
      pop.classList.toggle('open');
    };

    q('#pb-idea-select-all-records').onclick=()=>{
      const ids=selectedIds();
      products.forEach(p=>ids.add(+p.id));
      syncChecksFromSet();
      updateIdeaBulkUI();
    };

    qa('[data-pb-update]',strip).forEach(b=>b.onclick=()=>{
      const ids=[...selectedIds()];
      if(!ids.length)return;
      const targets=products.filter(p=>ids.includes(+p.id));
      if(b.dataset.pbUpdate==='active')targets.forEach(p=>p.active=true);
      if(b.dataset.pbUpdate==='passive')targets.forEach(p=>p.active=false);
      if(b.dataset.pbUpdate==='stock'){
        const val=prompt('Seçili ürünler için yeni stok adedi');
        if(val===null)return;
        const n=Number(val);if(!Number.isFinite(n)||n<0)return alert('Geçerli stok adedi girin.');
        targets.forEach(p=>p.stock=n);
      }
      if(b.dataset.pbUpdate==='price'){
        const val=prompt('Seçili ürünler için yeni fiyat');
        if(val===null)return;
        const n=Number(String(val).replace(',','.'));if(!Number.isFinite(n)||n<0)return alert('Geçerli fiyat girin.');
        targets.forEach(p=>p.price=n);
      }
      if(b.dataset.pbUpdate==='category'){
        const list=(typeof categories!=='undefined'?categories.map(x=>x[1]):[]);
        const val=prompt('Kategori adı\n'+list.slice(0,20).join(', '));
        if(!val)return;targets.forEach(p=>p.category=val);
      }
      if(b.dataset.pbUpdate==='brand'){
        const list=(typeof brands!=='undefined'?brands:[]);
        const val=prompt('Marka adı\n'+list.slice(0,20).join(', '));
        if(!val)return;targets.forEach(p=>p.brand=val);
      }
      q('#pb-idea-bulk-update-pop').classList.remove('open');
      if(typeof renderProducts==='function')renderProducts();
      setTimeout(()=>{syncChecksFromSet();updateIdeaBulkUI()},0);
      if(typeof toast==='function')toast(`${targets.length} ürün güncellendi`);
    });

    q('[data-pb-action="delete"]',strip).onclick=()=>{
      const ids=[...selectedIds()];
      if(!ids.length)return;
      if(!confirm(`${ids.length} seçili ürün silinsin mi?`))return;
      for(let i=products.length-1;i>=0;i--)if(ids.includes(+products[i].id))products.splice(i,1);
      selectedIds().clear();
      q('#pb-idea-bulk-actions-pop').classList.remove('open');
      if(typeof renderProducts==='function')renderProducts();
      setTimeout(updateIdeaBulkUI,0);
      if(typeof toast==='function')toast('Seçili ürünler silindi');
    };

    qa('[data-showcase]',strip).forEach(b=>b.onclick=()=>{
      const ids=[...selectedIds()];
      if(!ids.length)return;
      const targets=products.filter(p=>ids.includes(+p.id));
      targets.forEach(p=>p.showcase=b.dataset.showcase);
      q('#pb-idea-bulk-actions-pop').classList.remove('open');
      if(typeof toast==='function')toast(`${targets.length} ürün "${b.dataset.showcase}" vitrinine eklendi`);
    });
  }
}

function updateIdeaBulkUI(){
  ensureIdeaBulkUI();
  const strip=q('#pb-idea-product-selection');if(!strip)return;
  const ids=selectedIds();
  syncChecksFromSet();
  const count=ids.size;
  strip.classList.toggle('show',count>0);
  q('#pb-idea-bulk-count').textContent=`${count} adet kayıt seçildi.`;
  const allCount=typeof products!=='undefined'?products.length:count;
  const link=q('#pb-idea-select-all-records');
  if(count>0&&count<allCount)link.innerHTML=`<strong>${allCount}</strong> adet kaydın tümü için işlem yap.`;
  else if(count===allCount&&count>0)link.textContent='Tüm kayıtlar seçildi.';
  else link.textContent='';
  const head=q('.products-table thead input[type="checkbox"]');
  const bulk=q('#pb-idea-bulk-check');
  if(head&&bulk){bulk.checked=head.checked;bulk.indeterminate=head.indeterminate}
}

/* Ürün satırındaki seçimleri kendi Set'imize ve IdeaSoft şeridine bağla. */
document.addEventListener('change',e=>{
  const ch=e.target.closest('#products-body tr.product-row input[type="checkbox"]');
  if(ch){
    const id=+ch.closest('tr').dataset.id,ids=selectedIds();
    ch.checked?ids.add(id):ids.delete(id);
    updateIdeaBulkUI();
    return;
  }
  const head=e.target.closest('.products-table thead input[type="checkbox"]');
  if(head){
    const ids=selectedIds();
    visibleProductChecks().forEach(ch=>{
      const id=+ch.closest('tr').dataset.id;
      head.checked?ids.add(id):ids.delete(id);
    });
    updateIdeaBulkUI();
  }
},true);

/* renderProducts sonrasında seçimler kaybolmasın. */
if(typeof renderProducts==='function'&&!window.__pbIdeaProductBulkWrapped){
  window.__pbIdeaProductBulkWrapped=true;
  const baseRenderProducts=renderProducts;
  renderProducts=function(...args){
    const r=baseRenderProducts.apply(this,args);
    setTimeout(()=>{ensureIdeaBulkUI();syncChecksFromSet();updateIdeaBulkUI()},0);
    return r;
  };
}

/* Ürünler sayfasına dönünce doğru toplu seçim satırını kur. */
q('.side-nav [data-page="products"]')?.addEventListener('click',()=>setTimeout(()=>{
  ensureIdeaBulkUI();syncChecksFromSet();updateIdeaBulkUI();
},0));

document.addEventListener('click',e=>{
  if(!e.target.closest('#pb-idea-bulk-update,#pb-idea-bulk-update-pop'))q('#pb-idea-bulk-update-pop')?.classList.remove('open');
  if(!e.target.closest('#pb-idea-bulk-actions,#pb-idea-bulk-actions-pop'))q('#pb-idea-bulk-actions-pop')?.classList.remove('open');
});

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ensureIdeaBulkUI();updateIdeaBulkUI()},0));
else setTimeout(()=>{ensureIdeaBulkUI();updateIdeaBulkUI()},0);
})();


/* ==========================================================================
   KATEGORİLER — IDEASOFT REFERANS LİSTE + KATEGORİ AĞACI + TAM SAYFA EDİTÖR
   TOPLU ÇALIŞMA PATCH
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const CAT_META='parcanibul-category-meta-v3';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

function metaAll(){
  const modern=read(CAT_META,{});
  const legacy=read('parcanibul-category-meta',{});
  if(!Object.keys(modern).length && Object.keys(legacy).length){
    Object.entries(legacy).forEach(([name,m],i)=>{
      modern[name]={
        id:m.id||65049+i, order:m.order??999, ratio:m.ratio??1, parent:m.parent||'',
        topContent:m.topContent||'', bottomContent:m.bottomContent||'',
        seoTitle:m.seoTitle||name, seoDescription:m.seoDescription||'',
        active:m.active!==false, quick:m.quick!==false, image:m.image||'',
        topContentEnabled:m.topContentEnabled??false, bottomContentEnabled:m.bottomContentEnabled??false
      };
    });
    write(CAT_META,modern);
  }
  return modern;
}
function ensureMeta(){
  const all=metaAll();
  let changed=false;
  categories.forEach((c,i)=>{
    if(!all[c[1]]){
      all[c[1]]={
        id: c[1]==='Dacia Yedek Parça'?206:c[1]==='Renault Yedek Parça'?205:65049+i,
        order:i,ratio:1,parent:'',topContent:'',bottomContent:'',
        seoTitle:c[1],seoDescription:'',active:true,quick:true,image:'',
        topContentEnabled:false,bottomContentEnabled:false
      };
      changed=true;
    }
  });
  if(changed)write(CAT_META,all);
  return all;
}
function meta(name){return ensureMeta()[name]||{}}
function saveMeta(name,patch){
  const all=ensureMeta();all[name]={...(all[name]||{}),...patch};write(CAT_META,all);
}
function removeMeta(name){const all=ensureMeta();delete all[name];write(CAT_META,all)}
function seoScore(name,m){
  let score=0,total=3;
  if(name?.trim())score++;
  if((m.seoTitle||'').trim())score++;
  if((m.seoDescription||'').trim())score++;
  return Math.round(score/total*100);
}
function categoryChildren(name){
  const all=ensureMeta();
  return categories.filter(c=>(all[c[1]]?.parent||'')===name);
}

/* ---------------------- LİSTE ---------------------- */
let catQuery='',catStatus='';
function renderCategoryIdeaList(){
  const root=q('#categories');if(!root)return;
  const all=ensureMeta();
  const filtered=categories.filter(c=>{
    const m=all[c[1]]||{};
    return (!catQuery||c[1].toLocaleLowerCase('tr-TR').includes(catQuery)) &&
      (!catStatus||(catStatus==='Aktif'?(m.active!==false):(m.active===false)));
  });

  root.innerHTML=`
    <div class="pb-category-head">
      <div><small>KATALOG</small><h1>Kategoriler</h1></div>
      <div class="pb-category-head-actions">
        <button class="primary" id="pb-category-add" type="button">⊕ Kategori Ekle</button>
        <button class="outline" id="pb-category-tree" type="button">⌘ Kategori Ağacı</button>
      </div>
    </div>
    <article class="card pb-category-list-card">
      <div class="pb-list-topline"><button class="pb-list-tab active" type="button">Tümü</button><button class="pb-global-list-gear" type="button" title="Görüntülenen sütunlar">⚙</button></div>
      <div class="pb-list-toolbar">
        <button class="outline pb-filter-button" id="pb-category-filter-btn" type="button">☷ Filtreler⌄</button>
        <label class="pb-list-search">⌕<input id="pb-category-search" placeholder="Kategori adına göre arama yapabilirsiniz."></label>
      </div>
      <div class="pb-category-filter-drawer" id="pb-category-filter-drawer">
        <label>Durum<select id="pb-category-status"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option></select></label>
        <button class="outline" id="pb-category-clear">Temizle</button>
      </div>
      <div class="scroll"><table class="pb-category-table">
        <thead><tr><th><input type="checkbox" id="pb-cat-all"></th><th>ID ↕</th><th>GÖRSEL</th><th>KATEGORİ ADI ↕</th><th>SIRA NO ↕</th><th>ALT KATEGORİ</th><th>ÜRÜNLER</th><th>DURUM ↕</th><th>SEO</th><th></th></tr></thead>
        <tbody id="pb-category-body">${filtered.map(c=>{
          const m=all[c[1]]||{},score=seoScore(c[1],m),children=categoryChildren(c[1]);
          return `<tr data-cat-name="${esc(c[1])}">
            <td><input type="checkbox" class="pb-cat-check"></td>
            <td>${esc(m.id??'-')}</td>
            <td><span class="pb-cat-image">${m.image?`<img src="${esc(m.image)}" alt="">`:'▧'}</span></td>
            <td><button type="button" class="pb-cat-name">${esc(c[1])}</button></td>
            <td>${esc(m.order??999)}</td>
            <td><button type="button" class="pb-cat-link" data-cat-children="${esc(c[1])}">${children.length?`${children.length} Kategori`:'Kategoriler'}</button></td>
            <td><button type="button" class="pb-cat-link" data-cat-products="${esc(c[1])}">${c[2]||0} Ürün</button></td>
            <td><span class="pb-mini-state ${m.active===false?'off':'on'}">${m.active===false?'pasif':'aktif'}</span></td>
            <td><span class="pb-cat-seo ${score===100?'good':'bad'}"><i></i>%${score}</span></td>
            <td><button type="button" class="more pb-cat-more" title="Kategori işlemleri">⋯</button></td>
          </tr>`;
        }).join('')||'<tr><td colspan="10" class="empty-row">Kategori bulunamadı.</td></tr>'}</tbody>
      </table></div>
      <div class="pb-list-footer"><small>Kayıt Sayısı : ${filtered.length}</small></div>
    </article>`;

  q('#pb-category-search').value=catQuery;
  q('#pb-category-search').oninput=e=>{catQuery=e.target.value.toLocaleLowerCase('tr-TR');renderCategoryIdeaList()};
  q('#pb-category-filter-btn').onclick=()=>q('#pb-category-filter-drawer').classList.toggle('open');
  q('#pb-category-status').value=catStatus;
  q('#pb-category-status').onchange=e=>{catStatus=e.target.value;renderCategoryIdeaList()};
  q('#pb-category-clear').onclick=()=>{catStatus='';catQuery='';renderCategoryIdeaList()};
  q('#pb-cat-all').onchange=e=>qa('.pb-cat-check').forEach(x=>x.checked=e.target.checked);
  q('#pb-category-add').onclick=()=>openCategoryFullEditor(null);
  q('#pb-category-tree').onclick=openCategoryTree;
  qa('.pb-cat-name').forEach(b=>b.onclick=()=>openCategoryFullEditor(b.closest('tr').dataset.catName));
  qa('.pb-cat-more').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();openCategoryActions(b,b.closest('tr').dataset.catName)});
  qa('[data-cat-products]').forEach(b=>b.onclick=()=>{
    const name=b.dataset.catProducts;
    q('.side-nav [data-page="products"]')?.click();
    setTimeout(()=>{const s=q('#product-category');if(s){s.value=name;s.dispatchEvent(new Event('change',{bubbles:true}))}},0);
  });
  qa('[data-cat-children]').forEach(b=>b.onclick=()=>openCategoryTree(b.dataset.catChildren));

  // Üyeler ekranında yaptığımız çalışan sütun panelini kategori tablosuna da bağla.
  const gear=q('.pb-global-list-gear'),table=q('.pb-category-table');
  if(gear&&table&&typeof window.openMemberColumns==='function')gear.onclick=e=>{e.preventDefault();window.openMemberColumns(gear,table)};
}

/* ---------------------- ÜÇ NOKTA ---------------------- */
let catActionName='';
function ensureCategoryActions(){
  let m=q('#pb-category-actions');
  if(m)return m;
  document.body.insertAdjacentHTML('beforeend',`<div id="pb-category-actions" class="pb-member-actions-pop">
    <button data-cat-action="edit"><span>✎</span><b>Düzenle</b></button>
    <button data-cat-action="children"><span>⌘</span><b>Alt kategorileri gör</b></button>
    <button data-cat-action="products"><span>▣</span><b>Ürünlerini görüntüle</b></button>
    <div></div><button data-cat-action="delete" class="danger"><span>⌫</span><b>Sil</b></button>
  </div>`);
  m=q('#pb-category-actions');
  qa('[data-cat-action]',m).forEach(b=>b.onclick=()=>{
    m.classList.remove('open');
    const name=catActionName,idx=categories.findIndex(x=>x[1]===name);if(idx<0)return;
    if(b.dataset.catAction==='edit')openCategoryFullEditor(name);
    if(b.dataset.catAction==='children')openCategoryTree(name);
    if(b.dataset.catAction==='products'){
      q('.side-nav [data-page="products"]')?.click();
      setTimeout(()=>{const s=q('#product-category');if(s){s.value=name;s.dispatchEvent(new Event('change',{bubbles:true}))}},0);
    }
    if(b.dataset.catAction==='delete'&&confirm(`${name} kategorisi silinsin mi?`)){
      categories.splice(idx,1);removeMeta(name);renderCategoryIdeaList();
    }
  });
  return m;
}
function placeCategoryPop(pop,anchor,width=220){
  const r=anchor.getBoundingClientRect(),w=Math.min(width,innerWidth-20);
  pop.style.width=w+'px';pop.style.position='fixed';pop.style.left=Math.max(10,Math.min(r.right-w,innerWidth-w-10))+'px';pop.style.top=(r.bottom+6)+'px';pop.style.zIndex='25000';
}
function openCategoryActions(btn,name){
  catActionName=name;const m=ensureCategoryActions();m.classList.add('open');placeCategoryPop(m,btn);
}

/* ---------------------- KATEGORİ AĞACI ---------------------- */
function treeNode(c,level=0,focus=''){
  const all=ensureMeta(),children=categoryChildren(c[1]),has=children.length>0;
  return `<div class="pb-tree-node" data-level="${level}" data-tree-name="${esc(c[1])}">
    <div class="pb-tree-row ${focus===c[1]?'focus':''}" style="--tree-level:${level}">
      <button type="button" class="pb-tree-toggle ${has?'':'empty'}">${has?'›':''}</button>
      <span class="pb-tree-folder">■</span>
      <button type="button" class="pb-tree-name">${esc(c[1])}</button>
    </div>
    ${has?`<div class="pb-tree-children">${children.sort((a,b)=>(all[a[1]]?.order??999)-(all[b[1]]?.order??999)).map(x=>treeNode(x,level+1,focus)).join('')}</div>`:''}
  </div>`;
}
function openCategoryTree(focus=''){
  q('#pb-category-tree-modal')?.remove();
  const all=ensureMeta(),roots=categories.filter(c=>!(all[c[1]]?.parent));
  document.body.insertAdjacentHTML('beforeend',`
    <div class="pb-category-tree-modal" id="pb-category-tree-modal">
      <div class="pb-category-tree-box">
        <div class="pb-category-tree-head"><h2>Kategori Ağacı</h2><button type="button" id="pb-tree-close">×</button></div>
        <div class="pb-tree-actions"><button class="primary" type="button" id="pb-tree-open-all">Hepsini Aç</button><button class="outline" type="button" id="pb-tree-close-all">Hepsini Kapat</button></div>
        <div class="pb-category-tree-scroll"><div class="pb-tree-root"><div class="pb-tree-row root"><button class="pb-tree-toggle">⌄</button><span class="pb-tree-folder">■</span><b>Kategoriler</b></div>
          <div class="pb-tree-children">${roots.sort((a,b)=>(all[a[1]]?.order??999)-(all[b[1]]?.order??999)).map(c=>treeNode(c,0,focus)).join('')}</div>
        </div></div>
      </div>
    </div>`);
  const modal=q('#pb-category-tree-modal');
  q('#pb-tree-close').onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};
  qa('.pb-tree-toggle',modal).forEach(b=>b.onclick=()=>{
    const node=b.closest('.pb-tree-node,.pb-tree-root');
    node?.classList.toggle('collapsed');
    b.textContent=node?.classList.contains('collapsed')?'›':'⌄';
  });
  qa('.pb-tree-name',modal).forEach(b=>b.onclick=()=>{modal.remove();openCategoryFullEditor(b.closest('.pb-tree-node').dataset.treeName)});
  q('#pb-tree-open-all').onclick=()=>qa('.pb-tree-node,.pb-tree-root',modal).forEach(n=>n.classList.remove('collapsed'));
  q('#pb-tree-close-all').onclick=()=>qa('.pb-tree-node',modal).forEach(n=>n.classList.add('collapsed'));
}

/* ---------------------- TAM SAYFA KATEGORİ EDİTÖRÜ ---------------------- */
function openCategoryFullEditor(name=null){
  const root=q('#categories');if(!root)return;
  const idx=name?categories.findIndex(c=>c[1]===name):-1;
  const item=idx>=0?categories[idx]:['◇','',0];
  const m=idx>=0?meta(item[1]):{id:'',order:999,ratio:1,parent:'',active:true,quick:true,topContentEnabled:false,bottomContentEnabled:false,topContent:'',bottomContent:'',seoTitle:'',seoDescription:'',image:''};

  root.innerHTML=`
    <div class="pb-category-editor">
      <button type="button" class="pb-category-editor-back">‹ Kategoriler</button>
      <div class="pb-category-editor-title"><h1>${idx>=0?'Kategori Düzenle':'Kategori Ekle'}</h1><button type="button" class="pb-detail-gear">⚙</button></div>
      <div class="pb-category-editor-grid">
        <main>
          <article class="card pb-cat-editor-main">
            <label>Kategori Adı *<input id="ce-name" value="${esc(item[1])}"></label>
            <div class="pb-form-two">
              <label>Sıra No *<input id="ce-order" type="number" value="${esc(m.order??999)}"></label>
              <label>Fiyat Oranı *<input id="ce-ratio" type="number" step="0.01" value="${esc(m.ratio??1)}"></label>
            </div>
            <div class="pb-cat-seo-summary"><div><b>SEO Sonuçları</b><small>(0/3) kriter başarılı</small></div><strong>3 sorun</strong><i>%0</i><span>⌄</span></div>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ÜST İÇERİK BİLGİLERİ</h3><span>⌃</span></div>
            <label>İçerik Durumu<select id="ce-top-enabled"><option value="false"${!m.topContentEnabled?' selected':''}>Kapalı</option><option value="true"${m.topContentEnabled?' selected':''}>Aktif</option></select></label>
            <label class="pb-cat-editor-content">Üst içerik<textarea id="ce-top-content" rows="5">${esc(m.topContent||'')}</textarea></label>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ALT İÇERİK BİLGİLERİ</h3><span>⌃</span></div>
            <label>İçerik Durumu<select id="ce-bottom-enabled"><option value="false"${!m.bottomContentEnabled?' selected':''}>Kapalı</option><option value="true"${m.bottomContentEnabled?' selected':''}>Aktif</option></select></label>
            <label class="pb-cat-editor-content">Alt içerik<textarea id="ce-bottom-content" rows="5">${esc(m.bottomContent||'')}</textarea></label>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><div><h3>SEO BİLGİLERİ</h3><small>Kategoriniz arama motorlarında bu bilgilerle görüntülenir.</small></div><button type="button">Düzenle</button></div>
            <label>SEO Başlığı<input id="ce-seo-title" value="${esc(m.seoTitle||item[1])}"></label>
            <label>SEO Açıklaması<textarea id="ce-seo-desc" rows="4">${esc(m.seoDescription||'')}</textarea></label>
            <div class="pb-cat-url-preview">www.parcanibul.com/kategori/${esc((item[1]||'yeni-kategori').toLocaleLowerCase('tr-TR').replace(/\s+/g,'-'))}/</div>
            <div class="pb-cat-seo-summary bottom"><div><b>SEO Sonuçları</b><small>(0/6) kriter başarılı</small></div><strong>6 sorun</strong><i>%0</i><span>⌄</span></div>
          </article>

          <div class="pb-detail-bottom-actions">
            ${idx>=0?'<button type="button" class="danger" id="ce-delete">Sil</button>':'<span></span>'}
            <button type="button" class="primary" id="ce-save">${idx>=0?'Değişiklikleri Kaydet':'Kategori Ekle'}</button>
          </div>
        </main>

        <aside>
          <article class="card pb-side-card"><h3>DURUMU</h3><label class="pb-cat-toggle"><input id="ce-active" type="checkbox"${m.active!==false?' checked':''}><span></span>Aktif</label></article>
          <article class="card pb-side-card"><h3>HIZLI ARAMA GÖRÜNÜRLÜĞÜ</h3><p>Aktif kategoriler hızlı arama sonuçlarında görüntülenecektir.</p><label class="pb-cat-toggle"><input id="ce-quick" type="checkbox"${m.quick!==false?' checked':''}><span></span>Aktif</label></article>
          <article class="card pb-side-card"><h3>ÜST KATEGORİ</h3><select id="ce-parent"><option value="">Ana kategori</option>${categories.filter(c=>c[1]!==item[1]).map(c=>`<option${m.parent===c[1]?' selected':''}>${esc(c[1])}</option>`).join('')}</select></article>
          <article class="card pb-side-card"><h3>RESİM</h3><label class="pb-cat-image-upload">▧<b>Dosya Seç</b><small>ya da sürükle bırak</small><input id="ce-image" type="file" accept="image/*" hidden></label><div id="ce-image-name">${m.image?'Mevcut görsel kayıtlı':''}</div></article>
        </aside>
      </div>
    </div>`;

  q('.pb-category-editor-back').onclick=renderCategoryIdeaList;
  q('#ce-top-enabled').onchange=e=>q('.pb-cat-editor-content').classList.toggle('open',e.target.value==='true');
  q('#ce-bottom-enabled').onchange=e=>qa('.pb-cat-editor-content')[1]?.classList.toggle('open',e.target.value==='true');
  q('#ce-top-enabled').dispatchEvent(new Event('change'));
  q('#ce-bottom-enabled').dispatchEvent(new Event('change'));

  let imageData=m.image||'';
  q('#ce-image').onchange=e=>{
    const f=e.target.files?.[0];if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{imageData=reader.result;q('#ce-image-name').textContent=f.name};
    reader.readAsDataURL(f);
  };

  q('#ce-save').onclick=()=>{
    const newName=q('#ce-name').value.trim();if(!newName)return alert('Kategori adı zorunludur.');
    const old=item[1],exists=categories.some((c,i)=>c[1]===newName&&i!==idx);
    if(exists)return alert('Bu kategori adı zaten var.');
    const payload={
      id:m.id||Date.now().toString().slice(-6),order:+q('#ce-order').value||999,ratio:+q('#ce-ratio').value||1,
      parent:q('#ce-parent').value,active:q('#ce-active').checked,quick:q('#ce-quick').checked,
      topContentEnabled:q('#ce-top-enabled').value==='true',bottomContentEnabled:q('#ce-bottom-enabled').value==='true',
      topContent:q('#ce-top-content').value,bottomContent:q('#ce-bottom-content').value,
      seoTitle:q('#ce-seo-title').value,seoDescription:q('#ce-seo-desc').value,image:imageData
    };
    const all=ensureMeta();
    if(idx<0){categories.push(['◇',newName,0])}
    else categories[idx][1]=newName;
    if(old&&old!==newName){delete all[old];Object.keys(all).forEach(k=>{if(all[k]?.parent===old)all[k].parent=newName})}
    all[newName]={...(all[newName]||{}),...payload};write(CAT_META,all);
    renderCategoryIdeaList();
    if(typeof toast==='function')toast(idx<0?'Kategori eklendi':'Kategori güncellendi');
  };
  q('#ce-delete')?.addEventListener('click',()=>{
    if(!confirm(`${item[1]} kategorisi silinsin mi?`))return;
    categories.splice(idx,1);removeMeta(item[1]);renderCategoryIdeaList();
  });
}

/* ---------------------- ESKİ KATEGORİ EKRANINI EZ ---------------------- */
if(typeof renderCategories==='function'&&!window.__pbIdeaCategoryWrapped){
  window.__pbIdeaCategoryWrapped=true;
  renderCategories=function(){renderCategoryIdeaList()};
}
q('.side-nav [data-page="categories"]')?.addEventListener('click',()=>setTimeout(renderCategoryIdeaList,0));

document.addEventListener('click',e=>{
  if(!e.target.closest('#pb-category-actions,.pb-cat-more'))q('#pb-category-actions')?.classList.remove('open');
});

window.pbRenderCategoryIdeaList=renderCategoryIdeaList;
window.pbOpenCategoryTree=openCategoryTree;
window.pbOpenCategoryEditor=openCategoryFullEditor;

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>{if(q('#categories')?.classList.contains('active'))renderCategoryIdeaList()});
}else if(q('#categories')?.classList.contains('active'))renderCategoryIdeaList();
})();


/* ==========================================================================
   KATALOG TEMİZLİĞİ — ÜRÜN ÖZELLEŞTİRME / KOLEKSİYON / FİLTRELER KALDIRILDI
   ========================================================================== */
(()=>{
'use strict';
const removedCatalogModules=new Set(['Ürün Özelleştirme','Koleksiyon','Filtreler']);

function removeCatalogEntries(){
  document.querySelectorAll('.side-nav [data-module]').forEach(btn=>{
    if(removedCatalogModules.has(btn.dataset.module)) btn.remove();
  });

  // Aynı isimlerle sonradan oluşturulmuş başka menü/quick-dock bağlantıları da temizlenir.
  document.querySelectorAll('[data-module]').forEach(btn=>{
    if(removedCatalogModules.has(btn.dataset.module) && !btn.closest('#module-page')) btn.remove();
  });
}

// Bu modüller eski hash/localStorage veya başka kod üzerinden çağrılırsa açılmasın.
if(typeof openModule==='function' && !window.__pbRemovedCatalogWrapped){
  window.__pbRemovedCatalogWrapped=true;
  const baseOpenModule=openModule;
  openModule=function(name,button){
    if(removedCatalogModules.has(name)){
      const productsBtn=document.querySelector('.side-nav [data-page="products"]');
      if(productsBtn) productsBtn.click();
      return;
    }
    return baseOpenModule(name,button);
  };
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',removeCatalogEntries);
}else{
  removeCatalogEntries();
}
})();


/* ==========================================================================
   MARKALAR — IDEASOFT REFERANS LİSTE + TAM SAYFA MARKA EDİTÖRÜ
   TOPLU ÇALIŞMA PATCH
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

function ensureBrandMetaFinal(){
  let changed=false;
  brands.forEach((name,i)=>{
    brandMeta[name]=brandMeta[name]||{};
    const m=brandMeta[name];
    if(m.id==null){m.id=58949-i;changed=true}
    if(m.order==null){m.order=0;changed=true}
    if(m.active==null){m.active=true;changed=true}
    if(m.quick==null){m.quick=true;changed=true}
    if(m.logo==null){m.logo='';changed=true}
    if(m.image==null){m.image=m.logo||'';changed=true}
    if(m.topContentEnabled==null){m.topContentEnabled=false;changed=true}
    if(m.bottomContentEnabled==null){m.bottomContentEnabled=false;changed=true}
    if(m.topContent==null){m.topContent='';changed=true}
    if(m.bottomContent==null){m.bottomContent='';changed=true}
    if(m.seoTitle==null){m.seoTitle=m.seo||name;changed=true}
    if(m.seoDescription==null){m.seoDescription='';changed=true}
    if(m.updatedAt==null){m.updatedAt='01.07.25 14:18';changed=true}
  });
  if(changed)saveBrandMeta();
}
function brandSeoScore(name,m){
  let score=0,total=3;
  if(name?.trim())score++;
  if((m.seoTitle||'').trim())score++;
  if((m.seoDescription||'').trim())score++;
  return Math.round(score/total*100);
}
let pbBrandQuery='',pbBrandStatus='',pbBrandPageSize=100;

function renderBrandIdeaList(){
  const root=q('#brands');if(!root)return;
  ensureBrandMetaFinal();
  const filtered=brands.filter(name=>{
    const m=brandMeta[name]||{};
    return (!pbBrandQuery||name.toLocaleLowerCase('tr-TR').includes(pbBrandQuery)) &&
      (!pbBrandStatus||(pbBrandStatus==='Aktif'?(m.active!==false):(m.active===false)));
  });

  root.innerHTML=`
    <div class="pb-brand-head">
      <div><small>KATALOG</small><h1>Markalar</h1></div>
      <button class="primary" id="pb-brand-add" type="button">⊕ Marka Ekle</button>
    </div>
    <article class="card pb-brand-list-card">
      <div class="pb-list-topline">
        <button class="pb-list-tab active" type="button">Tümü</button>
        <button class="pb-global-list-gear" type="button" title="Görüntülenen sütunlar" aria-label="Görüntülenen sütunlar">⚙</button>
      </div>
      <div class="pb-list-toolbar">
        <button class="outline pb-filter-button" id="pb-brand-filter-btn" type="button">☷ Filtreler⌄</button>
        <label class="pb-list-search">⌕<input id="pb-brand-search" placeholder="Marka adına göre arama yapabilirsiniz."></label>
      </div>
      <div class="pb-brand-filter-drawer" id="pb-brand-filter-drawer">
        <label>Durum<select id="pb-brand-status"><option value="">Tümü</option><option>Aktif</option><option>Pasif</option></select></label>
        <button class="outline" id="pb-brand-clear" type="button">Temizle</button>
      </div>
      <div class="pb-list-pagination-top">
        <select id="pb-brand-page-size"><option>20</option><option>50</option><option selected>100</option></select>
        <span>‹</span><b>1</b><span>2</span><span>3</span><span>4</span><span>5</span><span>›</span>
      </div>
      <div class="scroll"><table class="pb-brand-table">
        <thead><tr>
          <th><input type="checkbox" id="pb-brand-all"></th><th>ID ↕</th><th>GÖRSEL</th><th>MARKA ADI ↕</th><th>SIRA NO ↕</th><th>DURUM ↕</th><th>SEO</th><th>GÜNCELLENME ↕</th><th></th>
        </tr></thead>
        <tbody id="pb-brand-body">${filtered.slice(0,pbBrandPageSize).map(name=>{
          const m=brandMeta[name]||{}, score=brandSeoScore(name,m);
          return `<tr data-brand-name="${esc(name)}">
            <td><input type="checkbox" class="pb-brand-check"></td>
            <td>${esc(m.id)}</td>
            <td><span class="pb-brand-logo">${m.image?`<img src="${esc(m.image)}" alt="">`:'▧'}</span></td>
            <td><button type="button" class="pb-brand-name">${esc(name)}</button></td>
            <td>${esc(m.order??0)}</td>
            <td><span class="pb-mini-state ${m.active===false?'off':'on'}">${m.active===false?'pasif':'aktif'}</span></td>
            <td><span class="pb-cat-seo ${score===100?'good':'bad'}"><i></i>%${score}</span></td>
            <td>${esc(m.updatedAt||'-')}</td>
            <td><button type="button" class="more pb-brand-more" title="Marka işlemleri">⋯</button></td>
          </tr>`;
        }).join('')||'<tr><td colspan="9" class="empty-row">Marka bulunamadı.</td></tr>'}</tbody>
      </table></div>
      <div class="pb-list-footer"><small>Kayıt Sayısı : ${filtered.length}</small></div>
    </article>`;

  q('#pb-brand-search').value=pbBrandQuery;
  q('#pb-brand-status').value=pbBrandStatus;
  q('#pb-brand-page-size').value=String(pbBrandPageSize);

  q('#pb-brand-search').oninput=e=>{pbBrandQuery=e.target.value.toLocaleLowerCase('tr-TR');renderBrandIdeaList()};
  q('#pb-brand-filter-btn').onclick=()=>q('#pb-brand-filter-drawer').classList.toggle('open');
  q('#pb-brand-status').onchange=e=>{pbBrandStatus=e.target.value;renderBrandIdeaList()};
  q('#pb-brand-clear').onclick=()=>{pbBrandQuery='';pbBrandStatus='';renderBrandIdeaList()};
  q('#pb-brand-page-size').onchange=e=>{pbBrandPageSize=+e.target.value||100;renderBrandIdeaList()};
  q('#pb-brand-all').onchange=e=>qa('.pb-brand-check').forEach(x=>x.checked=e.target.checked);
  q('#pb-brand-add').onclick=()=>openBrandIdeaEditor(null);
  qa('.pb-brand-name').forEach(b=>b.onclick=()=>openBrandIdeaEditor(b.closest('tr').dataset.brandName));
  qa('.pb-brand-more').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();openBrandIdeaActions(b,b.closest('tr').dataset.brandName)});
}

/* ---------------------- MARKA ÜÇ NOKTA ---------------------- */
let pbBrandActionName='';
function ensureBrandIdeaActions(){
  let menu=q('#pb-brand-actions');
  if(menu)return menu;
  document.body.insertAdjacentHTML('beforeend',`<div id="pb-brand-actions" class="pb-member-actions-pop">
    <button data-brand-action="edit"><span>✎</span><b>Düzenle</b></button>
    <button data-brand-action="products"><span>▣</span><b>Ürünlerini görüntüle</b></button>
    <div></div>
    <button data-brand-action="delete" class="danger"><span>⌫</span><b>Sil</b></button>
  </div>`);
  menu=q('#pb-brand-actions');
  qa('[data-brand-action]',menu).forEach(b=>b.onclick=()=>{
    menu.classList.remove('open');
    const name=pbBrandActionName,index=brands.indexOf(name);if(index<0)return;
    if(b.dataset.brandAction==='edit')openBrandIdeaEditor(name);
    if(b.dataset.brandAction==='products'){
      q('.side-nav [data-page="products"]')?.click();
      setTimeout(()=>{const s=q('#product-brand-filter');if(s){s.value=name;s.dispatchEvent(new Event('change',{bubbles:true}))}},0);
    }
    if(b.dataset.brandAction==='delete'&&confirm(`${name} markası silinsin mi?`)){
      brands.splice(index,1);delete brandMeta[name];saveBrandMeta();renderBrandIdeaList();
    }
  });
  return menu;
}
function placeBrandPop(pop,anchor,width=210){
  const r=anchor.getBoundingClientRect(),w=Math.min(width,innerWidth-20);
  pop.style.width=w+'px';pop.style.position='fixed';pop.style.left=Math.max(10,Math.min(r.right-w,innerWidth-w-10))+'px';pop.style.top=(r.bottom+6)+'px';pop.style.zIndex='25000';
}
function openBrandIdeaActions(btn,name){
  pbBrandActionName=name;const menu=ensureBrandIdeaActions();menu.classList.add('open');placeBrandPop(menu,btn);
}

/* ---------------------- TAM SAYFA MARKA EDİTÖRÜ ---------------------- */
function openBrandIdeaEditor(name=null){
  const root=q('#brands');if(!root)return;
  ensureBrandMetaFinal();
  const existing=name&&brands.includes(name),m=existing?brandMeta[name]:{
    id:'',order:999,active:true,quick:true,image:'',topContentEnabled:false,bottomContentEnabled:false,
    topContent:'',bottomContent:'',seoTitle:'',seoDescription:'',updatedAt:''
  };

  root.innerHTML=`
    <div class="pb-brand-editor">
      <button type="button" class="pb-brand-editor-back">‹ Markalar</button>
      <div class="pb-brand-editor-title"><h1>${existing?'Marka Düzenle':'Marka Ekle'}</h1><button class="pb-detail-gear" type="button">⚙</button></div>
      <div class="pb-brand-editor-grid">
        <main>
          <article class="card pb-brand-editor-main">
            <label>Marka Adı *<input id="be-name" value="${esc(name||'')}"></label>
            <label class="pb-brand-order">Sıra No *<input id="be-order" type="number" value="${esc(m.order??999)}"></label>
            <div class="pb-cat-seo-summary"><div><b>SEO Sonuçları</b><small>(0/3) kriter başarılı</small></div><strong>3 sorun</strong><i>%0</i><span>⌄</span></div>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ÜST İÇERİK BİLGİLERİ</h3><span>⌃</span></div>
            <label>İçerik Durumu<select id="be-top-enabled"><option value="false"${!m.topContentEnabled?' selected':''}>Kapalı</option><option value="true"${m.topContentEnabled?' selected':''}>Aktif</option></select></label>
            <label class="pb-brand-content be-top">Üst içerik<textarea id="be-top-content" rows="5">${esc(m.topContent||'')}</textarea></label>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><h3>ALT İÇERİK BİLGİLERİ</h3><span>⌃</span></div>
            <label>İçerik Durumu<select id="be-bottom-enabled"><option value="false"${!m.bottomContentEnabled?' selected':''}>Kapalı</option><option value="true"${m.bottomContentEnabled?' selected':''}>Aktif</option></select></label>
            <label class="pb-brand-content be-bottom">Alt içerik<textarea id="be-bottom-content" rows="5">${esc(m.bottomContent||'')}</textarea></label>
          </article>

          <article class="card pb-detail-card">
            <div class="pb-detail-card-head"><div><h3>SEO BİLGİLERİ</h3><small>Markanız arama motorlarında bu bilgilerle görüntülenecektir.</small></div><button type="button">Düzenle</button></div>
            <label>SEO Başlığı<input id="be-seo-title" value="${esc(m.seoTitle||name||'')}"></label>
            <label>SEO Açıklaması<textarea id="be-seo-desc" rows="4">${esc(m.seoDescription||'')}</textarea></label>
            <div class="pb-cat-url-preview">www.parcanibul.com/marka/${esc((name||'yeni-marka').toLocaleLowerCase('tr-TR').replace(/\s+/g,'-'))}/</div>
            <div class="pb-cat-seo-summary bottom"><div><b>SEO Sonuçları</b><small>(0/6) kriter başarılı</small></div><strong>6 sorun</strong><i>%0</i><span>⌄</span></div>
          </article>

          <div class="pb-detail-bottom-actions">
            ${existing?'<button type="button" class="danger" id="be-delete">Sil</button>':'<span></span>'}
            <button type="button" class="primary" id="be-save">${existing?'Değişiklikleri Kaydet':'Marka Ekle'}</button>
          </div>
        </main>

        <aside>
          <article class="card pb-side-card"><h3>DURUMU</h3><label class="pb-cat-toggle"><input id="be-active" type="checkbox"${m.active!==false?' checked':''}><span></span>Aktif</label></article>
          <article class="card pb-side-card"><h3>HIZLI ARAMA GÖRÜNÜRLÜĞÜ</h3><p>Hızlı arama görünürlüğü aktif olan markalar hızlı arama sonuçlarında görüntülenecektir.</p><label class="pb-cat-toggle"><input id="be-quick" type="checkbox"${m.quick!==false?' checked':''}><span></span>Aktif</label></article>
          <article class="card pb-side-card"><h3>RESİM</h3><label class="pb-cat-image-upload">▧<b>Dosya Seç</b><small>ya da sürükle bırak</small><input id="be-image" type="file" accept="image/*" hidden></label><div id="be-image-name">${m.image?'Mevcut görsel kayıtlı':''}</div></article>
        </aside>
      </div>
    </div>`;

  q('.pb-brand-editor-back').onclick=renderBrandIdeaList;
  q('#be-top-enabled').onchange=e=>q('.be-top').classList.toggle('open',e.target.value==='true');
  q('#be-bottom-enabled').onchange=e=>q('.be-bottom').classList.toggle('open',e.target.value==='true');
  q('#be-top-enabled').dispatchEvent(new Event('change'));
  q('#be-bottom-enabled').dispatchEvent(new Event('change'));

  let imageData=m.image||'';
  q('#be-image').onchange=e=>{
    const f=e.target.files?.[0];if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{imageData=reader.result;q('#be-image-name').textContent=f.name};
    reader.readAsDataURL(f);
  };

  q('#be-save').onclick=()=>{
    const newName=q('#be-name').value.trim();if(!newName)return alert('Marka adı zorunludur.');
    if(brands.some(x=>x===newName&&x!==name))return alert('Bu marka adı zaten var.');

    const payload={
      id:m.id||Date.now().toString().slice(-6),
      order:+q('#be-order').value||999,
      active:q('#be-active').checked,
      quick:q('#be-quick').checked,
      image:imageData,logo:imageData,
      topContentEnabled:q('#be-top-enabled').value==='true',
      bottomContentEnabled:q('#be-bottom-enabled').value==='true',
      topContent:q('#be-top-content').value,
      bottomContent:q('#be-bottom-content').value,
      seoTitle:q('#be-seo-title').value,
      seo:q('#be-seo-title').value,
      seoDescription:q('#be-seo-desc').value,
      updatedAt:new Date().toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'})
    };

    if(existing){
      const idx=brands.indexOf(name);brands[idx]=newName;
      products.filter(p=>p.brand===name).forEach(p=>p.brand=newName);
      if(name!==newName)delete brandMeta[name];
    }else brands.unshift(newName);

    brandMeta[newName]={...(brandMeta[newName]||{}),...payload};
    saveBrandMeta();
    const productBrand=q('#product-brand');if(productBrand)productBrand.innerHTML=brands.map(x=>`<option>${esc(x)}</option>`).join('');
    const productFilter=q('#product-brand-filter');if(productFilter)productFilter.innerHTML='<option value="">Tüm markalar</option>'+brands.map(x=>`<option>${esc(x)}</option>`).join('');
    renderBrandIdeaList();
    if(typeof toast==='function')toast(existing?'Marka güncellendi':'Marka eklendi');
  };

  q('#be-delete')?.addEventListener('click',()=>{
    if(!confirm(`${name} markası silinsin mi?`))return;
    const idx=brands.indexOf(name);if(idx>-1)brands.splice(idx,1);
    delete brandMeta[name];saveBrandMeta();renderBrandIdeaList();
  });
}

/* Eski kart/grid marka görünümünü tamamen yeni tablo görünümüyle değiştir. */
if(typeof renderBrands==='function'&&!window.__pbIdeaBrandWrapped){
  window.__pbIdeaBrandWrapped=true;
  renderBrands=function(){renderBrandIdeaList()};
}

q('.side-nav [data-page="brands"]')?.addEventListener('click',()=>setTimeout(renderBrandIdeaList,0));

document.addEventListener('click',e=>{
  if(!e.target.closest('#pb-brand-actions,.pb-brand-more'))q('#pb-brand-actions')?.classList.remove('open');
});

window.pbRenderBrandIdeaList=renderBrandIdeaList;
window.pbOpenBrandIdeaEditor=openBrandIdeaEditor;

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>{if(q('#brands')?.classList.contains('active'))renderBrandIdeaList()});
}else if(q('#brands')?.classList.contains('active'))renderBrandIdeaList();
})();


/* ==========================================================================
   GELİŞMİŞ FİLTRELER — ÜRÜNLER SAYFASINDAKİ MANTIĞI DİĞER LİSTELERE UYARLA
   TOPLU ÇALIŞMA PATCH
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const moneyNumber=s=>Number(String(s||'').replace(/[^\d,.-]/g,'').replace(/\./g,'').replace(',','.'))||0;
const low=s=>String(s||'').toLocaleLowerCase('tr-TR');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};

function filterShell(id,fields){
  return `<div class="pb-advanced-filter-drawer" id="${id}">
    <div class="pb-advanced-filter-grid">${fields}</div>
    <div class="filter-actions">
      <button class="outline" type="button" data-pb-filter-clear>Vazgeç</button>
      <button class="primary" type="button" data-pb-filter-apply>Ara</button>
    </div>
  </div>`;
}
function field(label,html){return `<label>${label}${html}</label>`}
function textField(label,key,ph=''){return field(label,`<input data-pbf="${key}" placeholder="${ph}">`)}
function selectField(label,key,opts){
  return field(label,`<select data-pbf="${key}"><option value="">Seçiniz</option>${opts.map(x=>`<option>${x}</option>`).join('')}</select>`);
}
function rangeField(label,key,suffix=''){
  return field(label,`<div class="range"><input data-pbf="${key}Min" type="number" placeholder="En az"><input data-pbf="${key}Max" type="number" placeholder="En çok">${suffix?`<span>${suffix}</span>`:''}</div>`);
}
function dateRangeField(label,key){
  return field(label,`<div class="range"><input data-pbf="${key}Start" type="date"><input data-pbf="${key}End" type="date"></div>`);
}
function values(drawer){
  return Object.fromEntries(qa('[data-pbf]',drawer).map(x=>[x.dataset.pbf,x.value]));
}
function clear(drawer){
  qa('input',drawer).forEach(x=>x.value='');
  qa('select',drawer).forEach(x=>x.selectedIndex=0);
}
function toggleDrawer(drawer,button){
  drawer.classList.toggle('open');
  button?.classList.toggle('active',drawer.classList.contains('open'));
}
function bindDrawer(button,drawer,apply){
  if(!button||!drawer)return;
  button.onclick=e=>{e.preventDefault();e.stopPropagation();toggleDrawer(drawer,button)};
  q('[data-pb-filter-apply]',drawer).onclick=()=>{apply(values(drawer));drawer.classList.remove('open');button.classList.remove('active')};
  q('[data-pb-filter-clear]',drawer).onclick=()=>{clear(drawer);apply({});drawer.classList.remove('open');button.classList.remove('active')};
  qa('input,select',drawer).forEach(el=>{
    if(el.tagName==='INPUT' && !['date','number'].includes(el.type)) el.addEventListener('keydown',e=>{if(e.key==='Enter')q('[data-pb-filter-apply]',drawer).click()});
  });
}
function rowShow(row,show){row.hidden=!show}

/* ---------------- ÜYELER ---------------- */
function installCustomerAdvancedFilter(){
  const root=q('#customers'); if(!root||!root.classList.contains('active'))return;
  const toolbar=q('.pb-list-toolbar',root); if(!toolbar)return;
  q('#pb-customer-advanced-filter',root)?.remove();
  toolbar.insertAdjacentHTML('afterend',filterShell('pb-customer-advanced-filter',
    textField('Adı Soyadı','name','Üye adı veya soyadı')+
    textField('E-mail','email','ornek@site.com')+
    textField('Telefon','phone','05xx...')+
    selectField('Üye/Bayi Grubu','group',['Üyeler','Bayi','Servis','Toptan Bayi'])+
    selectField('Durumu','status',['Aktif','Pasif'])+
    selectField('Mail Listesi','mail',['Açık','Kapalı'])+
    selectField('SMS','sms',['Açık','Kapalı'])+
    rangeField('Sipariş Sayısı','orders')+
    rangeField('Toplam Harcama','spend','TL')+
    dateRangeField('Kayıt Tarihi','created')
  ));
  const drawer=q('#pb-customer-advanced-filter',root),button=q('.pb-filter-button',toolbar);
  bindDrawer(button,drawer,v=>{
    const meta=read('parcanibul-customer-admin-meta-v2',{});
    qa('#customers-body-idea tr[data-member-name]',root).forEach(tr=>{
      const name=tr.dataset.memberName,c=typeof customers!=='undefined'?customers.find(x=>x[0]===name):null,m=meta[name]||{};
      const email=c?.[2]||'',phone=c?.[3]||'',ordersN=Number(c?.[4]||0),spend=moneyNumber(c?.[5]||0);
      const mail=m.mail!==false?'Açık':'Kapalı',sms=m.sms!==false?'Açık':'Kapalı',status=m.status||'Aktif',group=m.group||'Üyeler';
      const ok=(!v.name||low(name).includes(low(v.name)))&&(!v.email||low(email).includes(low(v.email)))&&(!v.phone||low(phone).includes(low(v.phone)))&&
        (!v.group||group===v.group)&&(!v.status||status===v.status)&&(!v.mail||mail===v.mail)&&(!v.sms||sms===v.sms)&&
        (!v.ordersMin||ordersN>=+v.ordersMin)&&(!v.ordersMax||ordersN<=+v.ordersMax)&&
        (!v.spendMin||spend>=+v.spendMin)&&(!v.spendMax||spend<=+v.spendMax);
      rowShow(tr,ok);
    });
  });
}

/* ---------------- KATEGORİLER ---------------- */
function installCategoryAdvancedFilter(){
  const root=q('#categories');if(!root||!root.classList.contains('active'))return;
  const toolbar=q('.pb-list-toolbar',root);if(!toolbar)return;
  q('#pb-category-filter-drawer',root)?.remove();
  q('#pb-category-advanced-filter',root)?.remove();
  toolbar.insertAdjacentHTML('afterend',filterShell('pb-category-advanced-filter',
    textField('ID','id','Kategori ID')+
    textField('Kategori Adı','name','Kategori adına göre ara')+
    selectField('Durumu','status',['Aktif','Pasif'])+
    rangeField('Sıra No','order')+
    rangeField('Ürün Sayısı','products')+
    textField('Üst Kategori','parent','Üst kategori adı')+
    selectField('Alt Kategori','children',['Var','Yok'])+
    selectField('SEO Durumu','seo',['Tamamlandı','Eksik'])+
    selectField('Görsel','image',['Var','Yok'])
  ));
  const drawer=q('#pb-category-advanced-filter',root),button=q('#pb-category-filter-btn',root);
  bindDrawer(button,drawer,v=>{
    const meta=read('parcanibul-category-meta-v3',{});
    qa('#pb-category-body tr[data-cat-name]',root).forEach(tr=>{
      const name=tr.dataset.catName,m=meta[name]||{},c=typeof categories!=='undefined'?categories.find(x=>x[1]===name):null;
      const productsN=Number(c?.[2]||0),children=typeof categories!=='undefined'?categories.filter(x=>(meta[x[1]]?.parent||'')===name).length:0;
      const seo=(name&&(m.seoTitle||'')&&(m.seoDescription||''))?'Tamamlandı':'Eksik';
      const ok=(!v.id||String(m.id||'').includes(v.id))&&(!v.name||low(name).includes(low(v.name)))&&
        (!v.status||(m.active===false?'Pasif':'Aktif')===v.status)&&(!v.orderMin||Number(m.order||0)>=+v.orderMin)&&(!v.orderMax||Number(m.order||0)<=+v.orderMax)&&
        (!v.productsMin||productsN>=+v.productsMin)&&(!v.productsMax||productsN<=+v.productsMax)&&(!v.parent||low(m.parent||'').includes(low(v.parent)))&&
        (!v.children||(v.children==='Var'?children>0:children===0))&&(!v.seo||seo===v.seo)&&(!v.image||(v.image==='Var'?!!m.image:!m.image));
      rowShow(tr,ok);
    });
  });
}

/* ---------------- MARKALAR ---------------- */
function installBrandAdvancedFilter(){
  const root=q('#brands');if(!root||!root.classList.contains('active'))return;
  const toolbar=q('.pb-list-toolbar',root);if(!toolbar)return;
  q('#pb-brand-filter-drawer',root)?.remove();
  q('#pb-brand-advanced-filter',root)?.remove();
  toolbar.insertAdjacentHTML('afterend',filterShell('pb-brand-advanced-filter',
    textField('ID','id','Marka ID')+
    textField('Marka Adı','name','Marka adına göre ara')+
    selectField('Durumu','status',['Aktif','Pasif'])+
    rangeField('Sıra No','order')+
    selectField('SEO Durumu','seo',['Tamamlandı','Eksik'])+
    selectField('Görsel','image',['Var','Yok'])+
    selectField('Hızlı Arama','quick',['Aktif','Pasif'])+
    dateRangeField('Güncellenme','updated')
  ));
  const drawer=q('#pb-brand-advanced-filter',root),button=q('#pb-brand-filter-btn',root);
  bindDrawer(button,drawer,v=>{
    qa('#pb-brand-body tr[data-brand-name]',root).forEach(tr=>{
      const name=tr.dataset.brandName,m=(typeof brandMeta!=='undefined'?brandMeta[name]:{})||{};
      const seo=(name&&(m.seoTitle||'')&&(m.seoDescription||''))?'Tamamlandı':'Eksik';
      const ok=(!v.id||String(m.id||'').includes(v.id))&&(!v.name||low(name).includes(low(v.name)))&&
        (!v.status||(m.active===false?'Pasif':'Aktif')===v.status)&&(!v.orderMin||Number(m.order||0)>=+v.orderMin)&&(!v.orderMax||Number(m.order||0)<=+v.orderMax)&&
        (!v.seo||seo===v.seo)&&(!v.image||(v.image==='Var'?!!m.image:!m.image))&&(!v.quick||(m.quick===false?'Pasif':'Aktif')===v.quick);
      rowShow(tr,ok);
    });
  });
}

/* ---------------- İPTAL / İADE ---------------- */
function installRefundAdvancedFilter(){
  const root=q('#module-page');if(!root?.classList.contains('active')||q('#module-page h1')?.textContent.trim()!=='İptal & İade Talepleri')return;
  const card=q('.refund-admin-list',root),tools=q('.refund-admin-tools',root);if(!card||!tools)return;
  if(!q('#pb-refund-filter-toggle',tools)){
    tools.insertAdjacentHTML('afterbegin','<button class="filter-button" id="pb-refund-filter-toggle" type="button">☷ <span>Filtreler</span><b>⌄</b></button>');
  }
  q('#pb-refund-advanced-filter',root)?.remove();
  tools.insertAdjacentHTML('afterend',filterShell('pb-refund-advanced-filter',
    textField('Talep No','request','Talep numarası')+
    textField('Sipariş No','order','Sipariş numarası')+
    textField('Müşteri','customer','Ad / e-posta')+
    textField('Ürün','product','Ürün adı veya kodu')+
    selectField('Talep Türü','type',['İade','İptal'])+
    selectField('Durum','status',['İnceleme Bekliyor','Onay Bekliyor','İnceleniyor','Onaylandı','Reddedildi','Tamamlandı'])+
    textField('Neden','reason','Talep nedeni')+
    rangeField('Talep Tutarı','amount','TL')+
    dateRangeField('Talep Tarihi','date')
  ));
  const drawer=q('#pb-refund-advanced-filter',root),button=q('#pb-refund-filter-toggle',root);
  bindDrawer(button,drawer,v=>{
    qa('#rescue-refund-body tr[data-ri]',root).forEach(tr=>{
      const cells=tr.children,amount=moneyNumber(cells[6]?.textContent);
      const ok=(!v.request||low(cells[0]?.textContent).includes(low(v.request)))&&(!v.order||low(cells[1]?.textContent).includes(low(v.order)))&&
        (!v.customer||low(cells[2]?.textContent).includes(low(v.customer)))&&(!v.product||low(cells[3]?.textContent).includes(low(v.product)))&&
        (!v.type||cells[4]?.textContent.trim()===v.type)&&(!v.reason||low(cells[5]?.textContent).includes(low(v.reason)))&&
        (!v.amountMin||amount>=+v.amountMin)&&(!v.amountMax||amount<=+v.amountMax)&&(!v.status||cells[7]?.textContent.trim()===v.status);
      rowShow(tr,ok);
    });
  });
}

/* ---------------- SEPET HATIRLATMA ---------------- */
function installCartAdvancedFilter(){
  const root=q('#module-page');if(!root?.classList.contains('active')||q('#module-page h1')?.textContent.trim()!=='Sepet Hatırlatma')return;
  const tools=q('.pb-cart-tools',root);if(!tools)return;
  if(!q('#pb-cart-filter-toggle',tools))tools.insertAdjacentHTML('afterbegin','<button class="filter-button" id="pb-cart-filter-toggle" type="button">☷ <span>Filtreler</span><b>⌄</b></button>');
  q('#pb-cart-advanced-filter',root)?.remove();
  tools.insertAdjacentHTML('afterend',filterShell('pb-cart-advanced-filter',
    textField('Müşteri','customer','Ad soyad')+
    textField('E-mail','email','E-posta')+
    textField('Telefon','phone','Telefon')+
    rangeField('Ürün Sayısı','count')+
    rangeField('Sepet Tutarı','amount','TL')+
    selectField('Mail Durumu','mail',['Gönderildi','Gönderilmedi'])+
    selectField('Sepet Durumu','status',['Aktif','Terk Edildi','Hatırlatıldı','Geri Kazanıldı'])+
    selectField('Kayıt Tipi','kind',['Sepet','Sipariş'])
  ));
  const drawer=q('#pb-cart-advanced-filter',root),button=q('#pb-cart-filter-toggle',root);
  bindDrawer(button,drawer,v=>{
    qa('#rs-cart-body tr[data-cart-id]',root).forEach(tr=>{
      const c=tr.children,amount=moneyNumber(c[3]?.textContent),count=parseInt(c[2]?.textContent)||0;
      const ok=(!v.customer||low(c[0]?.textContent).includes(low(v.customer)))&&(!v.email||low(c[1]?.textContent).includes(low(v.email)))&&
        (!v.countMin||count>=+v.countMin)&&(!v.countMax||count<=+v.countMax)&&(!v.amountMin||amount>=+v.amountMin)&&(!v.amountMax||amount<=+v.amountMax)&&
        (!v.mail||c[5]?.textContent.trim()===v.mail)&&(!v.status||c[6]?.textContent.trim()===v.status);
      rowShow(tr,ok);
    });
  });
}

/* ---------------- GENEL MODÜL SAYFALARI ---------------- */
function installModuleAdvancedFilter(){
  const root=q('#module-page');if(!root?.classList.contains('active'))return;
  const title=q('#module-title',root)?.textContent.trim()||q('#module-page h1')?.textContent.trim()||'';
  if(['İptal & İade Talepleri','Sepet Hatırlatma'].includes(title))return;
  const toolbar=q('.toolbar',root);if(!toolbar)return;
  let toggle=q('#module-filter-toggle',root);
  if(!toggle){
    toolbar.insertAdjacentHTML('afterbegin','<button class="filter-button" id="module-filter-toggle" type="button">☷ <span>Filtreler</span><b>⌄</b></button>');
    toggle=q('#module-filter-toggle',root);
  }
  const old=q('#module-filter-drawer',root);
  if(!old)return;
  old.classList.add('pb-product-style-module-filter');
  // renderModuleFilters zaten sütunlara göre alanları üretir; sadece ürünlerdeki gibi geniş düzen kullan.
}

/* ---------------- SİPARİŞLER ---------------- */
function installOrderAdvancedFilter(){
  const root=q('#orders');if(!root?.classList.contains('active'))return;
  const drawer=q('#filter-drawer',root),toggle=q('#filter-toggle',root);
  if(drawer)drawer.classList.add('pb-product-style-order-filter');
  if(toggle)toggle.classList.add('pb-product-filter-toggle');
}

/* ---------------- TEKRAR KURULUM ---------------- */
function installAllAdvancedFilters(){
  installOrderAdvancedFilter();
  installCustomerAdvancedFilter();
  installCategoryAdvancedFilter();
  installBrandAdvancedFilter();
  installRefundAdvancedFilter();
  installCartAdvancedFilter();
  installModuleAdvancedFilter();
}

document.addEventListener('click',e=>{
  const nav=e.target.closest('.side-nav button,.quick-dock button,[data-page-link]');
  if(nav)setTimeout(installAllAdvancedFilters,0);
});

if(typeof renderCustomerListIdea==='function'&&!window.__pbCustomerFilterWrap){
  window.__pbCustomerFilterWrap=true;const base=renderCustomerListIdea;
  renderCustomerListIdea=function(...a){const r=base.apply(this,a);setTimeout(installCustomerAdvancedFilter,0);return r};
}
if(typeof renderCategoryIdeaList==='function'&&!window.__pbCategoryFilterWrap){
  window.__pbCategoryFilterWrap=true;const base=renderCategoryIdeaList;
  renderCategoryIdeaList=function(...a){const r=base.apply(this,a);setTimeout(installCategoryAdvancedFilter,0);return r};
}
if(typeof renderBrandIdeaList==='function'&&!window.__pbBrandFilterWrap){
  window.__pbBrandFilterWrap=true;const base=renderBrandIdeaList;
  renderBrandIdeaList=function(...a){const r=base.apply(this,a);setTimeout(installBrandAdvancedFilter,0);return r};
}
if(typeof renderRefundsRescue==='function'&&!window.__pbRefundFilterWrap){
  window.__pbRefundFilterWrap=true;const base=renderRefundsRescue;
  renderRefundsRescue=function(...a){const r=base.apply(this,a);setTimeout(installRefundAdvancedFilter,0);return r};
}
if(typeof renderCartsRescue==='function'&&!window.__pbCartFilterWrap){
  window.__pbCartFilterWrap=true;const base=renderCartsRescue;
  renderCartsRescue=function(...a){const r=base.apply(this,a);setTimeout(installCartAdvancedFilter,0);return r};
}
if(typeof renderModule==='function'&&!window.__pbModuleFilterStyleWrap){
  window.__pbModuleFilterStyleWrap=true;const base=renderModule;
  renderModule=function(...a){const r=base.apply(this,a);setTimeout(installModuleAdvancedFilter,0);return r};
}

window.pbInstallAdvancedFilters=installAllAdvancedFilters;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(installAllAdvancedFilters,0));
else setTimeout(installAllAdvancedFilters,0);
})();


/* ==========================================================================
   DEMO SİPARİŞ + İADE / İPTAL KAYITLARINI KORU
   Geliştirme sırasında örnek veriler boşalmışsa otomatik geri getirir.
   Gerçek kayıt varsa üzerine yazmaz.
   ========================================================================== */
(()=>{
'use strict';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

const demoOrders=[
  {
    id:'192614',ref:'ORDER-26229WmOD05068310',name:'Yusuf Esen',ini:'YE',email:'yusuf@example.com',
    phone:'0532 410 21 14',date:'17 Ağu 22:35',amount:'400,00 TL',status:'Hazırlanıyor',payment:'Kredi Kartı',
    address:'İstanbul / Kadıköy',items:[
      {id:'P-1001',name:'Renault Clio Yağ Filtresi',code:'152085758R',quantity:1,price:250},
      {id:'P-1002',name:'Karter Tapa Pulu',code:'110265505R',quantity:2,price:75}
    ]
  },
  {
    id:'192612',ref:'EC3579FE2176118122',name:'Mithat Akar',ini:'MA',email:'mithat@example.com',
    phone:'0535 220 31 12',date:'17 Ağu 22:28',amount:'971,73 TL',status:'Kargoya Verildi',payment:'Kredi Kartı',
    address:'Ankara / Çankaya',items:[
      {id:'P-1003',name:'Megane Hava Filtresi',code:'165467674R',quantity:1,price:971.73}
    ]
  },
  {
    id:'192610',ref:'ORDER-26229WSNG05066369',name:'Muhittin Kağan Kara',ini:'MK',email:'muhittin@example.com',
    phone:'0542 133 42 65',date:'17 Ağu 22:16',amount:'1.285,00 TL',status:'Onay Bekliyor',payment:'Havale / EFT',
    address:'Bursa / Nilüfer',items:[
      {id:'P-1004',name:'Dacia Duster Polen Filtresi',code:'272773016R',quantity:1,price:1285}
    ]
  },
  {
    id:'192609',ref:'ORDER-26229WHQ05056392',name:'Ali Danabaş',ini:'AD',email:'ali@example.com',
    phone:'0552 704 26 91',date:'17 Ağu 22:07',amount:'665,00 TL',status:'Ödeme Bekleniyor',payment:'Kredi Kartı',
    address:'İzmir / Bornova',items:[
      {id:'P-1005',name:'Clio Silecek Takımı',code:'288901088R',quantity:1,price:665}
    ]
  },
  {
    id:'192608',ref:'ORDER-26229VOBJ05018704',name:'Atilla Yıldırım',ini:'AY',email:'atilla@example.com',
    phone:'0536 222 11 09',date:'17 Ağu 21:39',amount:'2.805,00 TL',status:'İptal Edildi',payment:'Kredi Kartı',
    address:'Antalya / Muratpaşa',items:[
      {id:'P-1006',name:'Megane Ön Fren Balata Takımı',code:'410607115R',quantity:1,price:2805}
    ]
  },
  {
    id:'192607',ref:'ORDER-26229VI5HO5018761',name:'Cemal Can',ini:'CC',email:'cemal@example.com',
    phone:'0533 808 74 16',date:'17 Ağu 21:07',amount:'3.210,00 TL',status:'Teslim Edildi',payment:'Kapıda Ödeme',
    address:'Muğla / Milas',items:[
      {id:'P-1007',name:'Master Yakıt Filtresi',code:'164005420R',quantity:1,price:3210}
    ]
  }
];

const demoReturns=[
  {
    id:'IA-1042',type:'İade',orderId:'192614',ref:'ORDER-26229WmOD05068310',
    createdAt:'18 Ağu 2026 10:14',status:'İnceleme Bekliyor',
    reason:'Araca uyumlu olmadı',note:'Ürün aracımın şasi numarası ile uyumlu çıkmadı.',
    payment:'Kredi Kartı',
    customer:{name:'Yusuf Esen',email:'yusuf@example.com',phone:'0532 410 21 14',address:'İstanbul / Kadıköy'},
    items:[{productId:'P-1001',name:'Renault Clio Yağ Filtresi',code:'152085758R',orderedQty:1,returnQty:1,unitPrice:250}],
    messages:[{author:'Yusuf Esen',role:'customer',text:'Uyumluluk kontrolü rica ederim.',date:'18 Ağu 2026 10:15'}],
    attachments:[]
  },
  {
    id:'IP-1041',type:'İptal',orderId:'192610',ref:'ORDER-26229WSNG05066369',
    createdAt:'18 Ağu 2026 09:32',status:'Onay Bekliyor',
    reason:'Siparişi artık istemiyorum',note:'Ürün henüz kargoya verilmediyse iptal edilmesini istiyorum.',
    payment:'Havale / EFT',
    customer:{name:'Muhittin Kağan Kara',email:'muhittin@example.com',phone:'0542 133 42 65',address:'Bursa / Nilüfer'},
    items:[{productId:'P-1004',name:'Dacia Duster Polen Filtresi',code:'272773016R',orderedQty:1,returnQty:1,unitPrice:1285}],
    messages:[],attachments:[]
  },
  {
    id:'IA-1040',type:'İade',orderId:'192607',ref:'ORDER-26229VI5HO5018761',
    createdAt:'17 Ağu 2026 18:45',status:'Onaylandı',
    reason:'Yanlış ürün gönderildi',note:'Kutu üzerindeki ürün kodu siparişimden farklı.',
    payment:'Kapıda Ödeme',
    customer:{name:'Cemal Can',email:'cemal@example.com',phone:'0533 808 74 16',address:'Muğla / Milas'},
    items:[{productId:'P-1007',name:'Master Yakıt Filtresi',code:'164005420R',orderedQty:1,returnQty:1,unitPrice:3210}],
    messages:[{author:'Yönetici',role:'admin',text:'Talebiniz onaylandı. Kargo bilgisi paylaşılacaktır.',date:'18 Ağu 2026 08:10'}],
    attachments:[]
  },
  {
    id:'IA-1039',type:'İade',orderId:'192612',ref:'EC3579FE2176118122',
    createdAt:'17 Ağu 2026 16:22',status:'Reddedildi',
    reason:'Beklentimi karşılamadı',note:'Ürün ambalajı açılmış durumda.',
    payment:'Kredi Kartı',
    customer:{name:'Mithat Akar',email:'mithat@example.com',phone:'0535 220 31 12',address:'Ankara / Çankaya'},
    items:[{productId:'P-1003',name:'Megane Hava Filtresi',code:'165467674R',orderedQty:1,returnQty:1,unitPrice:971.73}],
    messages:[],attachments:[]
  }
];

function ensureAdminOrders(){
  try{
    if(typeof orders!=='undefined' && Array.isArray(orders)){
      demoOrders.forEach(d=>{
        if(!orders.some(o=>String(o.id)===String(d.id))) orders.push({...d});
        else{
          const o=orders.find(x=>String(x.id)===String(d.id));
          if(o && (!Array.isArray(o.items)||!o.items.length))o.items=d.items;
          if(o && !o.phone)o.phone=d.phone;
          if(o && !o.address)o.address=d.address;
        }
      });
    }
  }catch(e){console.warn('Demo sipariş koruma',e)}
}

function ensureSharedOrders(){
  const stored=read('parcanibul-orders',[]);
  if(!Array.isArray(stored)||stored.length===0){
    write('parcanibul-orders',demoOrders.map(o=>({...o,customer:{name:o.name,email:o.email,phone:o.phone,address:o.address}})));
  }
}

function ensureReturns(){
  const shared=read('parcanibul-returns',[]);
  const legacy=read('parcanibul-refund-requests-v2',[]);
  if((!Array.isArray(shared)||shared.length===0) && (!Array.isArray(legacy)||legacy.length===0)){
    write('parcanibul-returns',demoReturns);
  }
}

function refreshExamplesIfVisible(){
  ensureAdminOrders();ensureSharedOrders();ensureReturns();
  try{
    if(document.querySelector('#orders.page.active') && typeof renderOrders==='function')renderOrders();
  }catch{}
  try{
    if(document.querySelector('#module-page.page.active') &&
       document.querySelector('#module-page h1')?.textContent.includes('İptal') &&
       typeof renderRefundsRescue==='function')renderRefundsRescue();
  }catch{}
}

ensureAdminOrders();
ensureSharedOrders();
ensureReturns();

window.pbRestoreExampleOrdersAndReturns=refreshExamplesIfVisible;

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>setTimeout(refreshExamplesIfVisible,0));
}else{
  setTimeout(refreshExamplesIfVisible,0);
}
})();


/* ==========================================================================
   MERKEZİ MENÜ YÖNLENDİRME / AYNI SAYFADA TAKILMA DÜZELTMESİ
   Genel Ayarlar <-> Ödeme Ayarları ve detay ekranından listeye dönüşler
   ========================================================================== */
(()=>{
'use strict';

const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];

function activeOnly(btn){
  qa('.side-nav .submenu button,.side-nav>.nav').forEach(x=>x.classList.remove('active'));
  qa('.side-nav .nav-group').forEach(g=>g.classList.remove('open','current-group'));
  qa('.side-nav .group-toggle').forEach(x=>x.classList.remove('group-current'));
  if(!btn)return;
  btn.classList.add('active');
  const group=btn.closest('.nav-group');
  if(group){
    group.classList.add('open','current-group');
    group.querySelector('.group-toggle')?.classList.add('group-current');
  }
}

function resetFloating(){
  document.querySelectorAll('.notice-pop,.admin-profile-menu,#pb-idea-column-panel,#pb-rescue-columns,#pb-column-panel')
    .forEach(x=>x.classList.remove('open','show'));
}

/* Bu fonksiyon her sol menü tıklamasından SONRA çalıştırılır.
   Böylece eski onclick / capture kodları ne yaparsa yapsın son görünüm doğru olur. */
window.pbRouteSideNav=function(btn){
  if(!btn || !document.body.contains(btn))return;

  const pageId=btn.dataset.page||'';
  const moduleName=btn.dataset.module||'';
  const settingLink=btn.dataset.settingLink||'';

  try{
    if(settingLink==='payment'){
      sessionStorage.setItem('parcanibul-open-setting','payment');
      if(typeof page==='function')page('settings');
      if(typeof renderUsefulSettings==='function')renderUsefulSettings('payment');
      activeOnly(btn);
      resetFloating();
      return;
    }

    if(pageId){
      // Her ana sayfaya yeniden girerken detay görünümünü ana listeye döndür.
      if(typeof page==='function')page(pageId);

      if(pageId==='settings'){
        sessionStorage.removeItem('parcanibul-open-setting');
        if(typeof renderUsefulSettings==='function')renderUsefulSettings();
      }
      else if(pageId==='customers'){
        if(typeof renderCustomers==='function')renderCustomers();
      }
      else if(pageId==='categories'){
        if(typeof window.pbRenderCategoryIdeaList==='function')window.pbRenderCategoryIdeaList();
        else if(typeof renderCategories==='function')renderCategories();
      }
      else if(pageId==='brands'){
        if(typeof window.pbRenderBrandIdeaList==='function')window.pbRenderBrandIdeaList();
        else if(typeof renderBrands==='function')renderBrands();
      }
      else if(pageId==='products'){
        if(typeof renderProducts==='function')renderProducts();
      }
      else if(pageId==='orders'){
        if(typeof renderOrders==='function')renderOrders();
      }
      else if(pageId==='analytics' && btn.hasAttribute('data-stats-summary')){
        // Özet istatistikler kendi click handler'ıyla çizilmişse yalnızca sayfayı koru.
        // Handler yoksa mevcut analytics görünümü yine açılır.
      }

      activeOnly(btn);
      resetFloating();

      // Tablo/filtre/ayar düğmelerini yeni çizilen sayfaya tekrar bağla.
      setTimeout(()=>{
        try{ if(typeof window.pbInstallAdvancedFilters==='function')window.pbInstallAdvancedFilters(); }catch{}
        try{ if(typeof installGearsStable==='function')installGearsStable(); }catch{}
      },0);
      return;
    }

    if(moduleName){
      // Markalar, özel bir route olmasına rağmen bazı sürümlerde data-module olarak duruyor.
      if(moduleName==='Markalar'){
        if(typeof page==='function')page('brands');
        if(typeof window.pbRenderBrandIdeaList==='function')window.pbRenderBrandIdeaList();
        activeOnly(btn);return;
      }

      // Diğer modüllerde aynı modülün detay ekranında kalınmış olsa bile
      // openModule yeniden çağrılarak ana liste baştan çizilir.
      if(typeof openModule==='function')openModule(moduleName,btn);
      activeOnly(btn);

      setTimeout(()=>{
        try{ if(typeof window.pbInstallAdvancedFilters==='function')window.pbInstallAdvancedFilters(); }catch{}
        try{ if(typeof installGearsStable==='function')installGearsStable(); }catch{}
      },0);
    }
  }catch(err){
    console.error('Merkezi menü yönlendirme hatası:',err);
  }
};

/* Ayarlar başlığına tıklanınca her zaman ilk alt ekran olan Genel Ayarlar açılır. */
function bindSettingsGroup(){
  const group=qa('.side-nav .nav-group').find(g=>g.querySelector('.group-toggle')?.textContent.includes('Ayarlar'));
  const toggle=group?.querySelector('.group-toggle');
  const general=group?.querySelector('[data-page="settings"]');
  if(toggle&&general){
    toggle.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      window.pbRouteSideNav(general);
    };
  }
}

/* Genel Ayarlar ve Ödeme Ayarları içindeki geri/vazgeç butonları da aynı merkezi route'u kullanır. */
function bindSettingsInternal(){
  const general=q('.side-nav [data-page="settings"]');
  const h=q('#settings .settings-detail-head h1')?.textContent.trim()||'';
  const back=q('#settings-back');
  const cancel=q('#settings-cancel');
  if(general && h){
    if(back)back.onclick=e=>{e.preventDefault();window.pbRouteSideNav(general)};
    if(cancel)cancel.onclick=e=>{e.preventDefault();window.pbRouteSideNav(general)};
  }
}

document.addEventListener('click',e=>{
  const nav=e.target.closest('.side-nav .submenu button,.side-nav>.nav[data-page]');
  if(nav)setTimeout(()=>window.pbRouteSideNav(nav),35);

  // renderUsefulSettings / editor ekranları DOM'u yeniden yazdığı için iç butonları tekrar bağla.
  if(e.target.closest('[data-setting-link="payment"],[data-page="settings"]')){
    setTimeout(bindSettingsInternal,50);
  }
},true);

if(typeof renderUsefulSettings==='function'&&!window.__pbCentralSettingsRenderWrap){
  window.__pbCentralSettingsRenderWrap=true;
  const originalRenderUsefulSettings=renderUsefulSettings;
  renderUsefulSettings=function(...args){
    const result=originalRenderUsefulSettings.apply(this,args);
    setTimeout(bindSettingsInternal,0);
    return result;
  };
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>{bindSettingsGroup();bindSettingsInternal()});
}else{
  bindSettingsGroup();bindSettingsInternal();
}
})();


/* ==========================================================================
   PARÇANI BUL — TAM FINAL KONTROL KATMANI
   tek ayar dişlisi + modern editörler + özel modüller + kullanıcı/şifre
   ========================================================================== */
(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const toastSafe=t=>{try{return toast(t)}catch{const x=q('#toast');if(x){x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),1800)}}};

/* ---------- 1. TEK ÇALIŞAN LİSTE AYAR DİŞLİSİ ---------- */
const FINAL_COL_KEY='parcanibul-final-columns-v1';
function isDetailArea(el){return !!el.closest('#order-detail-view,.pb-member-detail,.pb-category-editor,.pb-brand-editor,.product-editor,.refund-admin-detail,.settings-detail-head')}
function removeEditorGears(){
  qa('#order-detail-view .list-settings-gear,#order-detail-view .pb-rescue-gear,#order-detail-view .pb-global-list-gear,.pb-member-detail .list-settings-gear,.pb-member-detail .pb-rescue-gear,.pb-member-detail .pb-global-list-gear,.pb-category-editor .list-settings-gear,.pb-category-editor .pb-rescue-gear,.pb-category-editor .pb-global-list-gear,.pb-brand-editor .list-settings-gear,.pb-brand-editor .pb-rescue-gear,.pb-brand-editor .pb-global-list-gear,.product-editor .list-settings-gear,.product-editor .pb-rescue-gear,.product-editor .pb-global-list-gear').forEach(x=>x.remove());
  qa('.pb-member-detail button,.pb-category-editor button,.pb-brand-editor button,.product-editor button,#order-detail-view button').forEach(b=>{if(b.textContent.trim()==='⚙')b.remove()});
}
function tableKey(table){
  const page=q('.page.active')?.id||'page',mod=q('#module-title')?.textContent.trim()||'';
  const heads=qa('thead th',table).map(x=>x.textContent.trim()).join('|');
  return `${FINAL_COL_KEY}:${page}:${mod}:${heads}`;
}
function applyColumns(table,p){
  qa('thead th',table).forEach((th,i)=>{
    const show=p.visible?.[i]!==false;th.style.display=show?'':'none';
    qa('tbody tr',table).forEach(tr=>{if(tr.children[i])tr.children[i].style.display=show?'':'none'});
  });
  qa('th,td',table).forEach(c=>{c.classList.remove('pb-final-pinned');c.style.left=''});
  let left=0;
  qa('thead th',table).forEach((th,i)=>{
    if((p.pinned||[]).includes(i)&&p.visible?.[i]!==false){
      const w=th.getBoundingClientRect().width||100;
      th.classList.add('pb-final-pinned');th.style.left=left+'px';
      qa('tbody tr',table).forEach(tr=>{const td=tr.children[i];if(td){td.classList.add('pb-final-pinned');td.style.left=left+'px'}});
      left+=w;
    }
  });
}
function ensureColumnPanel(){
  let p=q('#pb-final-column-panel');if(p)return p;
  document.body.insertAdjacentHTML('beforeend',`<aside id="pb-final-column-panel" class="pb-final-column-panel">
    <div class="pb-final-col-head"><b>Görüntülenen sütunlar</b><button type="button" data-final-col-close>×</button></div>
    <div class="pb-final-col-list"></div>
    <div class="pb-final-col-foot"><button type="button" data-final-col-reset>Varsayılana dön</button></div>
  </aside>`);p=q('#pb-final-column-panel');return p
}
function place(pop,anchor,width=290){const r=anchor.getBoundingClientRect(),w=Math.min(width,innerWidth-20);pop.style.width=w+'px';pop.style.left=Math.max(10,Math.min(r.right-w,innerWidth-w-10))+'px';pop.style.top=(r.bottom+7)+'px'}
function openColumns(gear,table){
  if(!table)return;
  q('#pb-rescue-columns')?.classList.remove('open','show');q('#list-settings-modal')?.classList.remove('open','show');
  const panel=ensureColumnPanel(),key=tableKey(table),prefs=read(key,{visible:{},pinned:[]});
  q('.pb-final-col-list',panel).innerHTML=qa('thead th',table).map((th,i)=>{
    const label=th.textContent.trim()||`Sütun ${i+1}`,on=prefs.visible?.[i]!==false,pin=(prefs.pinned||[]).includes(i);
    return `<div class="pb-final-col-row" data-col="${i}"><button type="button" class="pb-final-pin ${pin?'active':''}" title="Sabitle">⌖</button><span>${esc(label)}</span><button type="button" class="pb-final-eye ${on?'active':''}" title="Göster / gizle">${on?'◉':'○'}</button></div>`;
  }).join('');
  q('.pb-final-col-list',panel).onclick=e=>{
    const row=e.target.closest('[data-col]');if(!row)return;const i=+row.dataset.col,p=read(key,{visible:{},pinned:[]});p.visible=p.visible||{};p.pinned=p.pinned||[];
    if(e.target.closest('.pb-final-eye'))p.visible[i]=p.visible[i]===false;
    else if(e.target.closest('.pb-final-pin'))p.pinned.includes(i)?p.pinned=p.pinned.filter(x=>x!==i):p.pinned.push(i);
    else return;
    write(key,p);applyColumns(table,p);openColumns(gear,table);
  };
  q('[data-final-col-reset]',panel).onclick=()=>{localStorage.removeItem(key);applyColumns(table,{visible:{},pinned:[]});openColumns(gear,table)};
  q('[data-final-col-close]',panel).onclick=()=>panel.classList.remove('open');
  applyColumns(table,prefs);panel.classList.add('open');place(panel,gear);
}
function normalizeGear(){
  removeEditorGears();
  const root=q('.page.active');if(!root)return;
  const table=root.querySelector('table');if(!table||isDetailArea(table))return;
  qa('.pb-global-list-gear,.pb-rescue-gear,.list-settings-gear,.pb-final-list-gear',root).forEach(x=>{if(!isDetailArea(x))x.remove()});
  qa('.pb-list-gear-line',root).forEach(x=>x.remove());
  const host=table.closest('.pb-cat-panel,.pb-brand-panel,.pb-final-users,.pb-modern-module-card,.product-list-panel,.order-panel,.module-card,.table-card,.card')||table.parentElement;
  if(!host)return;
  const line=document.createElement('div');line.className='pb-list-gear-line';
  const gear=document.createElement('button');gear.type='button';gear.className='pb-final-list-gear';gear.textContent='⚙';gear.title='Görüntülenen sütunlar';gear.setAttribute('aria-label','Görüntülenen sütunlar');
  line.appendChild(gear);
  const scroll=table.closest('.scroll,.table-wrap')||table;
  host.insertBefore(line,scroll);
  applyColumns(table,read(tableKey(table),{visible:{},pinned:[]}));
}
document.addEventListener('click',e=>{
  const gear=e.target.closest('.pb-final-list-gear,.pb-global-list-gear,.pb-rescue-gear,.list-settings-gear');
  if(gear&&!isDetailArea(gear)){
    e.preventDefault();e.stopImmediatePropagation();
    const root=q('.page.active'),table=gear.closest('.card,.order-panel,.product-list-panel,.module-card,.shipping-table-card')?.querySelector('table')||root?.querySelector('table');
    openColumns(gear,table);return;
  }
  if(!e.target.closest('#pb-final-column-panel,.pb-final-list-gear,.pb-global-list-gear,.pb-rescue-gear,.list-settings-gear'))q('#pb-final-column-panel')?.classList.remove('open');
},true);

/* ---------- 2. MODERN SİPARİŞ DETAYI, DETAYDA AYAR DİŞLİSİ YOK ---------- */
function shipStore(order,patch=null){
  const key='parcanibul-order-shipping-v2',all=read(key,{});
  if(patch){all[order.id]={...(all[order.id]||{}),...patch,updatedAt:new Date().toISOString()};write(key,all)}
  return all[order.id]||{};
}
function enhanceOrderDetail(order){
  const root=q('#order-detail-view');if(!root?.classList.contains('open'))return;
  root.classList.add('pb-order-modern-final');removeEditorGears();
  if(!q('.pb-order-summary-final',root)){
    q('.order-detail-head',root)?.insertAdjacentHTML('afterend',`<div class="pb-order-summary-final">
      <article><small>MÜŞTERİ</small><b>${esc(order.name)}</b><span>${esc(order.email||'')}</span></article>
      <article><small>ÖDEME</small><b>${esc(order.payment||'-')}</b><span>Ödeme yöntemi</span></article>
      <article><small>TOPLAM</small><b>${esc(order.amount||'-')}</b><span>Sipariş toplamı</span></article>
      <article><small>DURUM</small><b>${esc(order.status||'-')}</b><span>Mevcut süreç</span></article>
    </div>`);
  }
  const title=q('.order-detail-head h1',root);if(title)title.textContent=`Sipariş #${order.id}`;
  const small=q('.order-detail-head small',root);if(small)small.textContent='SİPARİŞ DETAYI';
  const side=q('.order-detail-side',root),state=shipStore(order);
  if(side&&!q('.pb-order-shipping-final',side)){
    side.insertAdjacentHTML('afterbegin',`<article class="card pb-order-shipping-final"><div class="pb-modern-card-head"><div><small>KARGO</small><h3>Teslimat Süreci</h3></div><button class="outline" type="button" data-edit-ship>Düzenle</button></div>
      <div class="pb-ship-summary"><span><small>Kargo firması</small><b data-ship-carrier>${esc(state.carrier||'Henüz seçilmedi')}</b></span><span><small>Takip no</small><b data-ship-track>${esc(state.tracking||'İsteğe bağlı')}</b></span></div>
      <div class="pb-ship-edit" hidden><label>Kargo firması<select data-ship-carrier-input>${['Yurtiçi Kargo','Aras Kargo','MNG Kargo','Sürat Kargo','PTT Kargo','UPS'].map(x=>`<option${state.carrier===x?' selected':''}>${x}</option>`).join('')}</select></label><label>Takip no <small>(isteğe bağlı)</small><input data-ship-track-input value="${esc(state.tracking||'')}"></label><div><button class="outline" type="button" data-ship-cancel>Vazgeç</button><button class="primary" type="button" data-ship-save>Kaydet</button></div></div></article>`);
    q('[data-edit-ship]',side).onclick=()=>q('.pb-ship-edit',side).hidden=false;
    q('[data-ship-cancel]',side).onclick=()=>q('.pb-ship-edit',side).hidden=true;
    q('[data-ship-save]',side).onclick=()=>{const carrier=q('[data-ship-carrier-input]',side).value,tracking=q('[data-ship-track-input]',side).value.trim();shipStore(order,{carrier,tracking});q('[data-ship-carrier]',side).textContent=carrier;q('[data-ship-track]',side).textContent=tracking||'İsteğe bağlı';q('.pb-ship-edit',side).hidden=true;toastSafe('Kargo bilgisi kaydedildi')};
  }
  if(side&&!q('.pb-order-timeline-final',side)){
    side.insertAdjacentHTML('beforeend',`<article class="card pb-order-timeline-final"><small>SÜREÇ</small><h3>Sipariş Geçmişi</h3><div class="pb-order-timeline"><div><i></i><span><b>Sipariş oluşturuldu</b><small>${esc(order.date||'')}</small></span></div><div><i></i><span><b>${esc(order.status||'Durum')}</b><small>Mevcut durum</small></span></div></div></article>`);
  }
  q('.order-detail-savebar',root)?.classList.add('pb-order-savebar-final');removeEditorGears();
}
if(typeof openOrderDetail==='function'&&!window.__pbFinalOrderWrap){
  window.__pbFinalOrderWrap=true;const base=openOrderDetail;
  openOrderDetail=function(order){const r=base(order);setTimeout(()=>enhanceOrderDetail(order),0);return r};
}

/* ---------- 3. MODERN ÖZEL MODÜLLER ---------- */
const MODERN_NAMES=new Set(['Varyant Sistemi','Ek Bilgiler','SEO+ Etiketleri','Kişisel Tedarikçiler','Risk Kriterleri']);
const MOD_KEY='parcanibul-modern-module-data-v1';
function modernData(name){
  const all=read(MOD_KEY,{});if(!all[name]){
    const p=moduleProfiles[name]||[['BAŞLIK','TÜR','SON GÜNCELLEME','DURUM'],[]];
    all[name]={cols:[...p[0]],rows:p[1].map(r=>[...r])};write(MOD_KEY,all)
  }return all[name]
}
function saveModern(name,data){const all=read(MOD_KEY,{});all[name]=data;write(MOD_KEY,all)}
function openModernRecord(name,index=null){
  const data=modernData(name),cols=data.cols,row=index===null?cols.map((c,i)=>i===cols.length-1?'Aktif':''):data.rows[index];
  q('#pb-modern-record')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="pb-modern-record"><div class="modal-box pb-modern-record-box"><div class="modal-head"><div><small>${esc(name.toLocaleUpperCase('tr-TR'))}</small><h2>${index===null?'Yeni kayıt':esc(row[0]||'Kayıt')}</h2></div><button type="button" data-mr-close>×</button></div><div class="pb-modern-record-grid">${cols.map((c,i)=>`<label>${esc(c)}${i===cols.length-1?`<select data-mr="${i}"><option${row[i]==='Aktif'?' selected':''}>Aktif</option><option${row[i]==='Pasif'?' selected':''}>Pasif</option></select>`:`<input data-mr="${i}" value="${esc(row[i])}">`}</label>`).join('')}</div><div class="modal-actions">${index===null?'':`<button class="danger-button" type="button" data-mr-delete>Sil</button>`}<button class="outline" type="button" data-mr-close>Vazgeç</button><button class="primary" type="button" data-mr-save>Kaydet</button></div></div></div>`);
  qa('[data-mr-close]').forEach(x=>x.onclick=()=>q('#pb-modern-record').remove());
  q('[data-mr-save]').onclick=()=>{const vals=cols.map((_,i)=>q(`[data-mr="${i}"]`).value);index===null?data.rows.unshift(vals):data.rows[index]=vals;saveModern(name,data);q('#pb-modern-record').remove();renderModernModule(name);toastSafe('Kayıt kaydedildi')};
  q('[data-mr-delete]')?.addEventListener('click',()=>{if(confirm('Bu kayıt silinsin mi?')){data.rows.splice(index,1);saveModern(name,data);q('#pb-modern-record').remove();renderModernModule(name)}});
}
function renderModernModule(name,button=null){
  const root=q('#module-page'),data=modernData(name),rows=data.rows,active=rows.filter(r=>String(r[r.length-1]).toLocaleLowerCase('tr-TR').includes('aktif')).length;
  if(typeof page==='function')page('module-page');
  root.innerHTML=`<div class="page-title pb-modern-module-head"><div><small>KATALOG / YÖNETİM</small><h1>${esc(name)}</h1><p>${esc(moduleDescriptions[name]||`${name} kayıtlarını modern tek ekrandan yönetin.`)}</p></div><button class="primary" type="button" data-mm-add>＋ Yeni Kayıt</button></div>
  <div class="pb-modern-module-kpis"><article><small>TOPLAM KAYIT</small><b>${rows.length}</b><span>Tüm kayıtlar</span></article><article><small>AKTİF</small><b>${active}</b><span>Yayında / kullanımda</span></article><article><small>PASİF</small><b>${rows.length-active}</b><span>Kapalı kayıtlar</span></article><article><small>SON DURUM</small><b>${rows.length?'Güncel':'Boş'}</b><span>Yerel panel verisi</span></article></div>
  <article class="card pb-modern-module-card"><div class="pb-modern-module-tools"><button class="outline" type="button">☷ Filtreler</button><label class="order-search">⌕<input data-mm-search placeholder="${esc(name)} içinde ara"></label><button type="button" class="pb-global-list-gear">⚙</button></div><div class="scroll"><table><thead><tr>${data.cols.map(c=>`<th>${esc(c)}</th>`).join('')}<th></th></tr></thead><tbody data-mm-body>${rows.map((r,i)=>`<tr data-mm-row="${i}">${r.map((v,ci)=>`<td>${ci===0?`<strong>${esc(v)}</strong>`:ci===r.length-1?`<span class="pb-state-pill ${/pasif|kapalı/i.test(v)?'off':'on'}">${esc(v)}</span>`:esc(v)}</td>`).join('')}<td><button class="more" type="button" data-mm-edit="${i}">⋯</button></td></tr>`).join('')}</tbody></table></div></article>`;
  q('[data-mm-add]').onclick=()=>openModernRecord(name,null);
  qa('[data-mm-edit]').forEach(b=>b.onclick=()=>openModernRecord(name,+b.dataset.mmEdit));
  q('[data-mm-search]').oninput=e=>qa('[data-mm-row]').forEach(tr=>tr.hidden=!tr.textContent.toLocaleLowerCase('tr-TR').includes(e.target.value.toLocaleLowerCase('tr-TR')));
  if(button){qa('.side-nav button').forEach(x=>x.classList.remove('active'));button.classList.add('active');button.closest('.nav-group')?.classList.add('open')}
  setTimeout(normalizeGear,0);
}

/* ---------- 4. KULLANICILAR: ROL + YETKİ + ŞİFRE AYNI EKRANDA ---------- */
function userPerms(u){return u.permissions||panelRoles[u.role]||{}}
function renderFinalUsers(){
  const root=q('#module-page');if(typeof page==='function')page('module-page');
  root.innerHTML=`<div class="page-title"><div><small>AYARLAR</small><h1>Panel Kullanıcıları</h1><p>Rol, modül yetkileri ve şifre işlemlerini kullanıcı satırından yönetin.</p></div><button class="primary" type="button" data-fu-add>＋ Kullanıcı Ekle</button></div>
  <article class="card pb-final-users"><div class="pb-final-user-toolbar"><label class="order-search">⌕<input data-fu-search placeholder="Ad, kullanıcı adı veya e-posta ara"></label><button type="button" class="pb-global-list-gear">⚙</button></div><div class="scroll"><table><thead><tr><th>KULLANICI</th><th>E-POSTA</th><th>ROL</th><th>YETKİLER</th><th>DURUM</th><th>ŞİFRE</th><th></th></tr></thead><tbody data-fu-body>${panelUsers.map((u,i)=>`<tr data-fu="${i}"><td><strong>${esc(u.name)}</strong><small>@${esc(u.username)}</small></td><td>${esc(u.email)}</td><td><select class="pb-user-role">${Object.keys(panelRoles).map(r=>`<option${r===u.role?' selected':''}>${esc(r)}</option>`).join('')}</select></td><td><button class="outline pb-user-perm-btn" type="button">☑ Yetkileri seç</button></td><td><label class="pb-final-switch"><input class="pb-user-active" type="checkbox"${u.active?' checked':''}><span></span><b>${u.active?'Aktif':'Pasif'}</b></label></td><td><button class="outline pb-user-pass" type="button">🔑 Şifre değiştir</button></td><td><button class="more danger pb-user-delete" type="button">⌫</button></td></tr><tr class="pb-user-perm-row" data-perm-row="${i}" hidden><td colspan="7"><div class="pb-user-inline-perms"><div><b>${esc(u.name)} · Özel Yetkiler</b><small>İşaretlenen yetkiler bu kullanıcıya özel saklanır.</small></div><div class="pb-user-perm-grid">${rbacModules.map(m=>`<fieldset><legend>${esc(m)}</legend>${rbacActions.map(a=>`<label><input type="checkbox" data-user-module="${esc(m)}" data-user-action="${esc(a)}"${(userPerms(u)[m]||[]).includes(a)?' checked':''}> ${esc(a)}</label>`).join('')}</fieldset>`).join('')}</div><div class="pb-user-perm-actions"><button class="outline" type="button" data-perm-role-default="${i}">Rol varsayılanını yükle</button><button class="primary" type="button" data-perm-save="${i}">Yetkileri kaydet</button></div></div></td></tr>`).join('')}</tbody></table></div></article>`;
  q('[data-fu-search]').oninput=e=>qa('[data-fu]').forEach(tr=>{tr.hidden=!tr.textContent.toLocaleLowerCase('tr-TR').includes(e.target.value.toLocaleLowerCase('tr-TR'));const pr=q(`[data-perm-row="${tr.dataset.fu}"]`);if(pr&&tr.hidden)pr.hidden=true});
  qa('[data-fu]').forEach(tr=>{
    const i=+tr.dataset.fu,u=panelUsers[i];
    q('.pb-user-role',tr).onchange=e=>{u.role=e.target.value;delete u.permissions;saveRbac();renderFinalUsers();toastSafe('Rol güncellendi')};
    q('.pb-user-active',tr).onchange=e=>{u.active=e.target.checked;saveRbac();q('.pb-final-switch b',tr).textContent=u.active?'Aktif':'Pasif'};
    q('.pb-user-perm-btn',tr).onclick=()=>{const pr=q(`[data-perm-row="${i}"]`);pr.hidden=!pr.hidden};
    q('.pb-user-pass',tr).onclick=()=>openPanelUserPassword(i);
    q('.pb-user-delete',tr).onclick=()=>{if(confirm(`${u.name} silinsin mi?`)){panelUsers.splice(i,1);saveRbac();renderFinalUsers()}};
  });
  qa('[data-perm-save]').forEach(b=>b.onclick=()=>{const i=+b.dataset.permSave,row=q(`[data-perm-row="${i}"]`),perms={};rbacModules.forEach(m=>{perms[m]=qa(`input[data-user-module="${CSS.escape(m)}"]:checked`,row).map(x=>x.dataset.userAction)});panelUsers[i].permissions=perms;saveRbac();toastSafe('Kullanıcı yetkileri kaydedildi')});
  qa('[data-perm-role-default]').forEach(b=>b.onclick=()=>{const i=+b.dataset.permRoleDefault;panelUsers[i].permissions=structuredClone(panelRoles[panelUsers[i].role]||{});saveRbac();renderFinalUsers()});
  q('[data-fu-add]').onclick=()=>openFinalUserAdd();
  setTimeout(normalizeGear,0);
}
function openPanelUserPassword(i){
  const u=panelUsers[i];q('#pb-panel-pass-modal')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="pb-panel-pass-modal"><div class="modal-box pb-password-box"><div class="modal-head"><div><small>PANEL KULLANICISI</small><h2>${esc(u.name)} · Şifre</h2></div><button type="button" data-pass-close>×</button></div><label>Yeni şifre<input type="password" data-panel-pass-new minlength="6" placeholder="En az 6 karakter"></label><label>Yeni şifre tekrar<input type="password" data-panel-pass-confirm minlength="6"></label><div class="modal-actions"><button class="outline" type="button" data-pass-close>Vazgeç</button><button class="primary" type="button" data-panel-pass-save>Şifreyi güncelle</button></div></div></div>`);
  qa('[data-pass-close]').forEach(x=>x.onclick=()=>q('#pb-panel-pass-modal').remove());
  q('[data-panel-pass-save]').onclick=()=>{const a=q('[data-panel-pass-new]').value,b=q('[data-panel-pass-confirm]').value;if(a.length<6)return toastSafe('Şifre en az 6 karakter olmalı');if(a!==b)return toastSafe('Şifreler eşleşmiyor');u.password=a;saveRbac();q('#pb-panel-pass-modal').remove();toastSafe('Panel kullanıcı şifresi güncellendi')};
}
function openFinalUserAdd(){
  q('#pb-final-user-add')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="modal open" id="pb-final-user-add"><div class="modal-box pb-password-box"><div class="modal-head"><div><small>PANEL KULLANICISI</small><h2>Yeni kullanıcı</h2></div><button type="button" data-fua-close>×</button></div><div class="pb-modern-record-grid"><label>Ad Soyad<input data-fua-name></label><label>Kullanıcı adı<input data-fua-user></label><label>E-posta<input data-fua-email type="email"></label><label>Rol<select data-fua-role>${Object.keys(panelRoles).map(r=>`<option>${esc(r)}</option>`).join('')}</select></label><label>Şifre<input data-fua-pass type="password" minlength="6"></label></div><div class="modal-actions"><button class="outline" data-fua-close>Vazgeç</button><button class="primary" data-fua-save>Kullanıcıyı kaydet</button></div></div></div>`);
  qa('[data-fua-close]').forEach(x=>x.onclick=()=>q('#pb-final-user-add').remove());
  q('[data-fua-save]').onclick=()=>{const name=q('[data-fua-name]').value.trim(),username=q('[data-fua-user]').value.trim(),email=q('[data-fua-email]').value.trim(),password=q('[data-fua-pass]').value;if(!name||!username||!email||password.length<6)return toastSafe('Alanları ve en az 6 karakter şifreyi doldurun');panelUsers.push({name,username,email,password,role:q('[data-fua-role]').value,active:true});saveRbac();q('#pb-final-user-add').remove();renderFinalUsers()};
}
window.pbOpenPanelPasswordModal=function(){
  const idx=Math.max(0,panelUsers.findIndex(u=>u.role===activePanelRole));
  openPanelUserPassword(idx);
};

/* ---------- 5. ÜYE DETAYINA YÖNETİCİDEN ŞİFRE DEĞİŞTİRME ---------- */
function enhanceMemberDetail(){
  const root=q('.pb-member-detail');if(!root)return;
  root.classList.add('pb-member-detail-final');
  qa('.pb-detail-gear',root).forEach(x=>x.remove());
  const aside=q('aside',root);if(!aside||q('.pb-member-security-card',aside))return;
  aside.insertAdjacentHTML('afterbegin',`<article class="card pb-side-card pb-member-security-card"><h3>HESAP GÜVENLİĞİ</h3><p>Müşteri aradığında şifresini buradan yenileyebilirsiniz.</p><button class="outline" type="button" data-customer-pass>🔑 Müşteri şifresini değiştir</button><button class="outline" type="button" data-customer-temp>✦ Geçici şifre oluştur</button></article>`);
  function update(pass){
    const email=q('#md-email',root)?.value.trim(),name=(q('#md-first',root)?.value+' '+q('#md-last',root)?.value).trim(),phone=q('#md-phone',root)?.value||'';
    if(!email)return toastSafe('Müşteri e-postası yok');
    const list=read('parcanibul-members',[]);let m=list.find(x=>String(x.email).toLowerCase()===email.toLowerCase());
    if(!m){m={id:'U'+Date.now(),name,email,phone,password:pass,createdAt:new Date().toLocaleString('tr-TR')};list.unshift(m)}else m.password=pass;
    write('parcanibul-members',list);toastSafe('Müşteri şifresi güncellendi')
  }
  q('[data-customer-pass]',aside).onclick=()=>{const a=prompt('Yeni müşteri şifresi (en az 6 karakter)');if(a===null)return;if(a.length<6)return toastSafe('En az 6 karakter girin');update(a)};
  q('[data-customer-temp]',aside).onclick=()=>{const p='PB'+Math.random().toString(36).slice(2,8).toUpperCase();update(p);alert(`Geçici müşteri şifresi: ${p}`)};
}

/* ---------- 6. OPENMODULE FINAL ROUTE ---------- */
if(typeof openModule==='function'&&!window.__pbFinalOpenModuleWrap){
  window.__pbFinalOpenModuleWrap=true;const baseOpen=openModule;
  openModule=function(name,button){
    if(MODERN_NAMES.has(name)){renderModernModule(name,button);return}
    if(name==='Kullanıcılar'){sessionStorage.setItem('parcanibul-rbac-view','users');const bc=q('.breadcrumb');if(bc)bc.textContent='Kullanıcılar';renderFinalUsers();if(button){qa('.side-nav button').forEach(x=>x.classList.remove('active'));button.classList.add('active');button.closest('.nav-group')?.classList.add('open')}return}
    const r=baseOpen(name,button);setTimeout(()=>{normalizeGear();enhanceMemberDetail()},0);return r
  };
}

/* ---------- 7. SAYFA GEÇİŞİ / GENEL AYAR <-> ÖDEME KESİN DÖNÜŞ ---------- */
document.addEventListener('click',e=>{
  const nav=e.target.closest('.side-nav button,[data-page-link]');
  if(nav)setTimeout(()=>{normalizeGear();enhanceMemberDetail()},70);
  if(e.target.closest('.pb-member-name,.pb-member-more,#pb-idea-member-actions [data-ma]'))setTimeout(enhanceMemberDetail,80);
},true);

/* İlk açılış */
setTimeout(()=>{normalizeGear();enhanceMemberDetail();removeEditorGears()},0);
})();
