/* JAVIER VERA ARANEDA — PORTAFOLIO (una sola página) */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     Referencias a elementos del DOM
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('.section[data-section]');
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const brandLink = document.querySelector('[data-nav-link]');
  const yearEl = document.getElementById('year');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. NAVEGACIÓN: una sola página con desplazamiento suave
     ------------------------------------------------------------------------ */
  function goTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
    closeMobileMenu();
  }

  navLinks.forEach((link) => link.addEventListener('click', () => goTo(link.dataset.target)));
  brandLink.addEventListener('click', (event) => {
    event.preventDefault();
    goTo('home');
  });

  // Marca en el menú la sección que se está leyendo
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.target === entry.target.id));
    });
  }, { rootMargin: '-40% 0px -59% 0px' });
  sections.forEach((section) => spy.observe(section));

  /* ------------------------------------------------------------------------
     2. MENÚ RESPONSIVE (HAMBURGUESA)
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    primaryNav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
  }

  function closeMobileMenu() {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
  }

  function toggleMobileMenu() {
    const isOpen = primaryNav.classList.contains('is-open');
    isOpen ? closeMobileMenu() : openMobileMenu();
  }

  navToggle.addEventListener('click', toggleMobileMenu);

  // Cierra el menú al presionar Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      closeMobileMenu();
      navToggle.focus();
    }
  });

  // Cierra el menú al hacer clic fuera de él (solo en vista móvil)
  document.addEventListener('click', (event) => {
    const clickedInsideNav = primaryNav.contains(event.target);
    const clickedToggle = navToggle.contains(event.target);
    if (!clickedInsideNav && !clickedToggle) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     3. BLOQUES QUE ENTRAN DESDE LOS LADOS
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -60px 0px' });

  sections.forEach((section) => {
    // Cada tarjeta se anima por separado, alternando izquierda y derecha
    section.querySelectorAll('.card-grid.reveal').forEach((grid) => {
      grid.classList.remove('reveal');
      grid.querySelectorAll('.card').forEach((card) => card.classList.add('reveal'));
    });
    section.querySelectorAll('.reveal').forEach((el, index) => {
      el.classList.add(index % 2 ? 'from-right' : 'from-left');
      revealObserver.observe(el);
    });
  });

  /* ------------------------------------------------------------------------
     4. CONTADORES ANIMADOS (se activan al llegar a ellos)
     ------------------------------------------------------------------------ */
  function animateCounter(el) {
    const target = parseInt(el.dataset.countTo, 10);
    const prefix = el.dataset.prefix || '';
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target.toLocaleString('es-CL')}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current.toLocaleString('es-CL')}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  });
  document.querySelectorAll('[data-count-to]').forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------------
     5. DETALLES VARIOS
     ------------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sombra sutil en la navbar al hacer scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.style.borderBottomColor = window.scrollY > 8
      ? 'rgba(255,255,255,0.08)'
      : 'transparent';
  });


  /* ------------------------------------------------------------------------
     6. CARGA DIFERIDA DE SENSASTREAMING
     ------------------------------------------------------------------------ */
  const sensa = document.querySelector('.sensa__frame');
  sensa.querySelector('button').addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = sensa.dataset.src;
    frame.title = 'Sitio de Sensastreaming';
    frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    sensa.replaceChildren(frame);
  });

});
