/* Parçanı Bul - Yedek parça pazarlama menü sadeleştirme */
(()=>{
'use strict';
function cleanMarketing(){
 const text=[...document.querySelectorAll('*')];
 text.forEach(el=>{
  if(el.children.length===0 && el.textContent.trim()==='Kampanyalar'){
   el.textContent='Pazarlama';
  }
 });
 const links=[...document.querySelectorAll('a,button,li')];
 links.forEach(el=>{
  const t=el.textContent.trim();
  if(['Promosyonlar','Puan Sistemi','Puan Geçmişi','POS Kampanyaları','Paket Oluştur','Satın Alma Limiti'].some(x=>t.includes(x))){
   el.style.display='none';
  }
 });
}
new MutationObserver(cleanMarketing).observe(document.body,{childList:true,subtree:true});
cleanMarketing();
})();