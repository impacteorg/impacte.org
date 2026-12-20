// Impacte Psicología — interacciones básicas
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = 'https://wa.me/573005093262';
  function waLink(msg) { return WA + '?text=' + encodeURIComponent(msg); }

  // Menú móvil
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  // Sombra del header al hacer scroll + botón volver arriba
  var header = document.querySelector('.site-header');
  var toTop = document.getElementById('to-top');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (toTop) toTop.hidden = window.scrollY < 600;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      var brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  // Animaciones al aparecer
  var reveals = document.querySelectorAll('.reveal');
  reveals.forEach(function (el) {
    var d = el.getAttribute('data-delay');
    if (d) el.style.setProperty('--d', d + 'ms');
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Desplazamiento suave + resaltado ----------
  function highlight(el) {
    if (!el) return;
    el.classList.remove('is-highlight');
    void el.offsetWidth;
    el.classList.add('is-highlight');
    setTimeout(function () { el.classList.remove('is-highlight'); }, 2500);
  }
  function goTo(target, opts) {
    if (!target) return;
    opts = opts || {};
    if (target.tagName === 'DETAILS') target.open = true;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: opts.block || 'start' });
    highlight(opts.highlightEl || target);
    if (!target.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SUMMARY)$/.test(target.tagName)) target.setAttribute('tabindex', '-1');
    setTimeout(function () { try { target.focus({ preventScroll: true }); } catch (e) {} }, reduce ? 0 : 650);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    if (history.pushState) history.pushState(null, '', '#' + id); else window.location.hash = id;
    var hl = target;
    if (target.classList.contains('empresarial')) hl = target;
    goTo(target, { highlightEl: hl });
  });

  // Abrir el detalle de Psicología clínica empresarial al llegar desde el enlace
  function openEmpresarial() {
    if (window.location.hash === '#clinica-empresarial') {
      var det = document.getElementById('clinica-empresarial');
      if (det) det.open = true;
    }
  }
  window.addEventListener('hashchange', openEmpresarial);
  openEmpresarial();

  // Resaltar enlace activo
  var sections = document.querySelectorAll('main section[id]');
  var links = document.querySelectorAll('.nav a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { so.observe(s); });
  }

  // ---------- Presentación de imágenes del hero ----------
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  if (slides.length > 1) {
    var current = 0, timer = null;
    var show = function (i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === current); });
      dots.forEach(function (d, k) {
        d.classList.toggle('is-active', k === current);
        d.setAttribute('aria-pressed', k === current ? 'true' : 'false');
      });
    };
    var start = function () {
      if (reduce || timer) return;
      timer = setInterval(function () { show(current + 1); }, 5500);
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { show(k); stop(); start(); });
    });
    var stage = document.querySelector('.hero-stage');
    if (stage) {
      stage.addEventListener('mouseenter', stop);
      stage.addEventListener('mouseleave', start);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    start();
  }

  // ---------- Ventana de detalle (modal) ----------
  var modal = document.getElementById('modal');
  var modalTitle = document.getElementById('modal-title');
  var modalText = document.getElementById('modal-text');
  var modalKicker = document.getElementById('modal-kicker');
  var modalWa = document.getElementById('modal-wa');
  var modalLink = document.getElementById('modal-link');
  var lastFocus = null;

  function openModal(data, trigger) {
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    modalKicker.textContent = data.kicker || '';
    modalTitle.textContent = data.title || '';
    modalText.textContent = data.text || '';
    modalWa.href = waLink(data.wa || ('Hola, quisiera información sobre ' + (data.title || 'sus servicios') + '.'));
    modalWa.textContent = data.waLabel || 'Agenda tu cita por WhatsApp';
    if (data.link) {
      modalLink.hidden = false;
      modalLink.href = data.link;
      modalLink.textContent = data.linkLabel || 'Ver más';
    } else {
      modalLink.hidden = true;
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeModal();
      var l = e.target.closest('#modal-link');
      if (l) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
      if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(modal.querySelectorAll('button, a[href]'), function (el) { return !el.hidden && el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // ---------- Sub-ítems de servicios como botones ----------
  var AREAS = {
    'servicio-clinica': 'Psicología Clínica',
    'servicio-educativa': 'Psicología Educativa',
    'servicio-organizacional': 'Psicología Organizacional',
    'servicio-deportiva': 'Psicología Deportiva'
  };
  document.querySelectorAll('.service-card').forEach(function (card) {
    var area = AREAS[card.id] || 'nuestros servicios';
    card.querySelectorAll('.tag-list li, .check-list li').forEach(function (li) {
      if (li.querySelector('button, a')) return;
      var label = li.textContent.trim();
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tap-btn';
      btn.textContent = label;
      if (li.parentElement.classList.contains('check-list')) {
        var arrow = document.createElement('span');
        arrow.className = 'tap-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '›';
        btn.appendChild(arrow);
      }
      btn.setAttribute('aria-haspopup', 'dialog');
      li.textContent = '';
      li.appendChild(btn);
      var sub = li.closest('.service-sub');
      var group = sub ? (sub.querySelector('h4') || {}).textContent : '';
      btn.addEventListener('click', function () {
        var text;
        if (group) {
          text = label + ' hace parte de "' + group.trim() + '" en el servicio de ' + area + ' de Impacte Psicología. Escríbenos por WhatsApp para conocer más detalles y agendar.';
        } else {
          text = 'En Impacte Psicología brindamos acompañamiento en ' + label.toLowerCase() + ' dentro de nuestro servicio de ' + area + '. Escríbenos por WhatsApp para conocer más detalles y agendar tu cita.';
        }
        if (card.id === 'servicio-deportiva') {
          text = label + ' hace parte del servicio de Psicología Deportiva de Impacte Psicología, con acompañamiento desde el ámbito individual a los jugadores de alto rendimiento. Escríbenos por WhatsApp para conocer más detalles.';
        }
        var data = {
          kicker: area + (group ? ' · ' + group.trim() : ''),
          title: label,
          text: text,
          wa: 'Hola, quisiera información sobre ' + label + ' (' + area + ').'
        };
        if (/bienestar/i.test(label)) {
          data.link = '#clinica-empresarial';
          data.linkLabel = 'Ver Psicología clínica empresarial';
        }
        openModal(data, btn);
      });
    });
  });

  // ---------- Principios: girar ----------
  document.querySelectorAll('.flip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-flipped');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  // ---------- Línea de tiempo: expandir ----------
  document.querySelectorAll('.t-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
    });
  });
  var retro = document.querySelector('[data-modal="retro"]');
  if (retro) {
    retro.addEventListener('click', function () {
      openModal({
        kicker: '¿Cómo lo hacemos?',
        title: 'Retroalimentación',
        text: 'Durante todo el proceso hay retroalimentación permanente, desde la observación hasta el cierre, para revisar los avances contigo.',
        wa: 'Hola, quisiera información sobre el proceso de acompañamiento en Impacte Psicología.'
      }, retro);
    });
  }

  // ---------- Cómo llegar: expandir ----------
  document.querySelectorAll('.llegar-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
      var more = btn.querySelector('.llegar-more');
      if (more) more.firstChild.nodeValue = open ? 'Ver cómo empezar ' : 'Ocultar ';
    });
  });

  // ---------- Tarjetas clicables que abren detalle ----------
  function makeCardButton(el, handler) {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-haspopup', 'dialog');
    el.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      handler(el);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(el); }
    });
  }

  document.querySelectorAll('.client-card').forEach(function (card) {
    var name = (card.querySelector('.client-name') || {}).textContent || '';
    makeCardButton(card, function () {
      var city = (card.querySelector('.client-city') || {}).textContent || '';
      openModal({
        kicker: 'Instituciones y empresas que han trabajado con Impacte',
        title: name.trim(),
        text: name.trim() + (city ? ' · ' + city.trim() : '') + '. Hace parte de las instituciones y empresas que han trabajado con Impacte Psicología. ¿Tu institución o empresa quiere trabajar con nosotros? Escríbenos.',
        wa: 'Hola, quisiera información sobre los servicios de Impacte Psicología para instituciones o empresas.',
        waLabel: 'Escríbenos por WhatsApp',
        link: '#servicios',
        linkLabel: 'Ver servicios'
      }, card);
    });
  });

  var ALIADOS = {
    'Fonoaudiología': 'La fonoaudiología es el área de la salud que se ocupa de la comunicación, el lenguaje, el habla, la voz y la audición.',
    'Terapia Ocupacional': 'La terapia ocupacional acompaña a las personas para favorecer su participación en las actividades de la vida diaria.',
    'Neuropsicología': 'La neuropsicología estudia la relación entre el funcionamiento del cerebro y los procesos cognitivos, emocionales y conductuales.',
    'Docente de inglés': 'Acompañamiento en el aprendizaje del idioma inglés.',
    'Editorial Manual Moderno': 'Editorial especializada en publicaciones de psicología y ciencias de la salud.'
  };
  document.querySelectorAll('.aliado').forEach(function (el) {
    makeCardButton(el, function () {
      var name = (el.querySelector('span:last-child') || el).textContent.trim();
      openModal({
        kicker: 'Aliado estratégico',
        title: name,
        text: name + ' es uno de los aliados estratégicos de Impacte Psicología para el trabajo interdisciplinario. ' + (ALIADOS[name] || ''),
        wa: 'Hola, quisiera información sobre ' + name + ' como aliado de Impacte Psicología.',
        waLabel: 'Escríbenos por WhatsApp'
      }, el);
    });
  });

  document.querySelectorAll('.mv-card').forEach(function (el) {
    makeCardButton(el, function () {
      var h = el.querySelector('h3');
      var p = el.querySelector('p');
      openModal({
        kicker: 'Quiénes somos',
        title: h ? h.textContent.trim() : '',
        text: p ? p.textContent.trim() : '',
        wa: 'Hola, quisiera más información sobre Impacte Psicología.',
        waLabel: 'Escríbenos por WhatsApp',
        link: '#servicios',
        linkLabel: 'Ver servicios'
      }, el);
    });
  });

  // Consultorio virtual
  document.querySelectorAll('.location-card').forEach(function (el) {
    var h = el.querySelector('h3');
    if (!h || !/virtual/i.test(h.textContent)) return;
    makeCardButton(el, function () {
      openModal({
        kicker: 'Ubicación',
        title: 'Consultorio virtual',
        text: 'También contamos con atención en consultorio virtual. Escríbenos por WhatsApp para más información.',
        wa: 'Hola, quisiera información sobre el consultorio virtual de Impacte Psicología.',
        waLabel: 'Escríbenos por WhatsApp'
      }, el);
    });
  });
  // Tarjeta de la sede: clic en cualquier parte abre Google Maps (salvo enlaces)
  var MAPS = 'https://www.google.com/maps/search/?api=1&query=Carrera+8+%23+19-34%2C+Bogot%C3%A1';
  document.querySelectorAll('.location-card').forEach(function (el) {
    var h = el.querySelector('h3');
    if (!h || !/Sede/i.test(h.textContent)) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      window.open(MAPS, '_blank', 'noopener');
    });
  });
})();
