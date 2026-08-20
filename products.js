const params = new URLSearchParams(window.location.search);
const requestedBrand = params.get('brand');
const requestedModel = params.get('model');
const categoryBrand = params.get('categoryBrand');
const brand = requestedBrand || categoryBrand || 'Renault';
const model = requestedModel || '';
const initialQuery = params.get('query') || '';
const initialCategory = params.get('category') || '';
const cartKey = 'parcanibul-cart';
const productStoreKey = 'parcanibul-products';
const brandName = document.querySelector('#brand-name');
const modelName = document.querySelector('#model-name');
const modelCrumb = document.querySelector('#model-crumb');
if (brandName) brandName.textContent = brand;
if (modelName) modelName.textContent = model || 'Yedek Parça';
if (modelCrumb) modelCrumb.textContent = model ? `${brand} ${model}` : `${brand} Yedek Parça`;

const fallbackProducts = [
  {name:'Clio 1.5 dCi 5W-30 Tam Sentetik Motor Yağı 4 Litre',brand:'Renault',models:['Clio','Megane','Kangoo','Captur'],category:'Motor & Bakım',maker:'CASTROL',code:'15F67A',price:1249.90,art:'▐',stock:99,active:true,id:'r1'},
  {name:'Clio Megane Dizel Motor Uyumlu Hava Filtresi',brand:'Renault',models:['Clio','Megane'],category:'Motor & Bakım',maker:'BOSCH',code:'F026400',price:329.90,art:'▤',stock:99,active:true,id:'r2'},
  {name:'Megane Ön Fren Balata Takımı Sensörlü Uyumlu Set',brand:'Renault',models:['Megane','Captur'],category:'Fren Sistemi',maker:'FERODO',code:'FDB1849',price:749.90,art:'◉',stock:99,active:true,id:'r3'},
  {name:'Clio 1.2 16V Benzinli Motor Buji Takımı 4 Adet',brand:'Renault',models:['Clio','Symbol'],category:'Elektrik & Aydınlatma',maker:'NGK',code:'96358',price:599.90,art:'ϟ',stock:99,active:true,id:'r4'},
  {name:'Duster Sandero 5W-30 Motor Yağı 4 Litre',brand:'Dacia',models:['Duster','Sandero','Logan','Jogger'],category:'Motor & Bakım',maker:'ELF',code:'D-5W30',price:1190,art:'▐',stock:75,active:true,id:'d1'},
  {name:'Duster Ön Fren Balata Takımı',brand:'Dacia',models:['Duster'],category:'Fren Sistemi',maker:'TRW',code:'D-FREN-01',price:865,art:'◉',stock:43,active:true,id:'d2'},
  {name:'Sandero Logan Hava Filtresi',brand:'Dacia',models:['Sandero','Logan'],category:'Motor & Bakım',maker:'MANN',code:'D-HAVA-02',price:285,art:'▤',stock:61,active:true,id:'d3'},
  {name:'Jogger Arka Amortisör',brand:'Dacia',models:['Jogger'],category:'Süspansiyon',maker:'MONROE',code:'D-AMOR-03',price:1890,art:'⌁',stock:18,active:true,id:'d4'}
];
const formatPrice = value => `${Number(value || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL`;
const inferVehicleBrand = item => {
  if (item.vehicleBrand) return item.vehicleBrand;
  const text = `${item.name||''} ${item.category||''} ${item.brand||''}`.toLocaleLowerCase('tr-TR');
  if (/dacia|duster|sandero|logan|jogger|spring|lodgy|dokker/.test(text)) return 'Dacia';
  if (/renault|clio|megane|symbol|captur|kadjar|kangoo|master|trafic|talisman/.test(text)) return 'Renault';
  return item.vehicleBrand || 'Renault';
};
const inferModels = item => {
  if (Array.isArray(item.models) && item.models.length) return item.models;
  if (Array.isArray(item.vehicleModels) && item.vehicleModels.length) return item.vehicleModels;
  const all=['Clio','Megane','Symbol','Captur','Kadjar','Kangoo','Master','Trafic','Talisman','Duster','Sandero','Logan','Jogger','Spring','Lodgy','Dokker'];
  return all.filter(m=>new RegExp(`\\b${m}\\b`,'i').test(item.name||''));
};
const normalizeManaged = (item,index) => ({
  name:item.name||'Ürün', vehicleBrand:inferVehicleBrand(item), models:inferModels(item),
  category:item.category||'Diğer', maker:item.brand||item.maker||'MARKASIZ', code:item.code||item.id||'',
  price:Number(item.price||0), art:item.art||'▣', stock:Number(item.stock??0), active:item.active!==false,
  archived:item.archived===true, id:item.id||index
});
const readManagedProducts = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(productStoreKey) || '[]');
    if (!Array.isArray(stored) || !stored.length) return fallbackProducts;
    return stored.map(normalizeManaged).filter(item=>item.active && !item.archived);
  } catch { return fallbackProducts; }
};
let products = readManagedProducts();
const productGrid = document.querySelector('#product-grid');
const searchInputs = [...document.querySelectorAll('.site-search-input')];
const readCart = () => { try { return JSON.parse(localStorage.getItem(cartKey) || '[]'); } catch { return []; } };
const saveCart = cart => localStorage.setItem(cartKey, JSON.stringify(cart));
const updateCartBadge = () => { const b=document.querySelector('.listing-cart b'); if(b)b.textContent = readCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0); };

