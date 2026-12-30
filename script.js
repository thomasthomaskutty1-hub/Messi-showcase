const scrollProgress = document.getElementById('scrollProgress');
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
});
window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});
document.querySelectorAll('.h-num').forEach((counter) => {
  const target = +counter.getAttribute('data-target');
  let current = 0;
  const timer = setInterval(() => {
    current += Math.ceil(target / 60);
    if (current >= target) { counter.textContent = target; clearInterval(timer); }
    else { counter.textContent = current; }
  }, Math.max(Math.floor(1800 / target), 15));
});
const stepCards = document.querySelectorAll('.step-card');
const eraImages = document.querySelectorAll('.era-img');
const watermark = document.getElementById('eraWatermark');
const eraObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const activeStep = entry.target.getAttribute('data-step');
      const newWatermark = entry.target.getAttribute('data-watermark');
      stepCards.forEach((c) => c.classList.remove('active'));
      entry.target.classList.add('active');
      eraImages.forEach((img) => {
        img.classList.toggle('active', img.getAttribute('data-step') === activeStep);
      });
      if (watermark && newWatermark) watermark.textContent = newWatermark;
    }
  });
}, { threshold: 0.55 });
stepCards.forEach((card) => eraObserver.observe(card));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(1000px) rotateX(${(-y / 25).toFixed(2)}deg) rotateY(${(x / 25).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; });
});
