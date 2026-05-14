const prefersLight = window.matchMedia('(prefers-color-scheme: light)');
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

function setTheme(isLight) {
  if (isLight) {
    root.classList.add('light');
    toggle.textContent = '☼';
  } else {
    root.classList.remove('light');
    toggle.textContent = '☾';
  }
}

// initial theme
setTheme(prefersLight.matches);

// toggle click
if (toggle) {
  toggle.addEventListener('click', () => {
    const useLight = !root.classList.contains('light');
    setTheme(useLight);
  });
}

// respond to system changes
prefersLight.addEventListener('change', (e) => setTheme(e.matches));

// smooth scroll for anchors
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const el = document.querySelector(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// reduce motion respect
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (reduceMotion.matches) {
  document.querySelectorAll('*').forEach((el) => {
    el.style.scrollBehavior = 'auto';
    el.classList.remove('fade-in');
  });
}