function matchesVehicle(item){
  if (item.vehicleBrand && item.vehicleBrand !== brand) return false;
  if (model && item.models?.length && !item.models.some(m=>m.toLocaleLowerCase('tr-TR')===model.toLocaleLowerCase('tr-TR'))) return false;
  return true;
}
function renderProducts(list) {
  productGrid.innerHTML = list.length ? list.map((item,index) => {
    const fullName = item.name;
    const codeText = `${item.maker} · KOD: ${item.code}`;
    const price = formatPrice(item.price);
    const url = `product-detail.html?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}&product=${encodeURIComponent(fullName)}&code=${encodeURIComponent(codeText)}&price=${encodeURIComponent(price)}&art=${encodeURIComponent(item.art)}`;
    const unavailable = !item.active || Number(item.stock) <= 0;
    return `<article class="card" data-id="${item.id}" data-name="${fullName.replaceAll('"','&quot;')}" data-code="${codeText.replaceAll('"','&quot;')}" data-price="${price}" data-image="${index}" data-stock="${Number(item.stock)}"><a class="product-link" href="${url}"><div class="art photo photo-${index % 6}"></div><div class="info"><small>${codeText}</small><h3 title="${fullName}">${fullName}</h3><span class="stock-note">${item.vehicleBrand}${item.models?.length?' · '+item.models.join(', '):''}</span><strong>${price}</strong>${unavailable ? '<span class="stock-warning">Stokta yok</span>' : `<span class="stock-note">Stok: ${Number(item.stock)}</span>`}</div></a><div class="card-actions"><div class="card-quantity"><button type="button" data-action="minus">−</button><b>1</b><button type="button" data-action="plus">+</button></div><button class="quick-add" type="button" ${unavailable ? 'disabled' : ''}>${unavailable ? 'Stokta yok' : 'Sepete ekle'}</button></div></article>`;
  }).join('') : '<p class="no-results">Bu araç/kategori için eşleşen ürün bulunamadı.</p>';
}
function filterProducts(value = '') {
  const query = value.trim().toLocaleLowerCase('tr-TR');
  const category = document.querySelector('aside a.active[data-category]')?.dataset.category || initialCategory;
  const filtered = products.filter(item => matchesVehicle(item) && (!category || item.category===category) && `${item.name} ${item.code} ${item.maker} ${item.category} ${item.vehicleBrand} ${(item.models||[]).join(' ')}`.toLocaleLowerCase('tr-TR').includes(query));
  renderProducts(filtered);
  const rc=document.querySelector('#result-count'); if(rc)rc.textContent = `${filtered.length} ürün listeleniyor`;
}

