const cart=document.getElementById('cart-screen'),details=document.getElementById('details-screen'),toast=document.getElementById('toast');
document.getElementById('open-ticket').onclick=()=>{cart.classList.add('is-hidden');details.classList.remove('is-hidden');window.scrollTo(0,0)};
document.getElementById('back-button').onclick=()=>{details.classList.add('is-hidden');cart.classList.remove('is-hidden');window.scrollTo(0,0)};

const barcode=document.getElementById('barcode-art'),panel=document.getElementById('ticket-panel');
let shown=false;

/*
 * Decorative barcode-like artwork only.
 * It is deliberately irregular and does not encode data or follow a
 * barcode symbology, so it is not intended to be scanned.
 */
const pattern=[
  [2,2],[1,1],[4,2],[2,1],[1,3],[3,1],[1,1],[2,2],[4,1],[1,2],
  [2,1],[3,3],[1,1],[4,1],[2,2],[1,1],[3,2],[2,1],[1,3],[4,1],
  [1,2],[2,1],[3,2],[1,1],[4,3],[2,1],[1,2],[3,1],[2,2],[1,1],
  [4,2],[1,1],[2,3],[3,1],[1,2],[4,1],[2,1],[1,3],[3,2],[2,1],
  [1,1],[4,2],[2,3],[1,1],[3,1],[2,2],[1,2],[4,1],[1,1],[3,2],
  [2,1],[1,3],[4,1],[2,2],[1,1],[3,2],[2,1],[4,2],[1,1],[2,3]
];
const barcodeSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
barcodeSvg.setAttribute('viewBox','0 0 360 100');
barcodeSvg.setAttribute('preserveAspectRatio','none');
barcodeSvg.setAttribute('aria-hidden','true');
let x=22;
pattern.forEach(([barWidth,gap],i)=>{
  const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
  const h=[92,86,96,89,94,82][i%6];
  const y=4+(96-h)/2;
  rect.setAttribute('x',x);
  rect.setAttribute('y',y);
  rect.setAttribute('width',barWidth*1.35);
  rect.setAttribute('height',h);
  rect.setAttribute('fill','#15191d');
  barcodeSvg.appendChild(rect);
  x+=barWidth*1.35+gap*1.55;
});
barcode.appendChild(barcodeSvg);

function formattedDate(){
  const d = new Date();
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long'
  }).format(d);
}
function clock(){
  const d=new Date();
  const date=formattedDate();
  document.getElementById('system-date').textContent=date;
  document.getElementById('cart-date').textContent=date;
  document.getElementById('details-date').textContent=date;
  document.getElementById('system-time').textContent=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
}
clock();
setInterval(clock,15000);

/* New three-digit middle segment every four-hour time window. */
function updateOrderNumber() {
  const bucket = Math.floor(Date.now() / (4 * 60 * 60 * 1000));
  const key = 'ticket-demo-order-' + bucket;

  let randomPart = localStorage.getItem(key);

  if (!randomPart || !/^\d{5}$/.test(randomPart)) {
    randomPart = String(Math.floor(10000 + Math.random() * 90000));
    localStorage.setItem(key, randomPart);
  }

  const orderNumber = `1401${randomPart}`;

  const element = document.getElementById('order-number');

  element.textContent = orderNumber;
  element.style.fontVariantNumeric = 'tabular-nums';

  console.log('Номер заказа:', orderNumber, 'Количество цифр:', orderNumber.length);
}

updateOrderNumber();

document.getElementById('barcode-toggle').onclick=()=>{
  shown=!shown;
  clock();
  barcode.classList.toggle('is-hidden',shown);
  panel.classList.toggle('is-hidden',!shown);
};
function say(s){toast.textContent=s;toast.classList.add('show');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('show'),2400)}
document.getElementById('expand-button').onclick=()=>say('Демонстрационный режим: дополнительных данных нет');
document.getElementById('nfc-button').onclick=()=>say('NFC в демонстрационной версии не реализован');
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>say(b.dataset.action+' — демонстрационный раздел'));
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(console.warn));
