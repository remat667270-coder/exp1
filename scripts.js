// Theme toggle and small utilities for the landing page
(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const YEAR = document.getElementById('year');

  // Set year
  if (YEAR) YEAR.textContent = new Date().getFullYear();

  // Read stored preference
  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      themeIcon.textContent = 'light_mode';
    } else {
      document.documentElement.classList.remove('dark');
      themeIcon.textContent = 'dark_mode';
    }
  }

  function detectSystemPref() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Initialize theme
  (function initTheme() {
    const stored = getStoredTheme();
    const theme = stored || detectSystemPref();
    applyTheme(theme);
  })();

  // Toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const isDark = document.documentElement.classList.contains('dark');
      const next = isDark ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // ignore
      }
      applyTheme(next);
    });
  }

  // Smooth scroll for anchor links
  document.addEventListener('click', function (ev) {
    const a = ev.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    ev.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Accessibility: allow keyboard to focus floating nav elements nicely
  const dock = document.querySelector('nav.fixed');
  if (dock) {
    dock.querySelectorAll('a').forEach((el) => el.setAttribute('tabindex', '0'));
  }
  
  // Position decorative images with class `decor-random` at random locations on large viewports
  function placeDecorativesRandomly() {
    const decorels = Array.from(document.querySelectorAll('.decor-random'));
    if (!decorels.length) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Only position randomly on large screens (desktop)
    if (width < 1024) {
      decorels.forEach(el => el.classList.add('hidden'));
      return;
    }
    decorels.forEach((el, idx) => {
      el.classList.remove('hidden');
      // Compute a safe margin so images don't sit off-screen
      const margin = 80;
      const elw = el.offsetWidth || 140;
      const elh = el.offsetHeight || 140;
      const maxX = Math.max(margin, width - elw - margin);
      const maxY = Math.max(margin, height - elh - margin);
      // Use a seeded-ish random based on index and time for slightly different but stable positions on resize
      const seed = (Date.now() % 1000) + idx * 37;
      const rndX = Math.abs(Math.sin(seed)) % 1;
      const rndY = Math.abs(Math.cos(seed + 13)) % 1;
      const x = Math.floor(margin + rndX * (maxX - margin));
      const y = Math.floor(margin + rndY * (maxY - margin));
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      // Allow clicking to open the intended image link — data-img-url is a placeholder to replace
      const link = el.getAttribute('data-img-url');
      if (link && link !== 'PUT_IMAGE_URL_HERE' && link !== '#') {
        el.setAttribute('href', link);
      } else {
        // keep anchor inert until user replaces the placeholder
        el.setAttribute('href', '#');
      }
    });
  }

  // Run on load and resize
  window.addEventListener('load', placeDecorativesRandomly);
  window.addEventListener('resize', function () {
    // small debounce
    clearTimeout(window.__vc_decor_timer);
    window.__vc_decor_timer = setTimeout(placeDecorativesRandomly, 120);
  });
})();
