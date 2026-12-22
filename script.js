'use strict';
const viewer = document.getElementById('photo-viewer');
const full = document.getElementById('photo-full');
const caption = document.getElementById('photo-caption');
const closeButton = document.getElementById('photo-close');
let opener = null;
document.querySelectorAll('.photo-open').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    full.src = button.dataset.photo;
    full.alt = button.dataset.caption;
    caption.textContent = button.dataset.caption;
    viewer.showModal();
    closeButton.focus();
  });
});
closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { full.removeAttribute('src'); if (opener) opener.focus(); });
const videos = [...document.querySelectorAll('video')];
videos.forEach(video => video.addEventListener('play', () => videos.forEach(other => { if (other !== video) other.pause(); })));
