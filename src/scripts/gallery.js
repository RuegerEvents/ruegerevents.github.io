// Lightbox for event galleries: click a thumbnail to open a full-screen carousel.
// Keys: ← → to move, Esc to close. Swipe on touch screens.
(function () {
  var gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  var items = Array.prototype.slice.call(gallery.querySelectorAll('[data-gallery-item]'));
  if (!items.length) return;

  var index = 0;
  var lastFocus = null;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Galerie');
  box.hidden = true;
  box.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Schließen">&times;</button>' +
    '<button type="button" class="lightbox-prev" aria-label="Vorheriges Bild">&#8249;</button>' +
    '<figure class="lightbox-stage"><img class="lightbox-image" alt="" /></figure>' +
    '<button type="button" class="lightbox-next" aria-label="Nächstes Bild">&#8250;</button>' +
    '<div class="lightbox-counter" aria-live="polite"></div>';
  document.body.appendChild(box);

  var img = box.querySelector('.lightbox-image');
  var counter = box.querySelector('.lightbox-counter');
  var prevBtn = box.querySelector('.lightbox-prev');
  var nextBtn = box.querySelector('.lightbox-next');
  var closeBtn = box.querySelector('.lightbox-close');

  if (items.length < 2) {
    prevBtn.hidden = true;
    nextBtn.hidden = true;
  }

  function preload(i) {
    var pre = new Image();
    pre.src = items[(i + items.length) % items.length].href;
  }

  function show(i) {
    index = (i + items.length) % items.length;
    var thumb = items[index].querySelector('img');
    img.src = items[index].href;
    img.alt = thumb ? thumb.alt : '';
    counter.textContent = (index + 1) + ' / ' + items.length;
    preload(index + 1);
    preload(index - 1);
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.documentElement.classList.add('lightbox-open');
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.documentElement.classList.remove('lightbox-open');
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (item, i) {
    item.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(i);
    });
  });

  prevBtn.addEventListener('click', function () { show(index - 1); });
  nextBtn.addEventListener('click', function () { show(index + 1); });
  closeBtn.addEventListener('click', close);

  // A click on the dark backdrop closes; a click on the image does not.
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox-stage')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'Tab') {
      // Keep focus inside the dialog.
      var focusables = [closeBtn, prevBtn, nextBtn].filter(function (b) { return !b.hidden; });
      var pos = focusables.indexOf(document.activeElement);
      e.preventDefault();
      var next = e.shiftKey ? pos - 1 : pos + 1;
      focusables[(next + focusables.length) % focusables.length].focus();
    }
  });

  var touchX = null;
  var touchY = null;
  box.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? index + 1 : index - 1);
  });
})();
