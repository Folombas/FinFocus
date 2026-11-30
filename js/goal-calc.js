// @ts-check
/* Калькулятор финансовой цели: прямой (взнос по цели и сроку) и обратный
 * (срок и итог по взносу). Использует js/common.js. */
(function () {
'use strict';
var FF = /** @type {any} */ (window).FF || {};

function byId(id) {
    return /** @type {HTMLInputElement|null} */ (document.getElementById(id));
}

function monthsToTarget(pmt, ratePct, target) {
    var i = ratePct / 100 / 12;
    var total = 0;
    var m = 0;
    while (total < target && m < 1200) {
        total = total * (1 + i) + pmt;
        m += 1;
    }
    return { months: m, total: total };
}

function pmtForTarget(target, ratePct, months) {
    var i = ratePct / 100 / 12;
    if (months <= 0) return 0;
    if (i === 0) return target / months;
    var k = Math.pow(1 + i, months) - 1;
    return target * i / k;
}

function calcDirect() {
    var out = /** @type {HTMLElement|null} */ (document.getElementById('celOut'));
    var target = FF.parseNum(byId('celTarget') && byId('celTarget').value);
    var months = FF.parseNum(byId('celMonths') && byId('celMonths').value);
    var rate = FF.parseNum(byId('celRate') && byId('celRate').value);
    if (!out) return;
    if (target <= 0 || months <= 0) { out.textContent = '⚠️ Укажи сумму цели и срок больше нуля.'; return; }
    var pmt = Math.ceil(pmtForTarget(target, rate, months));
    var invested = pmt * months;
    var pct = rate ? Math.round((target - invested) / invested * 100) : 0;
    out.textContent = 'Откладывать: ' + FF.fmtMoney(pmt) + ' ' + FF.plural(pmt, 'рубль', 'рубля', 'рублей')
        + ' в месяц. Из ' + FF.fmtMoney(target) + ' цели ' + FF.fmtMoney(target - invested)
        + ' принесут проценты (плюс ' + pct + '% к вложенному).';
}

function calcReverse() {
    var out = /** @type {HTMLElement|null} */ (document.getElementById('celRevOut'));
    var pmt = FF.parseNum(byId('celPay') && byId('celPay').value);
    var rate = FF.parseNum(byId('celRate') && byId('celRate').value);
    if (!out) return;
    if (pmt <= 0) { out.textContent = '⚠️ Укажи сумму взноса больше нуля.'; return; }
    var r = monthsToTarget(pmt, rate, 300000);
    void r;
    var target = FF.parseNum(byId('celTarget') && byId('celTarget').value) || 300000;
    var res = monthsToTarget(pmt, rate, target);
    var years = Math.floor(res.months / 12);
    var rest = res.months % 12;
    var when = new Date();
    when.setMonth(when.getMonth() + res.months);
    out.textContent = 'Цель ' + FF.fmtMoney(target) + ' ' + FF.plural(target, 'рубль', 'рубля', 'рублей')
        + ' накопится за ' + (years ? years + ' ' + FF.plural(years, 'год', 'года', 'лет') + ' ' : '')
        + (rest ? rest + ' ' + FF.plural(rest, 'месяц', 'месяца', 'месяцев') : '')
        + ' (около ' + when.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }) + ').'
        + ' Внесёшь своими руками ' + FF.fmtMoney(pmt * res.months) + ', проценты добавят ' + FF.fmtMoney(res.total - pmt * res.months) + '.';
}

document.addEventListener('DOMContentLoaded', function () {
    var a = document.getElementById('celCalc');
    var b = document.getElementById('celRev');
    if (a) a.addEventListener('click', calcDirect);
    if (b) b.addEventListener('click', calcReverse);
});
})();
