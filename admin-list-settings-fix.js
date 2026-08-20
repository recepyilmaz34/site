/* Compact IdeaSoft-style list column settings */
(()=>{
'use strict';
const STORAGE='parcanibul-compact-columns:';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

function injectStyle(){
  if($('#compact-column-style')) return;
  const style=document.createElement('style'); style.id='compact-column-style';
  style.textContent=`
    .list-settings-gear{display:none!important}
    .compact-column-host{position:relative!important}
    .compact-column-gear{position:absolute;top:12px;right:14px;z-index:8;width:34px;height:34px;border:1px solid #e3e7ef;border-radius:9px;background:#fff;color:#4b5563;display:grid;place-items:center;cursor:pointer;box-shadow:0 1px 2px rgba(15,23,42,.04);font-size:16px;line-height:1}
    .compact-column-gear:hover,.compact-column-gear.active{border-color:#5b4df6;color:#4f46e5;background:#f8f7ff}
    .compact-column-menu{position:absolute;top:52px;right:14px;z-index:40;width:230px;background:#fff;border:1px solid #e4e7ee;border-radius:12px;box-shadow:0 14px 34px rgba(15,23,42,.15);padding:5px 0;overflow:hidden}
    .compact-column-menu[hidden]{display:none!important}
    .compact-column-row{height:38px;display:grid;grid-template-columns:23px 23px 1fr;align-items:center;padding:0 13px;border-bottom:1px dashed #eceef3;font-size:13px;color:#4b5563;cursor:pointer;user-select:none}
    .compact-column-row:last-child{border-bottom:0}
    .compact-column-row:hover{background:#fafaff}
    .compact-column-pin{color:#6257f6;font-size:14px;text-align:center}
    .compact-column-eye{color:#5146ed;font-size:15px;text-align:center}
    .compact-column-row.is-hidden .compact-column-pin,.compact-column-row.is-hidden .compact-column-eye{color:#c6c9d2}
    .compact-column-row.is-hidden .compact-column-eye{text-decoration:line-through}
    .compact-column-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .product-list-panel>.tabs,.order-panel>.order-tabs,.module-card>.card-head,.table-card>.card-head{padding-right:58px!important}
    @media(max-width:800px){.compact-column-menu{right:8px;width:210px}.compact-column-gear{right:8px}}
  `;
  document.head.appendChild(style);
}
function keyFor(root){return root.id||root.querySelector('h1')?.textContent?.trim()||'table'}
function tableFor(root){return root.querySelector('table')}
function columnsFor(table){
  if(!table?.tHead?.rows?.[0]) return [];
  const cells=[...table.tHead.rows[0].cells];
  return cells.map((cell,index)=>{
    let label=(cell.textContent||'').replace(/[↕▲▼]/g,'').trim();
    if(!label && cell.querySelector('input[type="checkbox"]')) label='Seçim';
    if(!label && index===cells.length-1) label='İşlemler';
    if(!label) label=`Sütun ${index+1}`;
    return {index,label};
  }).filter(c=>c.label!=='İşlemler');
}
function load(key){try{return JSON.parse(localStorage.getItem(STORAGE+key)||'{}')}catch{return {}}}
function save(key,data){localStorage.setItem(STORAGE+key,JSON.stringify(data))}
function apply(table,key){const state=load(key),hidden=new Set(state.hidden||[]);[...table.rows].forEach(row=>[...row.cells].forEach((cell,i)=>{if(i===row.cells.length-1)return;cell.style.display=hidden.has(i)?'none':''}))}
function build(root){
  const table=tableFor(root); if(!table) return;
  const host=table.closest('.product-list-panel,.order-panel,.module-card,.table-card,.card')||table.parentElement;
  if(!host||host.querySelector(':scope > .compact-column-gear')) return;
  host.classList.add('compact-column-host');
  const key=keyFor(root), cols=columnsFor(table), state=load(key), hidden=new Set(state.hidden||[]);
  const gear=document.createElement('button'); gear.type='button'; gear.className='compact-column-gear'; gear.title='Sütun ayarları'; gear.setAttribute('aria-label','Sütun ayarları'); gear.textContent='⚙';
  const menu=document.createElement('div'); menu.className='compact-column-menu'; menu.hidden=true;
  menu.innerHTML=cols.map(c=>`<div class="compact-column-row ${hidden.has(c.index)?'is-hidden':''}" data-col="${c.index}" role="button" tabindex="0"><span class="compact-column-pin">⚑</span><span class="compact-column-eye">◉</span><span class="compact-column-label">${esc(c.label)}</span></div>`).join('');
  const toggle=()=>{menu.hidden=!menu.hidden;gear.classList.toggle('active',!menu.hidden)};
  gear.onclick=e=>{e.stopPropagation();toggle()};
  menu.addEventListener('click',e=>{const row=e.target.closest('[data-col]');if(!row)return;const index=+row.dataset.col,current=load(key),set=new Set(current.hidden||[]);set.has(index)?set.delete(index):set.add(index);current.hidden=[...set];save(key,current);row.classList.toggle('is-hidden',set.has(index));apply(table,key)});
  menu.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-col]')){e.preventDefault();e.target.click()}});
  host.prepend(menu);host.prepend(gear);apply(table,key);
  document.addEventListener('click',e=>{if(!host.contains(e.target)){menu.hidden=true;gear.classList.remove('active')}});
}
function install(){injectStyle(); $$('.page').forEach(root=>{if(root.offsetParent!==null||root.classList.contains('active'))build(root)})}
new MutationObserver(()=>requestAnimationFrame(install)).observe(document.querySelector('main')||document.body,{subtree:true,childList:true});
document.addEventListener('DOMContentLoaded',install);setTimeout(install,50);setTimeout(install,500);
})();