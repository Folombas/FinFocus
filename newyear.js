document.addEventListener('DOMContentLoaded', () => {
  const song = ["🎄 ", "🎅 ", "🎆"];
  const tilt = (title) => {
    const el = document.querySelector('h1');
    if (el) {
      el.textContent = title;
    }
  };
  const title = document.title.replace(/ - Finfocus$/, '');
  tilt(title);
  const snow = () => {
    const f = document.createElement('div');
    f.className = 'snowflake';
    f.textContent = '❄';
    f.style.left = Math.random() * 100 + 'vw';
    f.style.animationDuration = (Math.random() * 5 + 5) + 's';
    f.style.fontSize = (Math.random() * 1 + 0.5) + 'em';
    f.style.opacity = Math.random() * 0.7 + 0.3;
    document.body.appendChild(f);
  };
  for (let i = 0; i < 30; i++) snow();
});