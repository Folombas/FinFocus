document.addEventListener('DOMContentLoaded', () => {
  const TIPS = [
    'Составьте список подарков и бюджет заранее.',
    'Сравнивайте цены — «скидка» не всегда выгодна.',
    'Отложите 10% дохода на праздничные траты.',
    'Не берите кредит на праздник.',
    'Готовьте дома: салаты обходятся дешевле.',
    'Идите в магазин со списком и сытым.',
    'Используйте кэшбэк-карты для покупок.',
    'Откажитесь от импульсивных покупок.',
    'Сравнивайте цену за килограмм, а не за упаковку.',
    'Сделайте подарок своими руками — это ценно.',
    'Планируйте меню из 5–6 блюд, а не из 15.',
    'Покупайте сезонные продукты — они дешевле.',
    'Начните откладывать на подарки в ноябре.',
    'Проверьте подписки и отключите лишние.',
    'Заведите отдельный конверт на праздник.',
    'Не покупайте еду «на всякий случай».',
    'Запишите все траты за день — увидите лишнее.',
    'Выберите подарок из списка желаний друзей.',
    'Сравните цены в трёх магазинах.',
    'Используйте купоны и промокоды.',
    'Не тратьте на то, что не входит в бюджет.',
    'Определите «потолок» праздничных расходов.',
    'Разделите бюджет: стол, подарки, развлечения.',
    'Сделайте праздник дома, а не в дорогом кафе.',
    'Подарите впечатление, а не вещь.',
    'Следите за акциями, но покупайте осознанно.',
    'Проверьте, есть ли у вас подушка безопасности.',
    'Составьте план на январь уже сейчас.',
    'Не стесняйтесь обсуждать бюджет с семьёй.',
    'Ведите учёт праздничных трат.',
    'Встретьте Новый год без долгов — это главный подарок себе.'
  ];

  const grid = document.getElementById('advent-grid');
  const modal = document.getElementById('advent-modal');
  const modalDay = document.getElementById('advent-modal-day');
  const modalText = document.getElementById('advent-modal-text');
  const modalClose = document.getElementById('advent-modal-close');
  const progressText = document.getElementById('advent-progress-text');
  const resetBtn = document.getElementById('advent-reset');

  if (!grid) return;

  const KEY = 'finfocus-advent-opened';
  let opened = [];
  try { opened = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { opened = []; }

  function save() { localStorage.setItem(KEY, JSON.stringify(opened)); }

  function render() {
    grid.innerHTML = '';
    for (let d = 1; d <= 31; d++) {
      const day = document.createElement('div');
      day.className = 'advent-day' + (opened.includes(d) ? ' opened' : '');
      day.textContent = d;
      day.addEventListener('click', () => openDay(d));
      grid.appendChild(day);
    }
    if (progressText) progressText.textContent = `Открыто: ${opened.length} из 31`;
  }

  function openDay(d) {
    if (!opened.includes(d)) { opened.push(d); save(); render(); }
    if (modalDay) modalDay.textContent = `День ${d}`;
    if (modalText) modalText.textContent = TIPS[d - 1] || '';
    modal.classList.add('open');
  }

  function closeModal() { modal.classList.remove('open'); }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  if (resetBtn) resetBtn.addEventListener('click', () => {
    opened = []; save(); render();
  });

  render();
});
