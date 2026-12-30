(() => {
  'use strict';

  /* 1. Offer tabs are initialized independently of optional page controls. */
  function initOfferTabs() {
    const section = document.querySelector('.offer-feature');
    if (!section) return;
    const tabs = Array.from(section.querySelectorAll('[role="tab"]'));
    const panels = Array.from(section.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || tabs.length !== panels.length) return;
    const byId = new Map(panels.map(panel => [panel.id, panel]));
    if (tabs.some(tab => !byId.has(tab.getAttribute('aria-controls')))) return;

    function activate(tab, focus = false) {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach(item => {
        const selected = item === tab;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(panel => {
        const selected = panel.id === targetId;
        panel.hidden = !selected;
        panel.classList.toggle('is-active', selected);
      });
      if (focus) tab.focus();
    }

    section.classList.add('offer-tabs-ready');
    const initial = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    const linked = tabs.find(tab => tab.hash === window.location.hash);
    activate(linked || initial);

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', event => {
        event.preventDefault();
        activate(tab);
      });
      tab.addEventListener('keydown', event => {
        let next = index;
        switch (event.key) {
          case 'ArrowDown':
          case 'ArrowRight': next = (index + 1) % tabs.length; break;
          case 'ArrowUp':
          case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = tabs.length - 1; break;
          case ' ':
          case 'Enter': event.preventDefault(); activate(tab); return;
          default: return;
        }
        event.preventDefault();
        activate(tabs[next], true);
      });
    });
  }

  /* 2. Mobile menu (safe when any optional control is absent). */
  function initMenu() {
    const button = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    const header = document.querySelector('.header-inner');
    if (!button || !nav || !header) return () => {};

    document.documentElement.classList.add('menu-enabled');
    function setMenu(open) {
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('open', open);
      header.classList.toggle('menu-open', open);
    }
    button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    const desktop = window.matchMedia('(min-width: 1025px)');
    const onDesktopChange = () => setMenu(false);
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktopChange);
    else if (desktop.addListener) desktop.addListener(onDesktopChange);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        button.focus();
      }
    });
    return () => setMenu(false);
  }

  /* 3. Optional search is initialized ONLY when the search form exists. */
  function initSearch(closeMenu) {
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    if (!form || !input || !results) return;

    form.addEventListener('submit', event => {
      event.preventDefault();
      const query = input.value.trim().toLowerCase();
      results.replaceChildren();
      if (!query) { results.hidden = true; return; }
      const matches = Array.from(document.querySelectorAll('[data-search]'))
        .filter(section => section.textContent.toLowerCase().includes(query));
      if (!matches.length) {
        results.textContent = 'No matching sections found.';
      } else {
        matches.forEach(section => {
          const link = document.createElement('a');
          link.href = '#' + section.id;
          link.textContent = section.querySelector('h1,h2').innerText.replace(/\n/g, ' ');
          link.addEventListener('click', () => {
            results.hidden = true;
            closeMenu();
            section.querySelectorAll('.reveal,.motion-unit').forEach(el => el.classList.add('visible','motion-visible'));
            section.classList.add('visible','motion-visible');
          });
          results.appendChild(link);
        });
      }
      results.hidden = false;
    });
    input.addEventListener('input', () => { results.hidden = true; });
    document.addEventListener('click', event => {
      if (!form.contains(event.target)) results.hidden = true;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') results.hidden = true;
    });
  }

  /* 4. Dropshipping-style scroll reveals: fade-ups with a natural stagger.
     No pinning, no scroll hijacking, no layout changes. */
  function initScrollMotion() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || reduced.matches) return;

    const units = new Set();
    const offerUnits = new Set();
    const shells = new Set();

    function addUnit(el, delay) {
      if (!el || el.closest('.offer-feature')) return;
      el.classList.add('motion-unit');
      if (delay !== undefined) el.style.setProperty('--scroll-delay', delay + 'ms');
      units.add(el);
    }

    function cascade(shellSelector, childSelector, gap = 105) {
      const shell = document.querySelector(shellSelector);
      if (!shell) return;
      const children = Array.from(shell.querySelectorAll(childSelector));
      if (!children.length) return;
      shell.classList.add('motion-shell');
      shells.add(shell);
      children.forEach((el, i) => addUnit(el, Math.min(i * gap, 360)));
    }

    // Reveal textual elements one by one while the layout and card backgrounds stay stable.
    cascade('.who-section .copy', 'h2,p', 110);
    cascade('.founder-feature', '.founder-identity h2,.founder-accent,.founder-identity h3,.founder-role,.founder-story p', 85);
    cascade('.mission', 'h2,.mission-grid p', 120);
    cascade('.why', 'h2,.why-grid li', 65);
    cascade('.future-banner', '.future-banner-copy h2,.future-banner-copy p,.future-banner-button', 120);
    cascade('.commitment', '.commitment-icon,.commitment-copy,.btn', 100);

    // Other approved cards/images/footer columns reveal as complete groups.
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.closest('.offer-feature')) {
        // Offer retains its independent approved animation and grid.
        offerUnits.add(el);
      } else if (!shells.has(el)) {
        addUnit(el);
      }
    });

    const all = [...units, ...offerUnits];
    if (!all.length) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        el.classList.add('visible','motion-visible');
        observer.unobserve(el);
      }
    }, { threshold: 0.07, rootMargin: '0px 0px -12px 0px' });

    document.documentElement.classList.add('js','scroll-motion-ready');
    all.forEach(el => observer.observe(el));

    // Keyboard and deep links must never leave interactive content invisible.
    document.addEventListener('focusin', event => {
      const el = event.target.closest?.('.motion-unit,.offer-feature .reveal');
      if (el) {
        el.classList.add('visible','motion-visible');
        observer.unobserve(el);
      }
    });
    const revealLinked = () => {
      if (!window.location.hash) return;
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      if (target.matches('.motion-unit,.reveal')) target.classList.add('visible','motion-visible');
      target.querySelectorAll('.motion-unit,.reveal').forEach(el => el.classList.add('visible','motion-visible'));
    };
    window.addEventListener('hashchange', revealLinked);
    revealLinked();
  }

  // Each module is independent. No missing search form can stop the Offer tabs.
  initOfferTabs();
  const closeMenu = initMenu();
  initSearch(closeMenu);
  initScrollMotion();
})();
