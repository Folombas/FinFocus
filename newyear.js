document.addEventListener('DOMContentLoaded', () => {
  // 1. Гирлянда
  const garland = document.createElement('div');
  garland.className = 'garland';
  for (let i = 0; i < 20; i++) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    garland.appendChild(bulb);
  }
  document.body.prepend(garland);

  // 2. Снежинки
  for (let i = 0; i < 30; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = (Math.random() * 5 + 5) + 's';
    snowflake.style.fontSize = (Math.random() * 1 + 0.5) + 'em';
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    snowflake.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(snowflake);
  }

  // 3. Ёлка и снеговик на главной
  const isHome = window.location.pathname === '/FinFocus/' || window.location.pathname === '/FinFocus/index.html';
  if (isHome) {
    const main = document.querySelector('main') || document.body;

    const tree = document.createElement('div');
    tree.className = 'xmas-tree';
    const star = document.createElement('div');
    star.className = 'star';
    tree.appendChild(star);
    main.prepend(tree);

    const snowman = document.createElement('div');
    snowman.className = 'snowman';
    snowman.textContent = '☃️';
    main.prepend(snowman);
  }
});
