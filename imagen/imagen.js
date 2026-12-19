// Impacte Con Imagen — ventana de detalle por servicio
(function () {
  'use strict';
  var modal = document.getElementById('modal');
  if (!modal) return;
  var title = document.getElementById('modal-title');
  var text = document.getElementById('modal-text');
  var wa = document.getElementById('modal-wa');
  var lastFocus = null;

  function open(btn) {
    var s = btn.getAttribute('data-servicio') || '';
    lastFocus = btn;
    title.textContent = s;
    text.textContent = 'Escríbenos por WhatsApp para conocer más sobre este servicio de Impacte Con Imagen.';
    wa.href = 'https://wa.me/573102181748?text=' + encodeURIComponent('Hola, quisiera información sobre el servicio de ' + s + ' de Impacte Con Imagen.');
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var c = modal.querySelector('.modal-close');
    if (c) c.focus();
  }
  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll('.im-service').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });
  modal.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

// Foto ampliada (lightbox) con anterior / siguiente, teclado y deslizar
(function () {
  'use strict';
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var img = document.getElementById('lightbox-img');
  var cap = document.getElementById('lightbox-caption');
  var count = document.getElementById('lightbox-count');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var idx = 0;
  var last = null;

  function show(i) {
    idx = (i + items.length) % items.length;
    var btn = items[idx];
    img.src = btn.getAttribute('data-lightbox');
    var im = btn.querySelector('img');
    img.alt = im ? im.alt : '';
    cap.textContent = btn.getAttribute('data-caption') || '';
    if (count) count.textContent = items.length > 1 ? (idx + 1) + ' / ' + items.length : '';
    img.classList.remove('is-changing');
    void img.offsetWidth;
    img.classList.add('is-changing');
  }
  function open(btn) {
    last = btn;
    show(items.indexOf(btn));
    lb.hidden = false;
    document.body.classList.add('modal-open');
    lb.querySelector('.im-lightbox-close').focus();
  }
  function close() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('modal-open');
    if (last) last.focus({ preventScroll: true });
  }
  items.forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });
  lb.addEventListener('click', function (e) {
    if (e.target.closest('[data-lb-close]')) close();
    else if (e.target.closest('[data-lb-prev]')) show(idx - 1);
    else if (e.target.closest('[data-lb-next]')) show(idx + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
  });
  var x0 = null, y0 = null;
  lb.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - x0, dy = t.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? idx + 1 : idx - 1);
  }, { passive: true });
})();
