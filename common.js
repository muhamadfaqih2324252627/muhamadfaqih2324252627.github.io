const ART={"supply-chain":'<rect x="20" y="35" width="90" height="50" rx="6" fill="#e8590c"/><path d="M112 50h35l20 20v15h-55z" fill="#ffd43b"/><circle cx="50" cy="88" r="12" fill="#1c2145"/><circle cx="140" cy="88" r="12" fill="#1c2145"/>',
"riset-operasi":'<path d="M30 80L75 25L125 70L170 30M75 25L170 30M30 80L125 70" stroke="#aab1d6" stroke-width="4" fill="none"/><circle cx="30" cy="80" r="12" fill="#7048e8"/><circle cx="75" cy="25" r="12" fill="#ffd43b"/><circle cx="125" cy="70" r="12" fill="#e8590c"/><circle cx="170" cy="30" r="12" fill="#0c8599"/>',
"konsultan":'<path d="M25 95V60h25v35M60 95V40h25v55M95 95V70h25v25" fill="#c2255c"/><circle cx="145" cy="45" r="24" fill="none" stroke="#ffd43b" stroke-width="8"/><path d="M162 62l20 22" stroke="#ffd43b" stroke-width="8"/>',
"data":'<ellipse cx="50" cy="28" rx="30" ry="10" fill="#ffd43b"/><path d="M20 28v55c0 14 60 14 60 0V28c0 14-60 14-60 0" fill="#0c8599"/><path d="M95 85l25-30 20 14 40-48" stroke="#e8590c" stroke-width="7" fill="none"/>'};
const art=b=>`<svg class="art" viewBox="0 0 200 110" aria-hidden="true">${ART[b]}</svg>`;
document.addEventListener('DOMContentLoaded',()=>{
document.body.insertAdjacentHTML('afterbegin','<div class="top"><a href="index.html">🏠 Beranda</a><a href="index.html#h2">📊 Proyek</a><a href="index.html#alat">🛠️ Keahlian</a><a href="#kontak-bawah">✉️ Kontak</a></div>');
document.body.insertAdjacentHTML('beforeend','<div class="foot" id="kontak-bawah"><b>Muhamad Faqih</b><br>Matematika IPB University<br><a href="mailto:muhamad.faqih.kerja@gmail.com">Email</a><a href="https://www.linkedin.com/in/muhamadfaqih2324252627">LinkedIn</a><a href="https://github.com/muhamadfaqih2324252627">GitHub</a></div>');
const k=document.body.dataset.b,h=document.querySelector('main h1');
if(k&&h){const d=document.createElement('div');d.className='hero';h.before(d);d.innerHTML=art(k);d.append(h)}
const re=/([−+-]?\d+(?:,\d+)?%|(?:Rp|£)\s?\d[\d.]*(?:,\d+)?(?: jt| ribu)?)/g;
document.querySelectorAll('main p:not([id]),main li,main td').forEach(e=>[...e.childNodes].forEach(n=>{if(n.nodeType!==3||!re.test(n.data))return;const s=document.createElement('span');s.textContent=n.data;s.innerHTML=s.innerHTML.replace(re,'<strong>$1</strong>');n.replaceWith(s)}));
document.querySelectorAll('svg[viewBox^="0 0 7"]').forEach(v=>{const w=document.createElement('div');w.className='chart';v.before(w);w.append(v)});
if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:'\\[',right:'\\]',display:true}]});});
const IKON={Python:'🐍',Excel:'📊',JavaScript:'⚡',SQL:'🗄️',R:'📈',SPSS:'🧮',Email:'✉️',LinkedIn:'💼',GitHub:'💻'};
const kotak=(n,u)=>`<${u?`a href="${u}"`:'div'} class="tile"><span><b>${IKON[n]||'🔧'}</b><img src="logo/${n.toLowerCase()}.png" alt="" onload="this.previousSibling.remove()" onerror="this.remove()"></span>${n}</${u?'a':'div'}>`;
document.addEventListener('DOMContentLoaded',()=>{const f=document.querySelector('.foot');f.querySelectorAll('a').forEach(a=>a.remove());f.insertAdjacentHTML('beforeend','<div class="tiles">'+kotak('Email','mailto:muhamad.faqih.kerja@gmail.com')+kotak('LinkedIn','https://www.linkedin.com/in/muhamadfaqih2324252627')+kotak('GitHub','https://github.com/muhamadfaqih2324252627')+'</div>')});

const GARIS={Email:'M3 6h18v12H3zM3 7l9 7 9-7',LinkedIn:'M3 8h18v12H3zM9 8V4h6v4M3 13h18',GitHub:'M8 6l-6 6 6 6M16 6l6 6-6 6'};
document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>document.querySelectorAll('.tile').forEach(t=>{const p=GARIS[t.textContent.trim()],s=t.querySelector('span b');if(p&&s)s.innerHTML=`<svg class="ik" viewBox="0 0 24 24"><path d="${p}"/></svg>`}),50));
