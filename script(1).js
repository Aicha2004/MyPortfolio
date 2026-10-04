(() => {
  'use strict';

  const themeButtons = [...document.querySelectorAll('[data-theme-choice]')];
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    try { localStorage.setItem('aicha-theme', theme); } catch (_) { /* Optional persistence. */ }
  };
  themeButtons.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));
  setTheme(document.documentElement.dataset.theme || 'ai');

  const topbar = document.getElementById('topbar');
  const scrollTopBtn = document.getElementById('scrollTop');
  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];

  const onScroll = () => {
    const y = window.scrollY;
    topbar?.classList.toggle('scrolled', y > 30);
    scrollTopBtn?.classList.toggle('show', y > 500);

    const position = y + 140;
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      link.classList.toggle('active', position >= top && position < bottom);
    });
  };

  document.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('mainNav');
      if (nav?.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  const filterButtons = document.querySelectorAll('.project-filter');
  const projects = document.querySelectorAll('.project-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;

      projects.forEach(project => {
        const match = filter === 'all' || project.dataset.category === filter;
        project.classList.toggle('project-hidden', !match);
      });
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if (window.AOS) {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }
})();
