// @ts-check
/* Конвертер валют по data/rates.json: рубли <-> USD/EUR/CNY. */
(function () {
'use strict';
var FF = /** @type {any} */ (window).FF || {};
var RATES = null;

function byId(id) {
    return /** @type {HTMLElement|null} */ (document.getElementById(id));
}

function input(id) {
    return /** @type {HTMLInputElement|null} */ (byId(id));
}

function select(id) {
    return /** @type {HTMLSelectElement|null} */ (byId(id));
}

function rateOf(code) {
    if (!RATES || !RATES[code]) return 0;
    var v = RATES[code].value;
    return FF.parseNum(v);
}

function calc() {
    var out = byId('cvOut');
    if (!out) return;
    if (!RATES) { out.textContent = 'Курсы ещё не загрузились.'; return; }
    var amount = FF.parseNum(input('cvAmount') && input('cvAmount').value);
    var cur = select('cvCur') ? select('cvCur').value : 'usd';
    var dir = select('cvDir') ? select('cvDir').value : 'toRub';
    var rate = rateOf(cur);
    if (amount < 0 || rate <= 0) { out.textContent = '⚠️ Укажи сумму больше нуля: курс недоступен или равен нулю.'; return; }
    var names = { usd: 'доллар', eur: 'евро', cny: 'юань' };
    var res;
    if (dir === 'toRub') {
        res = amount * rate;
        out.textContent = FF.fmtMoney(amount) + ' ' + names[cur] + ' ' + FF.plural(amount, 'равен', 'равны', 'равны') + ' ' + FF.fmtMoney(res) + ' ' + FF.plural(res, 'рублю', 'рубля', 'рублей') + ' по курсу ' + FF.fmtMoney(rate) + ' ₽.';
    } else {
        res = rate ? amount / rate : 0;
        out.textContent = FF.fmtMoney(amount) + ' ₽ ' + FF.plural(amount, 'равен', 'равны', 'равны') + ' ' + res.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' ' + names[cur] + ' по курсу ' + FF.fmtMoney(rate) + ' ₽.';
    }
    if (RATES.date) {
        var d = new Date(RATES.date);
        if (!isNaN(d.getTime())) out.textContent += ' Данные: ' + d.toLocaleDateString('ru-RU') + '.';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    var amount = input('cvAmount');
    var cur = select('cvCur');
    var dir = select('cvDir');
    [amount, cur, dir].forEach(function (el) {
        if (el) el.addEventListener('change', calc);
    });
    if (amount) amount.addEventListener('input', calc);
    fetch('data/rates.json')
        .then(function (res) { return res.json(); })
        .then(function (data) { RATES = data; calc(); })
        .catch(function () {
            var out = byId('cvOut');
            if (out) out.textContent = 'Курсы недоступны офлайн: конвертер заработает при сети.';
        });
});
})();
