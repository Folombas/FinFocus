document.addEventListener('DOMContentLoaded', () => {
  const gifts = document.getElementById('gifts');
  const table = document.getElementById('table');
  const fun = document.getElementById('fun');
  const totalOut = document.getElementById('totalOut');
  const incomeOut = document.getElementById('incomeOut');
  const verdict = document.getElementById('verdict');

  if (!gifts || !table || !fun) return;

  const fmt = n => n.toLocaleString('ru-RU') + ' ₽';

  function getIncome() {
    const raw = localStorage.getItem('finfocus-income');
    const income = parseInt(raw, 10);
    return Number.isFinite(income) && income > 0 ? income : 0;
  }

  function update() {
    const g = parseInt(gifts.value, 10) || 0;
    const t = parseInt(table.value, 10) || 0;
    const f = parseInt(fun.value, 10) || 0;
    document.getElementById('giftsOut').textContent = fmt(g);
    document.getElementById('tableOut').textContent = fmt(t);
    document.getElementById('funOut').textContent = fmt(f);

    const total = g + t + f;
    totalOut.textContent = fmt(total);

    const income = getIncome();
    incomeOut.textContent = income ? fmt(income) : 'не указан';

    verdict.className = 'callout';
    if (!income) {
      verdict.textContent = 'Укажите доход в разделе «Бюджет», чтобы получить оценку.';
      return;
    }
    const share = total / income;
    if (share <= 0.3) {
      verdict.textContent = '✅ Отличный бюджет! Праздник не ударит по кошельку.';
      verdict.classList.add('callout-blue');
    } else if (share <= 0.5) {
      verdict.textContent = '⚠️ Праздник съест почти половину дохода — стоит урезать одну из статей.';
      verdict.classList.add('callout-green');
    } else {
      verdict.textContent = '🚨 Слишком дорого! Урежьте подарки или стол, чтобы не брать кредит.';
      verdict.classList.add('callout-red');
    }
  }

  [gifts, table, fun].forEach(el => el.addEventListener('input', update));
  update();
});
