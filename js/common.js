// @ts-check
/* Общие утилиты FinFocus: форматирование денег, плюрализация, разбор чисел.
 * Подключается до скриптов, которые их используют (js/common.js, defer не нужен
 * только если потребитель тоже defer: порядок defer сохраняется). */
(function () {
'use strict';

/** Форматирует число как деньги по-русски: 1234567 -> "1 234 567" */
function fmtMoney(n) {
    return (Number(n) || 0).toLocaleString('ru-RU', { maximumFractionDigits: 0 });
}

/** Русская плюрализация: plural(5, 'рубль', 'рубля', 'рублей') -> 'рублей' */
function plural(n, one, few, many) {
    var v = Math.abs(Math.round(Number(n) || 0)) % 100;
    if (v >= 11 && v <= 14) return many;
    var d = v % 10;
    if (d === 1) return one;
    if (d >= 2 && d <= 4) return few;
    return many;
}

/** Разбирает строку в число: "12 500,5" -> 12500.5, мусор -> 0. Без регэкспов. */
function parseNum(s) {
    if (typeof s === 'number') return isFinite(s) ? s : 0;
    var cleaned = String(s || '').split(String.fromCharCode(160)).join('').split(' ').join('');
    var v = parseFloat(cleaned.replace(',', '.'));
    return isFinite(v) ? v : 0;
}

var w = /** @type {any} */ (window);
w.FF = { fmtMoney: fmtMoney, plural: plural, parseNum: parseNum };
})();
