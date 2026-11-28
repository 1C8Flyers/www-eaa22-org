(() => {
  const viewer = document.querySelector('.photo-viewer');
  const photos = Array.from(document.querySelectorAll('[data-gallery-photo]'));
  if (!viewer || !photos.length || typeof viewer.showModal !== 'function') return;

  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const count = viewer.querySelector('[data-gallery-count]');
  const previous = viewer.querySelector('[data-gallery-prev]');
  const next = viewer.querySelector('[data-gallery-next]');
  const close = viewer.querySelector('[data-gallery-close]');
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    const thumbnail = link.querySelector('img');
    image.alt = thumbnail.alt;
    image.src = link.href;
    const sourceCaption = link.closest('figure').querySelector('figcaption');
    caption.replaceChildren(...Array.from(sourceCaption?.childNodes ?? [], (node) => node.cloneNode(true)));
    caption.hidden = !caption.textContent.trim();
    count.textContent = `${current + 1} / ${photos.length}`;
  }

  previous.disabled = next.disabled = photos.length === 1;
  photos.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      viewer.showModal();
      close.focus();
    });
  });
  previous.addEventListener('click', () => showPhoto(current - 1));
  next.addEventListener('click', () => showPhoto(current + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  viewer.addEventListener('close', () => opener?.focus());
})();
