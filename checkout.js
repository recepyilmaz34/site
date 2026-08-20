const cartKey = 'parcanibul-cart';
const productStoreKey = 'parcanibul-products';
const orderStoreKey = 'parcanibul-orders';
const customerStoreKey = 'parcanibul-customers';
const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
const money = value => Number(String(value).replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
const format = value => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value);
const settings = JSON.parse(localStorage.getItem('parcanibul-settings') || '{}');
const shippingRates = settings.shippingRates || { aras: 65, surat: 70, yurtici: 75 };
let selectedCarrier = localStorage.getItem('parcanibul-carrier') || 'aras';

function renderSummary() {
  const items = document.querySelector('#summary-items');
  const total = document.querySelector('#summary-total');
  const breakdown = document.querySelector('#summary-breakdown');
  if (!items) return;
  const subtotal = cart.reduce((sum, item) => sum + money(item.price) * item.quantity, 0);
  const totalDesi = cart.reduce((sum, item) => sum + (Number(item.desi) || Number(settings.defaultDesi) || 1) * item.quantity, 0);
  const shipping = totalDesi * (Number(shippingRates[selectedCarrier]) || 0);
  items.innerHTML = cart.length ? cart.map((item, index) => `<div class="cart-item"><span class="product-image" style="background-position:${item.image % 3 * 50}% ${item.image > 2 ? '100' : '0'}%"></span><span><b>${item.product}</b><small>${item.quantity} adet · ${item.code}</small><button class="remove" data-remove="${index}">Kaldır</button></span><strong>${format(money(item.price) * item.quantity)}</strong></div>`).join('') : '<p class="empty">Sepetiniz henüz boş.</p>';
  if (breakdown) breakdown.innerHTML = `<div class="summary-row"><span>Ara toplam</span><b>${format(subtotal)}</b></div><div class="summary-row"><span>KDV %20</span><b>Dahil</b></div><div class="summary-row shipping"><span>Kargo · ${totalDesi} desi</span><b>${format(shipping)}</b></div><p class="shipping-note">${selectedCarrier === 'aras' ? 'Aras' : selectedCarrier === 'surat' ? 'Sürat' : 'Yurtiçi'} Kargo desi ücreti uygulanır.</p>`;
  total.textContent = format(subtotal + shipping);
}

function normalizeProductCode(value = '') {
  const match = String(value).match(/KOD:\s*([^·]+)/i);
  return (match?.[1] || value).trim();
}

function reduceManagedStock(items) {
  try {
    const managed = JSON.parse(localStorage.getItem(productStoreKey) || '[]');
    if (!Array.isArray(managed) || !managed.length) return;
    items.forEach(item => {
      const itemCode = normalizeProductCode(item.code);
      const found = managed.find(product => String(product.id) === String(item.productId) || String(product.code || '').trim() === itemCode);
      if (found) found.stock = Math.max(0, Number(found.stock || 0) - Number(item.quantity || 0));
    });
    localStorage.setItem(productStoreKey, JSON.stringify(managed));
  } catch {}
}

function saveOrderForAdmin(order) {
  try {
    const list = JSON.parse(localStorage.getItem(orderStoreKey) || '[]');
    const orders = Array.isArray(list) ? list : [];
    if (!orders.some(item => String(item.id) === String(order.id))) orders.unshift(order);
    localStorage.setItem(orderStoreKey, JSON.stringify(orders));
  } catch {}
}

