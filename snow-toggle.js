(function() {
  window.addEventListener('load', () => {
    const flakes = Array.from(document.querySelectorAll('.snowflake'));
    if (!flakes.length) return;

    const container = document.createElement('div');
    container.id = 'snow-container';
    document.body.appendChild(container);

    flakes.forEach(f => {
      const target = parseFloat(f.style.opacity) || 0.6;
      f.dataset.targetOpacity = target;
      f.style.setProperty('--target-opacity', target);
      f.style.opacity = '';
      container.appendChild(f);
    });

    const btn = document.createElement('button');
    btn.id = 'snow-toggle';
    btn.className = 'snow-toggle';
    btn.setAttribute('aria-label', 'Включить снег');
    btn.setAttribute('aria-pressed', 'false');
    btn.title = 'Снег';
    btn.textContent = '❄️';
    document.body.appendChild(btn);

    function applyState(enabled) {
      container.classList.toggle('active', enabled);
      btn.textContent = enabled ? '🌨️' : '❄️';
      btn.classList.toggle('on', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      localStorage.setItem('finfocus-snow', enabled ? '1' : '0');
    }

    let saved = localStorage.getItem('finfocus-snow');
    let enabled = saved === '1';
    applyState(enabled);

    btn.addEventListener('click', () => {
      enabled = !enabled;
      applyState(enabled);
    });
  });
})();
