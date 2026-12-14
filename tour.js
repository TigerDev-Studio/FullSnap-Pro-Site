const preview = document.querySelector('#screen');
const links = document.querySelectorAll('.modes a');
for (const link of links) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const other of links) other.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    preview.alt = link.dataset.alt;
    preview.src = link.href;
  });
}

const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
if (dialog.showModal && video.canPlayType('video/mp4')) {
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
