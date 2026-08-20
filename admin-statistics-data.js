(()=>{'use strict';
const key='parcanibul-store';
function read(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch(e){return {}}}
function calculate(){const d=read();const orders=d.orders||[];const products=d.products||[];const customers=d.customers||[];return {sales:orders.reduce((a,b)=>a+Number(b.total||b.amount||0),0),orders:orders.length,customers:customers.length,productsSold:orders.reduce((a,b)=>a+(b.items||[]).reduce((x,y)=>x+Number(y.qty||1),0),0),topProducts:products.slice(0,10),topCategories:[...new Set(products.map(x=>x.category||'Diğer'))]}}
window.ParcaniBulStats={get:calculate,exportCSV(){const s=calculate();const csv=`Metrik,Değer\nCiro,${s.sales}\nSipariş,${s.orders}\nMüşteri,${s.customers}\nSatılan Ürün,${s.productsSold}`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='istatistik-raporu.csv';a.click()}};
})();