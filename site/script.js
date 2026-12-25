const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch { root.dataset.theme = 'dark'; }
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

// Reveal each page as it scrolls into view
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('main section').forEach(s => seen.observe(s));
}
