const params = new URLSearchParams(window.location.search);
const brand = params.get('brand') || 'Renault';
const model = params.get('model') || 'Clio';
const product = params.get('product') || `${brand} ${model} Motor Yağı 5W-30 4L`;
const code = params.get('code') || 'CASTROL · KOD: 15F67A';
const price = params.get('price') || '1.249,90 TL';
const art = params.get('art') || '▐';
const listingUrl = `products.html?brand=${encodeURIComponent(brand)}&model=${encodeURIComponent(model)}`;
const cartKey = 'parcanibul-cart';
const favoriteKey = 'parcanibul-favorites';

document.querySelector('#product-name').textContent = product;
document.querySelector('#crumb-name').textContent = product;
document.querySelector('#product-code').textContent = code;
document.querySelector('#product-price').textContent = price;
const photoIndex = code.includes('W75') ? 4 : art === '▤' ? 1 : art === '◉' ? 2 : art === 'ϟ' ? 3 : art === '⌁' ? 5 : 0;
document.querySelector('#product-art').classList.add(`photo-${photoIndex}`);
document.querySelector('#compatible-car').textContent = `${brand} ${model}`;
document.querySelector('#back-link').href = listingUrl;
document.querySelector('#compatible-link').href = listingUrl;
document.querySelector('#description').textContent = `${product}, ${brand} ${model} araçlar için uyumlu olacak şekilde seçilmiştir.`;
document.querySelector('#product-name').insertAdjacentHTML('afterend', `<button class="vin-check" type="button">✓ Şasi (VIN) uyum kontrolü</button><div class="product-meta"><span><b>Marka</b>${code.split('·')[0].trim()}</span><span><b>Ürün kodu</b>${code.replace(/^.*KOD:\s*/,'')}</span><span><b>Kategori</b>${brand} ${model} yedek parça</span></div>`);
document.querySelector('#add-cart').insertAdjacentHTML('afterend', '<div class="purchase-actions"><button class="buy-now" type="button">Hemen satın al</button><button class="favorite" type="button" aria-label="Favorilere ekle">♡</button></div>');

