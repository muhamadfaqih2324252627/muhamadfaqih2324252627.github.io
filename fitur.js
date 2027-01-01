const HAL=location.pathname.split('/').pop()||'index.html';
const URUT=['permintaan','rute','penjualan','depot','kualitas','laba'].map(n=>n+'.html');
// ringkasan 30 detik: [masalah, tindakan, hasil] dalam ID dan EN
const R={
'permintaan.html':[['Kapan dan berapa memesan?','4 model ramalan + MILP','−12,9% biaya pesan + simpan'],['When and how much to order?','4 forecast models + MILP','−12.9% ordering + holding cost']],
'rute.html':[['400 pelanggan, 1 depot','Optimasi rute (OR-Tools)','−9,2% jarak'],['400 customers, 1 depot','Route optimization (OR-Tools)','−9.2% distance']],
'penjualan.html':[['Pendapatan bertumpu di mana?','SQL atas 1,07 juta baris','25% pelanggan = 69% pendapatan'],['Where does revenue come from?','SQL on 1.07 million rows','25% of customers = 69% of revenue']],
'depot.html':[['Depot jauh dari pelanggan','Model p-median + rute','−53,3% total jarak'],['Depot far from customers','p-median model + routing','−53.3% total distance']],
'kualitas.html':[['Apakah proses stabil?','Peta kendali di R','Cacat 23,1% → 11,1%'],['Is the process stable?','Control charts in R','Defects 23.1% → 11.1%']],
'laba.html':[['Penjualan naik, laba turun','Dekomposisi laba di Excel','Laba −55,3% (simulasi)'],['Sales up, profit down','Profit decomposition in Excel','Profit −55.3% (simulated)']]};
const KARTU={'permintaan.html':[1842,1604],'rute.html':[382,347],'penjualan.html':[25,69],'depot.html':[347,162],'kualitas.html':[23,11],'laba.html':[178,80]};
const SATUAN={'permintaan.html':'Rp ribu','rute.html':'jarak (ribu)','penjualan.html':'persen','depot.html':'jarak (ribu)','kualitas.html':'% cacat','laba.html':'Rp juta'};
const JUDUL={'Latar belakang dan masalah':'Background and problem','Tujuan':'Objective','Proses':'Process','Hasil':'Results','Keterbatasan':'Limitations','Berkas':'Files','Masalah':'Problem','Metode':'Method','Sebab-akibat':'Cause and effect','Masalah dan solusi':'Problems and actions','Rekomendasi':'Recommendation','Perbandingan skenario':'Scenario comparison','Kelayakan biaya':'Cost feasibility','Model matematika':'Mathematical model','Masalah dan data':'Problem and data','Sensitivitas kapasitas':'Capacity sensitivity','Implikasi bisnis':'Business implications','Validasi eksak':'Exact validation','Tujuan dan proses':'Objective and process','Simulasi pemulihan':'Recovery simulation','Simulasi skenario':'Scenario simulation','Kapabilitas proses':'Process capability','Pertumbuhan dan musim':'Growth and seasonality','Nilai per pesanan':'Order value','Produk dan pelanggan':'Products and customers'};
const simpan=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const tema=simpan('tema');if(tema)document.documentElement.dataset.theme=tema;
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
document.addEventListener('DOMContentLoaded',()=>{
let bhs=simpan('bhs')||'id';
const top=document.querySelector('.top'),main=document.querySelector('main');
const tg=el('<button class="tb" aria-label="Ganti tema">🌓</button>');
tg.onclick=()=>{const gelap=getComputedStyle(document.body).getPropertyValue('--gelap').trim()==='1',t=gelap?'light':'dark';document.documentElement.dataset.theme=t;simpan('tema',t)};top.append(tg);
const cv=el(`<a href="${CFG.cv}" download>📄 Unduh CV</a>`);top.append(cv);
document.body.append(el('<button class="naik" aria-label="Kembali ke atas">↑</button>'));const naik=document.querySelector('.naik');naik.onclick=()=>scrollTo({top:0,behavior:'smooth'});addEventListener('scroll',()=>naik.classList.toggle('ada',scrollY>500));
if(CFG.goatcounter){const s=document.createElement('script');s.async=true;s.src='//gc.zgo.at/count.js';s.dataset.goatcounter=`https://${CFG.goatcounter}.goatcounter.com/count`;document.body.append(s)}
const i=URUT.indexOf(HAL);
if(i>=0){
 const hero=document.querySelector('.hero'),box=el('<div class="ringkas"></div>'),hs=[...main.querySelectorAll('h2')];hero.after(box);
 const toc=el('<nav class="toc"></nav>');box.after(toc);
 hs.forEach((h,n)=>{h.id='b'+n;h.dataset.id=h.textContent;toc.append(el(`<a href="#b${n}"></a>`))});
 const lb=el('<button class="tb"></button>');top.append(lb);
 const tulis=()=>{const e=bhs=='en';lb.textContent=e?'ID':'EN';box.innerHTML=R[HAL][e?1:0].map((v,n)=>`<div><small>${(e?['Problem','Action','Result']:['Masalah','Tindakan','Hasil'])[n]}</small><b>${v}</b></div>`).join('');hs.forEach((h,n)=>{h.textContent=e&&JUDUL[h.dataset.id]||h.dataset.id;toc.children[n].textContent=h.textContent})};
 lb.onclick=()=>{bhs=bhs=='en'?'id':'en';simpan('bhs',bhs);tulis()};tulis();
 const ke=(j,t)=>URUT[j]?`<a href="${URUT[j]}">${t}</a>`:'<span></span>';
 main.append(el(`<div class="pn">${ke(i-1,'← Proyek sebelumnya')}${ke(i+1,'Proyek berikutnya →')}</div>`));
 return}
// halaman utama
const lamaran=modeLamaran(),rel=document.getElementById('rel');
main.append(el(`<section id="tentang"><h2>Tentang saya</h2><p>${CFG.tentang}</p><ol class="lini">${CFG.linimasa.map(([t,d])=>`<li><b>${t}</b> ${d}</li>`).join('')}</ol></section>`));
top.insertBefore(el('<a href="#tentang">👤 Tentang</a>'),tg);
const cari=el('<input type="search" class="cari" placeholder="Cari proyek atau alat: SQL, R, Python" aria-label="Cari proyek" name="cari-proyek" autocomplete="off">');rel.before(cari);
const hias=()=>{const q=cari.value.trim().toLowerCase();rel.querySelectorAll('article').forEach(a=>{
 const link=a.querySelector('a')?.getAttribute('href'),art=a.querySelector('.art');
 const alat=a.innerText.toLowerCase();a.hidden=(lamaran&&!link)||(q&&!(q.length<3?alat.split(/[\s,]+/).includes(q):alat.includes(q)));
 const d=KARTU[link];if(d&&art&&!art.dataset.g){const m=Math.max(...d);art.dataset.g=1;art.setAttribute('viewBox','0 0 200 135');art.innerHTML=`<text x="100" y="12" text-anchor="middle">${SATUAN[link]}</text>`+d.map((v,n)=>{const h=v/m*68,x=50+n*62;return `<rect x="${x}" y="${112-h}" width="42" height="${h}" rx="5" fill="${n?'var(--c)':'#aab1d6'}"/><text x="${x+21}" y="${106-h}" text-anchor="middle">${v.toLocaleString('id-ID')}</text><text x="${x+21}" y="130" text-anchor="middle">${link=='penjualan.html'?['pelanggan','omzet'][n]:['awal','akhir'][n]}</text>`}).join('')}})};
new MutationObserver(hias).observe(rel,{childList:true});cari.oninput=hias;hias();
if(bhs=='en')setTimeout(()=>document.getElementById('bhs').click(),100);
document.getElementById('bhs').addEventListener('click',()=>simpan('bhs',document.documentElement.lang))});

