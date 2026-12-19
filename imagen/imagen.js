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

// Foto ampliada (lightbox)
(function () {
  'use strict';
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var img = document.getElementById('lightbox-img');
  var cap = document.getElementById('lightbox-caption');
  var last = null;
  function open(btn) {
    last = btn;
    img.src = btn.getAttribute('data-lightbox');
    cap.textContent = btn.getAttribute('data-caption') || '';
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
  document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });
  lb.addEventListener('click', function (e) { if (e.target.closest('[data-lb-close]')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