let quantity = 1;
const quantityLabel = document.querySelector('#quantity');
const cartToast = document.createElement('div');
cartToast.className = 'cart-toast';
cartToast.setAttribute('role', 'status');
document.body.append(cartToast);
let toastTimer;
const safeParse = (key, fallback=[]) => { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } };
function showCartToast(amount) {
  cartToast.innerHTML = `<span class="toast-check">✓</span><span><b>Sepete eklendi</b><small>${amount} adet ürün sepetinize eklendi.</small></span><a href="cart.html">Sepete git →</a><button class="toast-close" type="button" aria-label="Bildirimi kapat">×</button>`;
  cartToast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => cartToast.classList.remove('is-visible'), 3200);
}
cartToast.addEventListener('click', event => { if (event.target.closest('.toast-close')) cartToast.classList.remove('is-visible'); });
document.querySelector('#increase').addEventListener('click', () => { quantity += 1; quantityLabel.textContent = quantity; });
document.querySelector('#decrease').addEventListener('click', () => { if (quantity > 1) quantity -= 1; quantityLabel.textContent = quantity; });
function readCart() { return safeParse(cartKey); }
function updateCartBadge() { document.querySelector('.listing-cart b').textContent = readCart().reduce((total, item) => total + Number(item.quantity || 0), 0); }
function addToCart() {
  const cart = readCart();
  const existing = cart.find(item => item.product === product && item.code === code);
  if (existing) existing.quantity += quantity;
  else { const settings = safeParse('parcanibul-settings', {}); cart.push({ product, code, price, image: photoIndex, quantity, desi: Number(settings.defaultDesi) || 1 }); }
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartBadge();
}
updateCartBadge();
document.querySelector('#add-cart').addEventListener('click', event => {
  addToCart();
  event.currentTarget.textContent = `${quantity} ürün sepete eklendi ✓`;
  setTimeout(() => { event.currentTarget.textContent = 'Sepete ekle'; }, 1500);
  const cartBadge = document.querySelector('.listing-cart b');
  cartBadge.classList.remove('is-updated'); void cartBadge.offsetWidth; cartBadge.classList.add('is-updated'); showCartToast(quantity);
});
document.querySelector('.buy-now').addEventListener('click', () => { addToCart(); window.location.href = 'cart.html'; });
const favoriteButton = document.querySelector('.favorite');
const renderFavorite = () => { const favorites = safeParse(favoriteKey); const active = favorites.some(item => item.code === code); favoriteButton.classList.toggle('is-favorite', active); favoriteButton.textContent = active ? '♥' : '♡'; favoriteButton.setAttribute('aria-label', active ? 'Favorilerden çıkar' : 'Favorilere ekle'); };
favoriteButton.addEventListener('click', () => {
  const favorites = safeParse(favoriteKey);
  const index = favorites.findIndex(item => item.code === code);
  if (index >= 0) favorites.splice(index, 1); else favorites.push({ product, code, price, brand, model });
  localStorage.setItem(favoriteKey, JSON.stringify(favorites)); renderFavorite();
});
renderFavorite();
document.querySelector('.vin-check').addEventListener('click', () => {
  const vin = prompt('17 haneli şasi (VIN) numaranızı girin:');
  if (!vin) return;
  if (vin.trim().length !== 17) return alert('Şasi numarası 17 karakter olmalıdır.');
  alert('Şasi numaranız kaydedildi. Canlı sistemde bu bilgi uyumluluk kontrolüne gönderilecektir.');
});
document.querySelector('.site-search').addEventListener('submit', event => { event.preventDefault(); window.location.href = `products.html?query=${encodeURIComponent(document.querySelector('#detail-search').value.trim())}`; });
document.querySelector('.listing-cart').addEventListener('click', () => { window.location.href = 'cart.html'; });
document.querySelector('.listing-footer').innerHTML = `<div><a class="logo" href="index.html"><span>P</span>parçanı<b>bul</b></a><p>Renault ve Dacia araçları için doğru parçayı güvenle bulun.</p><a class="footer-phone" href="tel:+903122220000">0 (312) 222 00 00</a></div><div><strong>Kurumsal</strong><a href="index.html#top">Hakkımızda</a><a href="index.html#top">İletişim</a><a href="index.html#top">Kariyer</a><a href="index.html#top">Blog</a></div><div><strong>Müşteri hizmetleri</strong><a href="index.html#help">Sipariş takibi</a><a href="index.html#help">Teslimat ve iade</a><a href="index.html#help">Sıkça sorulan sorular</a><a href="index.html#help">Mesafeli satış sözleşmesi</a></div><div><strong>Ödeme & hesap bilgileri</strong><a href="index.html#top">Banka hesaplarımız</a><a href="index.html#top">Havale / EFT bilgileri</a><a href="index.html#top">Güvenli ödeme</a><a href="index.html#top">Kişisel verilerin korunması</a></div>`;
document.querySelector('.rating')?.remove();
document.querySelector('.thumbs')?.remove();
document.querySelector('.code')?.remove();
document.querySelector('.compatible')?.remove();
const tabs = document.querySelector('.tabs');
const installmentText = document.querySelector('#installment-text');
if (installmentText) { const settings = safeParse('parcanibul-settings', {}); installmentText.textContent = settings.installmentText || '3 taksit fırsatı · Güvenli ödeme'; }
if (tabs) tabs.innerHTML = '<button class="active" type="button">Ürün açıklaması</button><button type="button">OEM numaraları</button>';
const description = document.querySelector('.description');
if (description) description.innerHTML = `<div class="info-layout"><div class="about-copy"><h2>Ürün hakkında</h2><p>${product}, ${brand} ${model} araçlar için uyumlu ve güvenilir bir yedek parçadır.</p><ul><li>Ürün, seçili araç modeli ile uyumludur.</li><li>Sıfır ürün, güvenli ambalaj ve fatura ile gönderilir.</li><li>Uyumluluk konusunda emin değilseniz şasi numarasıyla destek alabilirsiniz.</li><li>Yanlış ürün gönderiminde 14 gün içinde iade talebi oluşturabilirsiniz.</li></ul><div class="technical-data"><h3>Teknik özellikler</h3><dl><div><dt>Stok kodu</dt><dd>${code.replace(/^.*KOD:\s*/,'')}</dd></div><div><dt>Ürün durumu</dt><dd>Stokta</dd></div><div><dt>Uyumlu araç</dt><dd>${brand} ${model}</dd></div></dl></div></div></div>`;
