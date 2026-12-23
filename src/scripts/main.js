/**
 * Mulheres Plenas — interações leves, sem dependências.
 * 1. Revelação suave ao rolar
 * 2. Estado do cabeçalho ao rolar
 * 3. Menu móvel acessível
 * 4. Destaque do item de navegação conforme a seção visível
 * 5. Abertura de presente (uma vez, no primeiro hover dos links sociais)
 */

const doc = document.documentElement;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------------------------------------------------------------- */
/* 1. Revelação ao rolar                                                      */
/* -------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll('[data-reveal]');

if (revealElements.length > 0) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
}

/* -------------------------------------------------------------------------- */
/* 2. Cabeçalho ao rolar                                                      */
/* -------------------------------------------------------------------------- */
const header = document.querySelector('[data-header]');

if (header) {
  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* -------------------------------------------------------------------------- */
/* 3. Menu móvel                                                              */
/* -------------------------------------------------------------------------- */
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const menuLabel = document.querySelector('[data-menu-label]');

if (menuToggle && mobileNav) {
  const menuLabelDefault = menuLabel ? menuLabel.textContent : 'Menu';
  const backgroundRegions = document.querySelectorAll('main, .site-footer');
  const desktopQuery = window.matchMedia('(min-width: 1024px)');
  const focusableSelector = 'a[href], button:not([disabled])';
  let menuOpen = false;

  const setMenu = (open, restoreFocus = true) => {
    if (menuOpen === open) return;
    menuOpen = open;

    doc.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.toggleAttribute('inert', !open);

    if (menuLabel) menuLabel.textContent = open ? 'Fechar' : menuLabelDefault;

    backgroundRegions.forEach((region) => {
      region.toggleAttribute('inert', open);
    });

    if (open) {
      const firstLink = mobileNav.querySelector(focusableSelector);
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  };

  menuToggle.addEventListener('click', () => setMenu(!menuOpen));

  mobileNav.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false, false));
  });

  document.addEventListener('keydown', (event) => {
    if (!menuOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setMenu(false);
      return;
    }

    // Mantém o foco dentro do painel enquanto o menu está aberto
    if (event.key === 'Tab') {
      const focusable = Array.from(mobileNav.querySelectorAll(focusableSelector)).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!mobileNav.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  desktopQuery.addEventListener('change', (event) => {
    if (event.matches && menuOpen) setMenu(false, false);
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Destaque do item de navegação (scrollspy)                               */
/* -------------------------------------------------------------------------- */
const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));

if (navLinks.length > 0) {
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navLink))
    .filter((section) => section !== null);

  if (sections.length > 0) {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;

      const headerHeight = header ? header.offsetHeight : 72;
      const offset = headerHeight + Math.min(window.innerHeight * 0.3, 230);
      let currentId = '';

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) currentId = section.id;
      });

      const atBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
      if (atBottom) currentId = sections[sections.length - 1].id;

      navLinks.forEach((link) => {
        const isActive = link.dataset.navLink === currentId;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate);
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Abertura de presente no primeiro hover dos links sociais                */
/* -------------------------------------------------------------------------- */
if (!prefersReducedMotion) {
  document.querySelectorAll('[data-gift]').forEach((pill) => {
    pill.addEventListener(
      'pointerenter',
      (event) => {
        if (event.pointerType === 'touch' || pill.dataset.gifted === 'true') return;
        pill.dataset.gifted = 'true';
        pill.classList.add('is-unwrapping');
        window.setTimeout(() => pill.classList.remove('is-unwrapping'), 1000);
      },
    );
  });
}