// penghitung kunjungan publik; tampil hanya jika diaktifkan di pengaturan GoatCounter
document.addEventListener('DOMContentLoaded',()=>{if(!CFG.goatcounter)return;
fetch(`https://${CFG.goatcounter}.goatcounter.com/counter/TOTAL.json`).then(r=>r.ok?r.json():Promise.reject()).then(d=>{const f=document.querySelector('.foot');f.insertAdjacentHTML('beforeend',`<p>👀 Total kunjungan situs: <b>${d.count}</b></p>`)}).catch(()=>{})});

function modeLamaran(){const m=new URLSearchParams(location.search).get('mode');try{if(m)sessionStorage.setItem('mode',m);return (m||sessionStorage.getItem('mode'))==='lamaran'}catch(e){return m==='lamaran'}}
const EN={'🏠 Beranda':'🏠 Home','📊 Proyek':'📊 Projects','🛠️ Keahlian':'🛠️ Skills','✉️ Kontak':'✉️ Contact','👤 Tentang':'👤 About','📄 Unduh CV':'📄 Download CV','Kembali ke portofolio':'Back to portfolio','← Proyek sebelumnya':'← Previous project','Proyek berikutnya →':'Next project →','Tentang saya':'About me','Keahlian':'Skills','Proyek unggulan':'Featured projects','🔗 Salin link':'🔗 Copy link'};
const UNGGUL={'':['depot','penjualan','kualitas'],'supply-chain':['depot','permintaan','rute'],'riset-operasi':['depot','rute','permintaan'],'konsultan':['laba','penjualan'],'data':['penjualan','kualitas','permintaan']};
document.addEventListener('DOMContentLoaded',()=>{
const top=document.querySelector('.top'),main=document.querySelector('main'),idx=!!document.getElementById('rel');
const bahasa=()=>{try{return localStorage.getItem('bhs')||'id'}catch(e){return 'id'}};
// menu ringkas di HP
const menu=el('<button class="tb menu" aria-label="Menu" aria-expanded="false">☰ Menu</button>');top.prepend(menu);
menu.onclick=()=>menu.setAttribute('aria-expanded',top.classList.toggle('buka'));top.addEventListener('click',e=>{if(e.target.tagName==='A')top.classList.remove('buka')});
let unggul;
if(idx){unggul=el('<section><h2 data-t="Proyek unggulan">Proyek unggulan</h2><div class="unggul"></div></section>');document.getElementById('h1').before(unggul);
 const alat=document.getElementById('alat'),cari=document.querySelector('.cari');
 const pilihAlat=e=>{const t=e.target.closest('.tile');if(!t)return;cari.value=t.lastChild.textContent.trim();cari.dispatchEvent(new Event('input'));document.getElementById('h2').scrollIntoView()};
 alat.addEventListener('click',pilihAlat);alat.addEventListener('keydown',e=>{if(e.key==='Enter')pilihAlat(e)});
 new MutationObserver(()=>alat.querySelectorAll('.tile').forEach(t=>{t.tabIndex=0;t.setAttribute('role','button')})).observe(alat,{childList:true})}
else{const h=document.querySelector('.ringkas');if(h){const b=el('<button class="salin" data-t="🔗 Salin link">🔗 Salin link</button>');h.after(b);
 b.onclick=()=>navigator.clipboard.writeText(location.origin+location.pathname).then(()=>{b.textContent=bahasa()=='en'?'✓ Copied':'✓ Tersalin';setTimeout(ganti,1500)},()=>{b.textContent=location.href})}}
const isiUnggul=()=>{if(!idx)return;const e=bahasa()=='en',k=new URLSearchParams(location.search).get('bidang')||'';
 unggul.querySelector('.unggul').innerHTML=(UNGGUL[k]||UNGGUL['']).map(n=>{const x=R[n+'.html'][e?1:0];return `<a href="${n}.html"><b>${x[2]}</b><span>${x[0]}</span></a>`}).join('')};
function ganti(){const e=bahasa()=='en',tr=id=>e&&EN[id]||id;
 document.querySelectorAll('.top a,main>a[href="index.html"],main>p>a[href="index.html"],.pn a,#tentang h2,#alat,h2[data-t],.salin,main>h2').forEach(x=>{if(x.id==='alat'||x.id==='h1'||x.id==='h2')return;if(!x.dataset.t){const t=x.textContent.trim();if(!EN[t])return;x.dataset.t=t}x.textContent=tr(x.dataset.t)});
 const cv=top.querySelector('a[download]');if(cv)cv.textContent=tr('📄 Unduh CV');
 const c=document.querySelector('.cari');if(c)c.placeholder=e?'Search projects or tools: SQL, R, Python':'Cari proyek atau alat: SQL, R, Python';
 const t=document.getElementById('tentang');if(t){t.querySelector('p').textContent=e?CFG.tentangEn:CFG.tentang;t.querySelector('ol').innerHTML=(e?CFG.linimasaEn:CFG.linimasa).map(([a,b])=>`<li><b>${a}</b> ${b}</li>`).join('')}
 isiUnggul()}
document.addEventListener('click',e=>{if(e.target.closest('#bhs,.top .tb:not(.menu),#filter button'))setTimeout(ganti,30)});
ganti();setTimeout(ganti,400)});
