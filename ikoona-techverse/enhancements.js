const visualStyles = document.createElement('link'); visualStyles.rel = 'stylesheet'; visualStyles.href = 'enhancements.css'; document.head.appendChild(visualStyles);
// Progressive interaction layer for IKOONA TechVerse
(() => {
  const revealTargets = document.querySelectorAll('.section-heading,.path-card,.university-copy,.university-panel,.course-card,.training-column,.approach-grid>div,.contact-copy,.enquiry-form');
  revealTargets.forEach((el, index) => { el.classList.add('reveal'); el.style.transitionDelay = `${(index % 4) * 75}ms`; });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add('is-visible'));
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));
  }
  const steps = [...document.querySelectorAll('.journey-step')];
  steps.forEach((step, index) => {
    step.setAttribute('tabindex', '0'); step.setAttribute('role', 'button');
    step.setAttribute('aria-label', `Journey step ${index + 1}: ${step.querySelector('b')?.textContent || ''}`);
    const activate = () => { steps.forEach(item => item.classList.remove('active')); step.classList.add('active'); };
    step.addEventListener('click', activate);
    step.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } });
  });
})();