function saveCustomerForAdmin(order) {
  try {
    const list = JSON.parse(localStorage.getItem(customerStoreKey) || '[]');
    const customers = Array.isArray(list) ? list : [];
    const key = String(order.email || order.phone || order.name || '').toLocaleLowerCase('tr-TR');
    if (!key) return;
    let customer = customers.find(item => String(item.email || item.phone || item.name || '').toLocaleLowerCase('tr-TR') === key);
    const total = money(order.amount);
    if (!customer) {
      customer = { name: order.name || 'Müşteri', email: order.email || '', phone: order.phone || '', orders: 0, total: 0, lastOrder: '' };
      customers.unshift(customer);
    }
    customer.name = order.name || customer.name;
    customer.email = order.email || customer.email;
    customer.phone = order.phone || customer.phone;
    customer.orders = Number(customer.orders || 0) + 1;
    customer.total = Number(customer.total || 0) + total;
    customer.lastOrder = order.date || customer.lastOrder;
    localStorage.setItem(customerStoreKey, JSON.stringify(customers));
  } catch {}
}

const summaryTotal = document.querySelector('#summary-total');
summaryTotal?.closest('.total').insertAdjacentHTML('beforebegin', '<div class="summary-breakdown" id="summary-breakdown"></div>');
renderSummary();
const addressForm = document.querySelector('#address-form');
const paymentForm = document.querySelector('#payment-form');
if (paymentForm) {
  document.querySelector('.steps')?.insertAdjacentHTML('beforebegin', '<a class="checkout-back" href="checkout-address.html">← Teslimat adresine geri dön</a>');
  const cardFields = document.querySelector('#card-fields');
  const setPaymentMode = () => {
    const isCard = paymentForm.querySelector('input[name="payment"]:checked')?.value === 'card';
    cardFields.hidden = !isCard;
    cardFields.querySelectorAll('input').forEach(input => { input.required = isCard; input.disabled = !isCard; });
  };
  paymentForm.querySelectorAll('input[name="payment"]').forEach(input => input.addEventListener('change', setPaymentMode));
  setPaymentMode();
}
if (addressForm) {
  const steps = document.querySelector('.steps');
  steps.insertAdjacentHTML('beforebegin', '<a class="checkout-back" href="cart.html">← Sepete geri dön</a>');
  addressForm.closest('.panel').insertAdjacentHTML('afterbegin', `<section class="checkout-auth" aria-label="Sipariş yöntemi"><div class="auth-heading"><span>ALIŞVERİŞ TERCİHİ</span></div><div class="auth-content"><div class="auth-actions"><button type="button" class="auth-button" data-auth="login"><b>Üye girişi</b><small>Hesabınla devam et</small></button><button type="button" class="auth-button" data-auth="register"><b>Üye ol</b><small>Hızlıca hesap oluştur</small></button><button type="button" class="auth-button guest active" data-auth="guest"><b>Üyeliksiz al</b><small>Misafir olarak devam et</small></button></div><form class="auth-form" id="auth-form" hidden></form></div></section>`);
  const authForm = document.querySelector('#auth-form');
  const authButtons = document.querySelectorAll('[data-auth]');
  const setAuth = mode => {
    authButtons.forEach(button => button.classList.toggle('active', button.dataset.auth === mode));
    if (mode === 'guest') { authForm.hidden = true; localStorage.removeItem('parcanibul-member'); return; }
    const joining = mode === 'register';
    authForm.hidden = false;
    authForm.innerHTML = `${joining ? '<label>Ad soyad<input required name="memberName" placeholder="Adınız Soyadınız"></label>' : ''}<label>E-posta adresi<input required type="email" name="memberEmail" placeholder="ornek@eposta.com"></label><label>Şifre<input required type="password" name="memberPassword" placeholder="Şifreniz"></label><button class="auth-submit" type="submit">${joining ? 'Üyelik oluştur' : 'Giriş yap'}</button>`;
  };
  authButtons.forEach(button => button.addEventListener('click', () => setAuth(button.dataset.auth)));
  authForm.addEventListener('submit', event => { event.preventDefault(); const data = Object.fromEntries(new FormData(authForm)); localStorage.setItem('parcanibul-member', JSON.stringify(data)); addressForm.querySelector('[name="email"]').value = data.memberEmail; authButtons.forEach(button => button.classList.remove('active')); event.currentTarget.hidden = true; });
  addressForm.querySelector('label:nth-child(2)').insertAdjacentHTML('afterend', '<label class="email-label">E-posta adresi <em class="required">Zorunlu</em><input required type="email" name="email" placeholder="ornek@eposta.com"></label>');
  const emailLabel = addressForm.querySelector('.email-label');
  const addressTitle = addressForm.querySelector('input[name="title"]').closest('label');
  addressTitle.classList.remove('full');
  emailLabel.insertAdjacentElement('afterend', addressTitle);
  addressForm.insertAdjacentHTML('beforeend', `<div class="invoice-choice full"><label class="invoice-toggle"><input id="invoice-toggle" type="checkbox" name="invoiceRequested"> Fatura bilgileri eklemek istiyorum</label><p>Kurumsal veya şahıs fatura bilgilerinizi siparişinize ekleyebilirsiniz.</p><div id="invoice-fields" class="invoice-fields" hidden><div class="form-grid"><label>Fatura türü<select name="invoiceType"><option>Şahıs</option><option>Kurumsal</option></select></label><label>TC kimlik / Vergi no<input name="taxNumber" inputmode="numeric" placeholder="TC kimlik veya vergi numarası"></label><label class="full">Fatura unvanı / Ad soyad<input name="invoiceName" placeholder="Şirket unvanı veya ad soyad"></label><label class="full">Fatura adresi<input name="invoiceAddress" placeholder="Fatura adresi"></label></div></div></div>`);
  const invoiceToggle = document.querySelector('#invoice-toggle');
  const invoiceFields = document.querySelector('#invoice-fields');
  invoiceToggle.addEventListener('change', () => { invoiceFields.hidden = !invoiceToggle.checked; invoiceFields.querySelectorAll('input').forEach(input => { input.required = invoiceToggle.checked; }); });
  const provinces = ['Adana','Adıyaman','Afyonkarahisar','Ağrı','Amasya','Ankara','Antalya','Artvin','Aydın','Balıkesir','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa','Çanakkale','Çankırı','Çorum','Denizli','Diyarbakır','Edirne','Elazığ','Erzincan','Erzurum','Eskişehir','Gaziantep','Giresun','Gümüşhane','Hakkâri','Hatay','Isparta','Mersin','İstanbul','İzmir','Kars','Kastamonu','Kayseri','Kırklareli','Kırşehir','Kocaeli','Konya','Kütahya','Malatya','Manisa','Kahramanmaraş','Mardin','Muğla','Muş','Nevşehir','Niğde','Ordu','Rize','Sakarya','Samsun','Siirt','Sinop','Sivas','Tekirdağ','Tokat','Trabzon','Tunceli','Şanlıurfa','Uşak','Van','Yozgat','Zonguldak','Aksaray','Bayburt','Karaman','Kırıkkale','Batman','Şırnak','Bartın','Ardahan','Iğdır','Yalova','Karabük','Kilis','Osmaniye','Düzce'];
  const districts = {Ankara:['Altındağ','Çankaya','Etimesgut','Keçiören','Mamak','Sincan','Yenimahalle'],Antalya:['Kepez','Konyaaltı','Muratpaşa','Alanya','Manavgat'],Bursa:['Nilüfer','Osmangazi','Yıldırım','İnegöl'],İstanbul:['Adalar','Ataşehir','Avcılar','Bağcılar','Bahçelievler','Bakırköy','Başakşehir','Beşiktaş','Beykoz','Beyoğlu','Kadıköy','Kartal','Pendik','Ümraniye','Üsküdar'],İzmir:['Balçova','Bayraklı','Bornova','Buca','Çiğli','Gaziemir','Karşıyaka','Konak'],Kocaeli:['Başiskele','Darıca','Gebze','İzmit'],Konya:['Karatay','Meram','Selçuklu']};
  const provinceSelect = addressForm.querySelector('select[name="city"]');
  const districtInput = addressForm.querySelector('input[name="district"]');
  const districtSelect = document.createElement('select');
  districtSelect.name = 'district'; districtSelect.required = true; districtSelect.disabled = true; districtSelect.innerHTML = '<option value="">Önce il seçin</option>'; districtInput.replaceWith(districtSelect);
  provinceSelect.innerHTML = '<option value="">İl seçin</option>' + provinces.map(city => `<option value="${city}">${city}</option>`).join('');
  provinceSelect.addEventListener('change', () => { const choices = districts[provinceSelect.value] || ['Merkez']; districtSelect.disabled = !provinceSelect.value; districtSelect.innerHTML = `<option value="">İlçe seçin</option>${choices.map(district => `<option value="${district}">${district}</option>`).join('')}`; });
  document.querySelector('.shipping-method')?.remove();
  const summary = document.querySelector('.summary');
  summary.insertAdjacentHTML('afterbegin', `<section class="carrier-choice"><h3>Kargo firması</h3>${[['aras','Aras Kargo'],['surat','Sürat Kargo'],['yurtici','Yurtiçi Kargo']].map(([key,name])=>`<label class="shipping-option"><input type="radio" name="carrier" value="${key}" ${selectedCarrier===key?'checked':''}><span><b>${name}</b><small>${format(shippingRates[key] || 0)} / desi</small></span></label>`).join('')}</section>`);
  summary.addEventListener('change', event => { if (!event.target.matches('input[name="carrier"]')) return; selectedCarrier = event.target.value; localStorage.setItem('parcanibul-carrier', selectedCarrier); renderSummary(); });
}
document.addEventListener('click', event => { const remove = event.target.closest('[data-remove]'); if (!remove) return; cart.splice(Number(remove.dataset.remove), 1); localStorage.setItem(cartKey, JSON.stringify(cart)); renderSummary(); });
addressForm?.addEventListener('submit', event => { event.preventDefault(); if (!cart.length) return location.href='cart.html'; localStorage.setItem('parcanibul-address', JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))); location.href = 'checkout-payment.html'; });
paymentForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!cart.length) return location.href='cart.html';
  const paymentMethod = paymentForm.querySelector('input[name="payment"]:checked')?.value || 'card';
  const address = JSON.parse(localStorage.getItem('parcanibul-address') || '{}');
  const number = `PB-${Date.now().toString().slice(-6)}`;
  const customerName = address.fullName || address.name || address.title || 'Üyeliksiz Müşteri';
  const totalText = document.querySelector('#summary-total').textContent;
  const adminOrder = {
    id: number.replace('PB-', ''),
    number,
    ref: number,
    name: customerName,
    ini: customerName.split(/\s+/).filter(Boolean).slice(0,2).map(x => x[0]).join('').toLocaleUpperCase('tr-TR') || 'M',
    email: address.email || '',
    phone: address.phone || '',
    date: new Date().toLocaleString('tr-TR', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }),
    amount: totalText,
    status: paymentMethod === 'transfer' ? 'Ödeme Bekliyor' : 'Hazırlanıyor',
    payment: paymentMethod === 'transfer' ? 'Havale / EFT' : 'Kredi Kartı',
    paymentMethod,
    carrier: selectedCarrier,
    address,
    items: cart.map(item => ({ ...item }))
  };
  localStorage.setItem('parcanibul-order', JSON.stringify(adminOrder));
  saveOrderForAdmin(adminOrder);
  saveCustomerForAdmin(adminOrder);
  reduceManagedStock(cart);
  localStorage.removeItem(cartKey);
  location.href = 'checkout-success.html';
});
const order = JSON.parse(localStorage.getItem('parcanibul-order') || '{}');
if (document.querySelector('#order-number')) document.querySelector('#order-number').textContent = order.number || 'PB-000000';
if (document.querySelector('#order-total')) document.querySelector('#order-total').textContent = order.amount || order.total || '';
