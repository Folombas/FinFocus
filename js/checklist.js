// @ts-check
/* Чек-лист финансовой безопасности: 12 пунктов, прогресс в localStorage. */
(function () {
'use strict';
var KEY = 'finfocus-checklist';
var ITEMS = [["Учёт трат","Хотя бы месяц записываешь все траты: приложение банка, таблица или бумажка."],["Бюджет 50/30/20","Доход разделён на обязательное, желания и сбережения, и ты знаешь свои проценты."],["Подушка от 3 месячных расходов","Деньги лежат отдельно от зарплатной карты и снимаются за один день."],["Нет просроченным долгам","Нет платежей с просрочкой, по каждому кредиту знаешь дату и сумму платежа."],["ПСК по кредитам проверена","По каждому кредиту знаешь полную стоимость, а не только ежемесячный платёж."],["Никаких микрозаймов","МФО не используются даже «до зарплаты, на день»."],["Подписки почищены","Все списания проверены, неиспользуемые подписки отключены."],["Финансовые пароли и 2FA","Отдельные пароли на банк и госуслуги, включена двухфакторная аутентификация."],["Копия документов и контактов","Документы оцифрованы, номера банков и контакты экстренных служб записаны."],["Хотя бы один источник дохода кроме зарплаты","Подработка, проценты, аренда: если основной поток встанет, есть запасной."],["Страховка на катастрофы","ОСАГО есть, к критичному: здоровье, жильё, ответственность, есть хоть какая-то защита."],["Финансовая цель на 12 месяцев","Есть конкретная цель с суммой и датой, и она не «откладывать, сколько получится»."]];

function state() {
    try {
        var raw = localStorage.getItem(KEY);
        var arr = raw ? JSON.parse(String(raw)) : [];
        return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
}

function save(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
}

function render() {
    var list = document.getElementById('clList');
    var bar = document.getElementById('clBar');
    var status = /** @type {HTMLElement|null} */ (document.getElementById('clStatus'));
    if (!list || !bar || !status) return;
    var done = state();
    list.textContent = '';
    var n = 0;
    ITEMS.forEach(function (item, idx) {
        var label = /** @type {HTMLLabelElement} */ (document.createElement('label'));
        label.className = 'cl-item';
        var box = /** @type {HTMLInputElement} */ (document.createElement('input'));
        box.type = 'checkbox';
        box.checked = done.indexOf(idx) !== -1;
        box.addEventListener('change', function () {
            var arr = state();
            var i = arr.indexOf(idx);
            if (box.checked && i === -1) arr.push(idx);
            if (!box.checked && i !== -1) arr.splice(i, 1);
            save(arr);
            render();
        });
        var span = /** @type {HTMLElement} */ (document.createElement('span'));
        span.textContent = '';
        var strong = /** @type {HTMLElement} */ (document.createElement('strong'));
        strong.textContent = item[0] + '. ';
        var text = document.createTextNode(item[1]);
        span.appendChild(strong);
        span.appendChild(text);
        label.appendChild(box);
        label.appendChild(span);
        list.appendChild(label);
        if (box.checked) n += 1;
    });
    var pct = Math.round(n / ITEMS.length * 100);
    bar.setAttribute('aria-valuenow', String(pct));
    bar.textContent = pct + '%';
    bar.style.backgroundSize = pct + '% 100%';
    if (pct === 100) status.textContent = 'Все 12 пунктов: финансовая безопасность на базовом уровне собрана.';
    else status.textContent = 'Готово ' + n + ' из 12. Следующий пункт: ' + (ITEMS.find(function (it, i) { return done.indexOf(i) === -1; }) || ['', ''])[0] + '.';
}

document.addEventListener('DOMContentLoaded', function () {
    var reset = document.getElementById('clReset');
    if (reset) reset.addEventListener('click', function () { save([]); render(); });
    render();
});
})();
