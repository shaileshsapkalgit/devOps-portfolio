// Reveal each section as it scrolls into view
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('main section').forEach(s => seen.observe(s));
}
// Quantum-style network: moving particles that connect when close
(() => {
  const canvas = document.createElement('canvas');
  canvas.id = 'network';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LINK = 140;
  let dots = [];

  function setup() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const count = Math.min(100, Math.floor(innerWidth * innerHeight / 14000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach((a, i) => {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(125, 160, 255, ${0.45 * (1 - d / LINK)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
      ctx.fill();
    });
    if (!still) requestAnimationFrame(draw);
  }

  addEventListener('resize', () => { setup(); if (still) draw(); });
  setup();
  draw();
})();