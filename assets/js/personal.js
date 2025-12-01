(function () {
  const body = document.body;
  const toggleTheme = () => {
    const next = body.classList.contains('light') ? '' : 'light';
    if (next) {
      body.classList.add('light');
    } else {
      body.classList.remove('light');
    }
    localStorage.setItem('personal-theme', next || 'dark');
  };

  const initTheme = () => {
    const saved = localStorage.getItem('personal-theme');
    if (saved === 'light') {
      body.classList.add('light');
    }
  };

  const initScrollReveal = () => {
    const items = document.querySelectorAll('[data-animate]');
    if (!('IntersectionObserver' in window) || !items.length) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    items.forEach((el) => observer.observe(el));
  };

  const initSmoothAnchor = () => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollReveal();
    initSmoothAnchor();

    const themeToggle = document.querySelector('#theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }
  });
})();
