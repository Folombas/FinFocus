document.addEventListener('DOMContentLoaded', () => {
  // Drawer toggle
  const menu = document.getElementById('ff-menu');
  const drawer = document.getElementById('ff-drawer');
  const overlay = document.getElementById('ff-overlay');
  const close = () => {
    drawer && drawer.classList.remove('open');
    overlay && overlay.classList.remove('open');
  };
  if (menu && drawer && overlay) {
    menu.addEventListener('click', () => {
      drawer.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // Theme button wiring
  const ffTheme = document.getElementById('ff-theme');
  const origTheme = document.getElementById('theme-toggle');
  if (ffTheme) {
    ffTheme.addEventListener('click', () => {
      if (origTheme) { origTheme.click(); return; }
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  // Snow button wiring
  const ffSnow = document.getElementById('ff-snow');
  if (ffSnow) {
    ffSnow.addEventListener('click', () => {
      const t = document.getElementById('snow-toggle');
      if (t) { t.click(); return; }
      const c = document.getElementById('snow-container');
      if (c) c.classList.toggle('active');
    });
  }
});