function setupBrandAndCategoryNavigation(){
  const aside=document.querySelector('main aside'); if(!aside)return;
  const categoryCounts={}; products.filter(matchesVehicle).forEach(p=>categoryCounts[p.category]=(categoryCounts[p.category]||0)+1);
  const categories=Object.keys(categoryCounts);
  aside.innerHTML=`<h2>${brand} Yedek Parça</h2><div style="display:grid;gap:8px;margin-bottom:16px"><a href="products.html?categoryBrand=Renault" class="${brand==='Renault'?'active':''}">Renault Yedek Parça</a><a href="products.html?categoryBrand=Dacia" class="${brand==='Dacia'?'active':''}">Dacia Yedek Parça</a></div><h2>Parça Kategorileri</h2><a href="#" data-category="" class="${!initialCategory?'active':''}">Tüm ürünler <b>${products.filter(matchesVehicle).length}</b></a>${categories.map(c=>`<a href="#" data-category="${c.replaceAll('"','&quot;')}" class="${initialCategory===c?'active':''}">${c} <b>${categoryCounts[c]}</b></a>`).join('')}`;
  aside.addEventListener('click',e=>{const a=e.target.closest('[data-category]');if(!a)return;e.preventDefault();aside.querySelectorAll('[data-category]').forEach(x=>x.classList.toggle('active',x===a));filterProducts(searchInputs[0]?.value||'')});
}

searchInputs.forEach(input => input.addEventListener('input', event => { const value = event.target.value; searchInputs.forEach(other => { if (other !== event.target) other.value = value; }); filterProducts(value); }));
document.querySelectorAll('form[role="search"]').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); filterProducts(form.querySelector('.site-search-input').value); }));
document.querySelectorAll('[data-search]').forEach(button => button.addEventListener('click', () => { searchInputs.forEach(input => { input.value = button.dataset.search; }); filterProducts(button.dataset.search); productGrid.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
productGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-action], .quick-add'); if (!button) return;
  const card = button.closest('.card'), q=card.querySelector('.card-quantity b'); let quantity=Number(q.textContent);
  if (button.dataset.action==='minus') quantity=Math.max(1,quantity-1);
  if (button.dataset.action==='plus') quantity=Math.min(Number(card.dataset.stock)||1,quantity+1);
  if (button.dataset.action) q.textContent=quantity;
  if (button.classList.contains('quick-add')&&!button.disabled){const cart=readCart(),existing=cart.find(i=>i.productId===card.dataset.id);if(existing)existing.quantity=Math.min(Number(card.dataset.stock),existing.quantity+quantity);else cart.push({product:card.dataset.name,code:card.dataset.code,price:card.dataset.price,image:Number(card.dataset.image),productId:card.dataset.id,quantity,desi:1,vehicleBrand:brand,vehicleModel:model});saveCart(cart);updateCartBadge();button.textContent=`${quantity} adet eklendi ✓`;setTimeout(()=>button.textContent='Sepete ekle',1400)}
});
document.querySelector('.listing-cart')?.addEventListener('click',()=>location.href='cart.html');
document.querySelector('.header-actions a[href="#login"]')?.setAttribute('href','account.html');
document.querySelector('.header-actions a[href="#favorites"]')?.setAttribute('href','account.html#favorites');
setupBrandAndCategoryNavigation(); updateCartBadge();
window.addEventListener('storage',event=>{updateCartBadge();if(event.key===productStoreKey){products=readManagedProducts();setupBrandAndCategoryNavigation();filterProducts(searchInputs[0]?.value||'')}});
if(initialQuery){searchInputs.forEach(i=>i.value=initialQuery);filterProducts(initialQuery)}else filterProducts('');