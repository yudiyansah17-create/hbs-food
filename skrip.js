{
const $=s=>document.querySelector(s), rp=n=>(n<0?'-':'')+'Rp'+Math.abs(Math.round(n)).toLocaleString('id-ID');
// Kalkulator untung
const k=$('#kalkulator');
if(k){
  const hitung=()=>{
    const v=n=>Math.max(0,parseFloat(k.elements[n].value)||0);
    const modal=v('sachet')+v('kemas'), laba=v('jual')-modal, hari=laba*v('gelas')-v('tetap');
    $('#h-bulan').textContent=rp(hari*v('buka'));
    $('#h-modal').textContent=rp(modal); $('#h-laba').textContent=rp(laba); $('#h-hari').textContent=rp(hari);
    $('#h-impas').textContent=laba>0?Math.ceil(v('tetap')/laba)+' gelas per hari':'Harga jual di bawah modal';
  };
  k.addEventListener('input',hitung); k.addEventListener('submit',e=>e.preventDefault()); hitung();
}
// Formulir yang menyusun pesan WhatsApp
for(const f of document.querySelectorAll('form[data-wa]')) f.addEventListener('submit',e=>{
  e.preventDefault();
  const isi=[...new FormData(f)].filter(([,v])=>String(v).trim()).map(([n,v])=>n+': '+v).join('\n');
  const url='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(f.dataset.awal+'\n\n'+isi);
  window.open(url,"_blank","noopener");
});
}
