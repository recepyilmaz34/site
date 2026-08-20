const formButton = document.querySelector('.primary-button');
const selects = document.querySelectorAll('.finder-card select');
const search = document.querySelector('.search-box input');
const cartButton = document.querySelector('.cart-button');
const cartDrawer = document.querySelector('.cart-drawer');
const backdrop = document.querySelector('.drawer-backdrop');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-button b');
const cartTotal = document.querySelector('.cart-total');
const checkoutButton = document.querySelector('.checkout-button');
const accountButton = document.querySelector('.icon-button[aria-label="Hesabım"]');
const cartKey = 'parcanibul-cart';
const cart = (()=>{try{return JSON.parse(localStorage.getItem(cartKey)||'[]')}catch{return[]}})();
const modelOptions = { Renault: ['Clio', 'Megane', 'Symbol', 'Captur', 'Kadjar', 'Kangoo'], Dacia: ['Duster', 'Sandero', 'Logan', 'Jogger', 'Spring', 'Lodgy'] };
const priceOf = text => Number(String(text).replaceAll('.', '').replace(',', '.').replace(/[^0-9.]/g, '')) || 0;
const money = value => `${value.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL`;
const saveCart=()=>localStorage.setItem(cartKey,JSON.stringify(cart));

selects[0]?.addEventListener('change', () => { const models = modelOptions[selects[0].value] || []; selects[1].disabled = !models.length; selects[1].innerHTML = models.length ? `<option>Model seçin</option>${models.map(model => `<option>${model}</option>`).join('')}` : '<option>Önce marka seçin</option>'; });
formButton?.addEventListener('click', () => { const ready = [...selects].every(select => select.selectedIndex > 0); if(!ready){formButton.textContent='Lütfen araç bilgilerini seçin';setTimeout(()=>formButton.innerHTML='Parçaları görüntüle <span>→</span>',1200);return;} const brand=selects[0].value,model=selects[1].value,year=selects[2]?.value||''; window.location.href=`products.html?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}&year=${encodeURIComponent(year)}`; });
search?.closest('form')?.addEventListener('submit', event => { event.preventDefault(); window.location.href = `products.html?query=${encodeURIComponent(search.value.trim())}`; });
document.querySelector('.header-search')?.addEventListener('submit', event => { event.preventDefault(); const query = event.currentTarget.querySelector('input').value.trim(); window.location.href = `products.html?query=${encodeURIComponent(query)}`; });
accountButton?.addEventListener('click',()=>window.location.href='account.html');

function openCart() { if(!cartDrawer)return window.location.href='cart.html'; cartDrawer.classList.add('is-open'); backdrop?.classList.add('is-open'); cartDrawer.setAttribute('aria-hidden', 'false'); }
function closeDrawer() { cartDrawer?.classList.remove('is-open'); backdrop?.classList.remove('is-open'); cartDrawer?.setAttribute('aria-hidden', 'true'); }
function renderCart() { const quantity = cart.reduce((total, item) => total + Number(item.quantity||0), 0); const total = cart.reduce((sum, item) => sum + Number(item.price||0) * Number(item.quantity||0), 0); if(cartCount)cartCount.textContent = quantity; if(cartTotal)cartTotal.textContent = money(total); if(checkoutButton)checkoutButton.disabled = !cart.length; if(cartItems)cartItems.innerHTML = cart.length ? cart.map(item => `<article class="cart-item"><div class="cart-item-icon">${item.icon||'▣'}</div><div><small>${item.code||''}</small><strong>${item.name||item.product||''}</strong><span>${money(Number(item.price||0))} · Adet: ${item.quantity}</span></div><button class="remove-item" data-name="${(item.name||item.product||'').replaceAll('"','&quot;')}" aria-label="Ürünü çıkar">×</button></article>`).join('') : '<div class="empty-cart"><span><svg class="ui-icon"><use href="#cart" /></svg></span><strong>Sepetiniz henüz boş</strong><p>Beğendiğiniz ürünleri sepete ekleyin.</p></div>'; }

document.querySelectorAll('.add-cart').forEach((button,index) => { button.addEventListener('click', () => { const card = button.closest('.product-card'); const name = card.querySelector('h3').textContent; const code = card.querySelector('small').textContent; const price = priceOf(card.querySelector('.product-info strong').textContent); const icon = card.querySelector('.product-art')?.innerHTML||'▣'; const existing = cart.find(item => (item.name||item.product) === name); if (existing) existing.quantity += 1; else cart.push({ name, product:name, code, price, icon, image:index, quantity: 1, desi:1 }); saveCart(); renderCart(); button.textContent = 'Sepete eklendi ✓'; setTimeout(() => { button.innerHTML = 'Sepete ekle <span>＋</span>'; }, 1300); }); });
cartButton?.addEventListener('click', openCart); closeCart?.addEventListener('click', closeDrawer); backdrop?.addEventListener('click', closeDrawer); cartItems?.addEventListener('click', event => { const button = event.target.closest('.remove-item'); if (!button) return; const index = cart.findIndex(item => (item.name||item.product) === button.dataset.name); if (index >= 0) cart.splice(index, 1); saveCart(); renderCart(); });
checkoutButton?.addEventListener('click',()=>{if(cart.length)window.location.href='checkout-address.html'});
renderCart();

document.querySelectorAll('.brand-tab').forEach(tab => { tab.addEventListener('click', () => { document.querySelectorAll('.brand-tab').forEach(button => { const active = button === tab; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); }); document.querySelectorAll('[data-model-list]').forEach(list => list.classList.toggle('is-hidden', list.dataset.modelList !== tab.dataset.brand)); }); });
document.querySelectorAll('.model-grid button').forEach(modelButton => { modelButton.addEventListener('click', () => { const brand = modelButton.closest('[data-model-list]').dataset.modelList; const brandName = brand === 'renault' ? 'Renault' : 'Dacia'; const modelName = modelButton.textContent.trim(); window.location.href = `products.html?brand=${encodeURIComponent(brandName)}&model=${encodeURIComponent(modelName)}`; }); });

// Açıkta kalan üst menü bağlantılarını gerçek sayfalara yönlendir.
document.querySelectorAll('.sub-nav a').forEach(a=>{const t=a.textContent.trim().toLocaleLowerCase('tr-TR');if(t.includes('sipariş takibi'))a.href='account.html#orders';if(t.includes('banka hesap'))a.href='account.html#overview';if(t.includes('kampanyalar'))a.href='#campaign';});
window.addEventListener('storage',e=>{if(e.key===cartKey){const latest=JSON.parse(e.newValue||'[]');cart.splice(0,cart.length,...latest);renderCart();}});