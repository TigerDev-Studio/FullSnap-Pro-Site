const preview = document.querySelector('#screen');
const links = document.querySelectorAll('.modes a');
const captions = document.querySelectorAll('.feature-caption');
// Every tab swaps the screenshot. The New in 0.5 tabs also show a short caption.
for (const link of links) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const other of links) other.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    for (const item of captions) item.hidden = item.id !== link.dataset.caption;
    preview.alt = link.dataset.alt;
    preview.src = link.href;
  });
}
// The demo video has one chapter for each screenshot tab.
const shots = [...links].filter(link => !link.dataset.caption);

const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
if (dialog.showModal && video.canPlayType('video/mp4')) {
  const chapter = document.querySelector('#chapter');
  const secondsPerFeature = 6;
  shots.forEach((link, i) => {
    const start = i * secondsPerFeature;
    const label = Math.floor(start / 60) + ':' + String(start % 60).padStart(2, '0');
    chapter.add(new Option(label + ' · ' + link.textContent.trim(), String(start)));
  });
  chapter.hidden = false;
  chapter.addEventListener('change', () => {
    video.currentTime = Number(chapter.value);
    video.focus({preventScroll:true});
    video.play().catch(() => {});
  });
  video.addEventListener('timeupdate', () => {
    if (document.activeElement === chapter) return;
    chapter.selectedIndex = Math.min(shots.length - 1, Math.floor(video.currentTime / secondsPerFeature));
  });
  document.querySelector('.demo').addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
    video.play().catch(() => { /* Native controls remain available. */ });
  });
  dialog.addEventListener('close', () => video.pause());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

// Local practice surface. Only the first numbered marker moves.
const sample=document.querySelector('.sample');
const board=sample.querySelector('.sample-board');
const marker=sample.querySelector('#marker');
const swatches=sample.querySelectorAll('[data-color]');
const removeMarker=sample.querySelector('#remove-marker');
const resetMarker=sample.querySelector('#reset-marker');
sample.hidden=false;

function colorMarker(color) {
  marker.style.backgroundColor=color;
  for (const swatch of swatches)
    swatch.setAttribute('aria-pressed',String(swatch.dataset.color===color));
}
for (const swatch of swatches) {
  swatch.style.setProperty('--color',swatch.dataset.color);
  swatch.addEventListener('click',()=>colorMarker(swatch.dataset.color));
}
function showMarker(visible) {
  marker.hidden=!visible;
  for (const control of [...swatches,removeMarker]) control.disabled=!visible;
  if (visible) {
    marker.style.left=marker.style.top='';
    colorMarker(swatches[0].dataset.color);
  }
  (visible?marker:resetMarker).focus({preventScroll:true});
}
resetMarker.addEventListener('click',()=>showMarker(true));
removeMarker.addEventListener('click',()=>showMarker(false));

function place(x,y) {
  const clamp=(value,size)=>Math.max(22,Math.min(value,size-22))/size*100+'%';
  marker.style.left=clamp(x,board.clientWidth);
  marker.style.top=clamp(y,board.clientHeight);
}
let grab;
marker.addEventListener('pointerdown',e=>{
  if (!e.isPrimary || e.button!==0) return;
  marker.setPointerCapture(e.pointerId);
  const rect=marker.getBoundingClientRect();
  grab={x:e.clientX-rect.left-rect.width/2,y:e.clientY-rect.top-rect.height/2};
});
marker.addEventListener('pointermove',e=>{
  if (!grab || !marker.hasPointerCapture(e.pointerId)) return;
  const rect=board.getBoundingClientRect();
  place(e.clientX-rect.left-grab.x,e.clientY-rect.top-grab.y);
});
marker.addEventListener('lostpointercapture',()=>{grab=null});
marker.addEventListener('keydown',e=>{
  if (e.key==='Delete' || e.key==='Backspace') {
    e.preventDefault();
    showMarker(false);
    return;
  }
  const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if (!delta) return;
  e.preventDefault();
  const step=e.shiftKey?10:1;
  place(marker.offsetLeft+delta[0]*step,marker.offsetTop+delta[1]*step);
});
