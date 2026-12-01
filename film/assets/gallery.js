(() => {
  'use strict';
  const language = document.querySelector('.language');
  function syncLanguage() {
    language.hash = document.getElementById(location.hash.slice(1)) ? location.hash : '';
  }
  syncLanguage();
  addEventListener('hashchange', syncLanguage);

  const viewer = document.getElementById('viewer');
  if (typeof viewer?.showModal !== 'function') return;
  const frames = [...document.querySelectorAll('a[data-frame]')];
  const image = document.getElementById('projected');
  const title = document.getElementById('shot-title');
  const caption = document.getElementById('shot-caption');
  const counter = document.getElementById('counter');
  const trailer = document.getElementById('trailer-cue');
  let index = 0;
  let opener;
  let gesture;

  function showFrame(next) {
    index = (next + frames.length) % frames.length;
    const frame = frames[index];
    const hero = frame.dataset.frame === 'mask';
    image.alt = hero ? frame.dataset.alt : frame.querySelector('img').alt;
    image.src = frame.href;
    title.textContent = frame.dataset.title;
    caption.textContent = document.getElementById(frame.getAttribute('aria-describedby')).textContent;
    counter.textContent = (index + 1) + ' / ' + frames.length;
    const cue = frame.dataset.trailerSecond;
    trailer.hidden = !cue;
    if (cue) trailer.href = 'https://www.youtube.com/watch?v=krWn5ta9RG4&t=' + cue + 's';
    else trailer.removeAttribute('href');
    image.classList.remove('reveal');
  }
  image.addEventListener('load', () => image.classList.add('reveal'));
  for (const [position, frame] of frames.entries()) {
    frame.setAttribute('aria-haspopup', 'dialog');
    frame.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = frame;
      showFrame(position);
      viewer.showModal();
    });
  }
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => showFrame(index - 1));
  viewer.querySelector('.next').addEventListener('click', () => showFrame(index + 1));
  viewer.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      showFrame(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  image.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.pointerType === 'mouse') return;
    gesture = {id: e.pointerId, x: e.clientX, y: e.clientY};
    image.setPointerCapture(e.pointerId);
  });
  image.addEventListener('pointerup', e => {
    if (gesture?.id !== e.pointerId) return;
    const dx = e.clientX - gesture.x;
    const dy = e.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) showFrame(index + (dx < 0 ? 1 : -1));
  });
  image.addEventListener('pointercancel', () => { gesture = null; });
  viewer.addEventListener('close', () => {
    gesture = null;
    opener?.focus({preventScroll:true});
  });
})();
