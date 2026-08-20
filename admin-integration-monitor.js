/* Parçanı Bul - XML entegrasyon değişiklik merkezi */
(() => {
  'use strict';
  const CONFIG='parcanibul-integration-config';
  const SNAPSHOT='parcanibul-integration-snapshot';
  const CHANGES='parcanibul-integration-changes';
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
  const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let timer=null;

  function config(){return {...{url:'',interval:60,enabled:false,autoStock:true,autoNew:false,autoPrice:false},...read(CONFIG,{})}}
  function notify(msg){if(typeof window.toast==='function')window.toast(msg);else console.log(msg)}
  function parseXml(text){
    const doc=new DOMParser().parseFromString(text,'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('XML okunamadı');
    const candidates=[...doc.querySelectorAll('urun,product,item,URUN,PRODUCT,ITEM')];
    return candidates.map((node,i)=>{
      const val=(...names)=>{for(const n of names){const e=node.querySelector(n);if(e?.textContent?.trim())return e.textContent.trim()}return ''};
      return {
        code:val('stok_kodu','stokkodu','stockcode','code','kod','sku','STOK_KODU','KOD')||`XML-${i+1}`,
        name:val('urun_adi','urunadi','productname','name','ad','ADI','URUN_ADI')||'Ürün',
        stock:Number(val('stok','stock','quantity','adet','STOK','MIKTAR')||0),
        price:Number(String(val('fiyat','price','satisfiyati','FİYAT','PRICE')||0).replace('.','').replace(',','.'))||0,
        brand:val('marka','brand','MARKA')||'',
        category:val('kategori','category','KATEGORI')||''
      };
    });
  }
  function compare(next){
    const prev=read(SNAPSHOT,[]),byCode=new Map(prev.map(x=>[String(x.code),x])),changes=read(CHANGES,[]),now=new Date().toLocaleString('tr-TR');
    next.forEach(n=>{
      const p=byCode.get(String(n.code));
      if(!p)changes.unshift({id:Date.now()+Math.random(),type:'Yeni Ürün',code:n.code,name:n.name,old:'-',new:'Eklendi',date:now,status:'Bekliyor'});
      else {
        if(Number(p.stock)!==Number(n.stock))changes.unshift({id:Date.now()+Math.random(),type:Number(n.stock)<=0?'Stok Kapandı':Number(p.stock)<=0?'Stok Açıldı':'Stok Değişti',code:n.code,name:n.name,old:p.stock,new:n.stock,date:now,status:'Bekliyor'});
        if(Number(p.price)!==Number(n.price))changes.unshift({id:Date.now()+Math.random(),type:'Fiyat Değişti',code:n.code,name:n.name,old:p.price,new:n.price,date:now,status:'Bekliyor'});
      }
    });
    write(SNAPSHOT,next);write(CHANGES,changes.slice(0,500));
    return changes.filter(x=>x.date===now).length;
  }
  async function checkNow(){
    const c=config();if(!c.url)return notify('Önce XML bağlantısını kaydedin');
    const status=$('#integration-monitor-status');if(status)status.textContent='Kontrol ediliyor…';
    try{
      const res=await fetch(c.url,{cache:'no-store'});if(!res.ok)throw new Error(`HTTP ${res.status}`);
      const list=parseXml(await res.text()),count=compare(list);
      localStorage.setItem('parcanibul-integration-last-check',new Date().toLocaleString('tr-TR'));
      if(status)status.textContent=`Bağlantı başarılı · ${list.length} ürün · ${count} değişiklik`;
      renderChanges();notify(count?`${count} entegrasyon değişikliği bulundu`:'Yeni değişiklik yok');
    }catch(err){
      if(status)status.textContent=`Bağlantı hatası: ${err.message}. Tarayıcı CORS engeli olabilir; canlı sistemde sunucu üzerinden bağlanacağız.`;
    }
  }
  function schedule(){clearInterval(timer);const c=config();if(c.enabled&&c.url){timer=setInterval(checkNow,Math.max(30,Number(c.interval)||60)*1000)}}
  function renderChanges(){
    const body=$('#integration-change-body');if(!body)return;const list=read(CHANGES,[]);
    body.innerHTML=list.length?list.map(x=>`<tr><td><b>${esc(x.type)}</b></td><td>${esc(x.code)}</td><td>${esc(x.name)}</td><td>${esc(x.old)}</td><td>${esc(x.new)}</td><td>${esc(x.date)}</td><td>${esc(x.status)}</td><td><button class="outline" data-approve-change="${x.id}">Onayla</button> <button class="outline" data-ignore-change="${x.id}">Yoksay</button></td></tr>`).join(''):'<tr><td colspan="8">Henüz entegrasyon değişikliği yok.</td></tr>';
  }
  function renderPanel(){
    const page=$('#module-page');if(!page)return;const title=$('#module-title');if(title)title.textContent='Entegrasyonlar';
    const section=$('#module-section');if(section)section.textContent='ENTEGRASYONLAR';
    const desc=$('#module-description');if(desc)desc.textContent='Akbay Renault XML bağlantısını, stok/fiyat/yeni ürün değişikliklerini ve onay kuyruğunu yönetin.';
    const c=config(),card=page.querySelector('.table-card')||page.querySelector('.card'),toolbar=page.querySelector('.toolbar');
    if(toolbar)toolbar.innerHTML='<button class="primary" id="integration-check-now">↻ Şimdi kontrol et</button><button class="outline" id="integration-clear-changes">Bildirimleri temizle</button>';
    if(card)card.innerHTML=`<div style="padding:20px;display:grid;gap:18px"><div class="editor-fields" style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px"><label>XML bağlantısı<input id="integration-url" value="${esc(c.url)}" placeholder="https://.../urunler.xml"></label><label>Kontrol aralığı<select id="integration-interval"><option value="30" ${c.interval==30?'selected':''}>30 saniye</option><option value="60" ${c.interval==60?'selected':''}>1 dakika</option><option value="300" ${c.interval==300?'selected':''}>5 dakika</option><option value="900" ${c.interval==900?'selected':''}>15 dakika</option></select></label><label>Otomatik kontrol<select id="integration-enabled"><option value="0" ${!c.enabled?'selected':''}>Kapalı</option><option value="1" ${c.enabled?'selected':''}>Açık</option></select></label></div><div style="display:flex;gap:18px;flex-wrap:wrap"><label><input type="checkbox" id="integration-auto-stock" ${c.autoStock?'checked':''}> Stok aç/kapat otomatik uygula</label><label><input type="checkbox" id="integration-auto-new" ${c.autoNew?'checked':''}> Yeni ürünü otomatik ekle</label><label><input type="checkbox" id="integration-auto-price" ${c.autoPrice?'checked':''}> Fiyat değişimini otomatik uygula</label><button class="primary" id="integration-save">Kaydet</button></div><div id="integration-monitor-status">Son kontrol: ${esc(localStorage.getItem('parcanibul-integration-last-check')||'Henüz yapılmadı')}</div></div><div class="scroll"><table><thead><tr><th>DEĞİŞİKLİK</th><th>KOD</th><th>ÜRÜN</th><th>ESKİ</th><th>YENİ</th><th>TARİH</th><th>DURUM</th><th>İŞLEM</th></tr></thead><tbody id="integration-change-body"></tbody></table></div>`;
    renderChanges();
    $('#integration-save')?.addEventListener('click',()=>{write(CONFIG,{url:$('#integration-url').value.trim(),interval:Number($('#integration-interval').value),enabled:$('#integration-enabled').value==='1',autoStock:$('#integration-auto-stock').checked,autoNew:$('#integration-auto-new').checked,autoPrice:$('#integration-auto-price').checked});schedule();notify('Entegrasyon ayarları kaydedildi')});
    $('#integration-check-now')?.addEventListener('click',checkNow);
    $('#integration-clear-changes')?.addEventListener('click',()=>{if(confirm('Entegrasyon bildirimleri temizlensin mi?')){write(CHANGES,[]);renderChanges()}});
  }
  document.addEventListener('click',e=>{
    const module=e.target.closest('[data-module="Entegrasyonlar"]');if(module)setTimeout(renderPanel,30);
    const approve=e.target.closest('[data-approve-change]'),ignore=e.target.closest('[data-ignore-change]');
    if(approve||ignore){const id=Number((approve||ignore).dataset[approve?'approveChange':'ignoreChange']),list=read(CHANGES,[]),item=list.find(x=>Number(x.id)===id);if(item)item.status=approve?'Onaylandı':'Yoksayıldı';write(CHANGES,list);renderChanges()}
  });
  schedule();
})();