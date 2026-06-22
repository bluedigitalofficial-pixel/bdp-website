// Blue Digital Pixel - Animations & Interactions
(function(){
  // Intersection Observer for fade animations
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.1});

  document.querySelectorAll('[data-animate]').forEach(el => obs.observe(el));

  // Smooth counter animation
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || el.textContent);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if(current >= target) {
        el.textContent = el.dataset.suffix ? target + el.dataset.suffix : target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      }
    }, 16);
  }

  // Mobile nav toggle
  const menuBtn = document.querySelector('.nav-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if(menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Add active state to current nav link
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    if(link.getAttribute('href') === currentPath || 
       (currentPath.includes(link.getAttribute('href')) && link.getAttribute('href') !== '/')) {
      link.classList.add('active');
    }
  });
})();