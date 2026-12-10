const cart=document.getElementById('cart-screen'),details=document.getElementById('details-screen'),toast=document.getElementById('toast');
document.getElementById('open-ticket').onclick=()=>{cart.classList.add('is-hidden');details.classList.remove('is-hidden');window.scrollTo(0,0)};
document.getElementById('back-button').onclick=()=>{details.classList.add('is-hidden');cart.classList.remove('is-hidden');window.scrollTo(0,0)};
const barcode=document.getElementById('barcode-art'),panel=document.getElementById('ticket-panel');let shown=false;
const widths=[7,2,3,6,2,5,8,2,3,4,2,7,3,2,5,8,2,4,3,6,2,3,7,2,5,3,8,2,4,6,2,3,5,2,7,4,2,6,3,8,2,3,6,2,5,7,2,4,3,8,2,5,3,6,2,4,7,2,3,5,8,2,4,3,6,2,7,3,2,5];
function bar(w,cls=''){let e=document.createElement('span');e.style.width=w+'px';if(cls)e.className=cls;barcode.appendChild(e)}
bar(20,'guard');bar(5);bar(3);bar(5);widths.forEach((w,i)=>bar(w,i%4===0?'dense':''));bar(5);bar(3);bar(5);bar(20,'guard');
function clock(){let d=new Date();document.getElementById('system-date').textContent=new Intl.DateTimeFormat('ru-RU',{day:'2-digit',month:'2-digit',year:'2-digit'}).format(d);document.getElementById('system-time').textContent=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',hour12:false}).format(d)}
clock();setInterval(clock,15000);
document.getElementById('barcode-toggle').onclick=()=>{shown=!shown;clock();barcode.classList.toggle('is-hidden',shown);panel.classList.toggle('is-hidden',!shown)};
function say(s){toast.textContent=s;toast.classList.add('show');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('show'),2400)}
document.getElementById('expand-button').onclick=()=>say('Демонстрационный режим: дополнительных данных нет');
document.getElementById('nfc-button').onclick=()=>say('NFC в демонстрационной версии не реализован');
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>say(b.dataset.action+' — демонстрационный раздел'));
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(console.warn));
