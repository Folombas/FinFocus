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
});
