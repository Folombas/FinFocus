// @ts-check
/* Сложный процент с ежемесячными пополнениями и капитализацией. */
(function () {
'use strict';
var FF = /** @type {any} */ (window).FF || {};

function byId(id) {
    return /** @type {HTMLInputElement|null} */ (document.getElementById(id));
}

function calc() {
    var out = /** @type {HTMLElement|null} */ (document.getElementById('vkOut'));
    var table = /** @type {HTMLElement|null} */ (document.getElementById('vkTable'));
    if (!out) return;
    var start = FF.parseNum(byId('vkStart') && byId('vkStart').value);
    var month = FF.parseNum(byId('vkMonth') && byId('vkMonth').value);
    var rate = FF.parseNum(byId('vkRate') && byId('vkRate').value);
    var years = Math.round(FF.parseNum(byId('vkYears') && byId('vkYears').value));
    if (years <= 0 || years > 50) { out.textContent = '⚠️ Срок от 1 до 50 лет.'; return; }
    var i = rate / 100 / 12;
    var total = start;
    var invested = start;
    var rows = [];
    for (var m = 1; m <= years * 12; m++) {
        total = total * (1 + i) + month;
        invested += month;
        if (m % 12 === 0) {
            rows.push('<p>Через ' + m / 12 + ' ' + FF.plural(m / 12, 'год', 'года', 'лет') + ': <strong>' + FF.fmtMoney(total) + '</strong> (взнесено ' + FF.fmtMoney(invested) + ', проценты ' + FF.fmtMoney(total - invested) + ')</p>');
        }
    }
    out.textContent = 'Итог: ' + FF.fmtMoney(total) + ' ' + FF.plural(total, 'рубль', 'рубля', 'рублей')
        + '. Своими взносами: ' + FF.fmtMoney(invested) + '. Проценты: ' + FF.fmtMoney(total - invested)
        + ' (' + (invested ? Math.round((total - invested) / invested * 100) : 0) + '% сверху).';
    if (table) table.innerHTML = rows.join('');
}

document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('vkCalc');
    if (b) b.addEventListener('click', calc);
});
})();
