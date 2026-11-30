// @ts-check
/* Копилка 52 недель: недельные взносы с растущим шагом, прогресс в localStorage. */
(function () {
'use strict';
var FF = /** @type {any} */ (window).FF || {};
var KEY = 'finfocus-52weeks';
var STEP_KEY = 'finfocus-52weeks-step';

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

function doneSet() {
    var s = {};
    state().forEach(function (n) { s[n] = true; });
    return s;
}

function render() {
    var grid = document.getElementById('wkGrid');
    var status = /** @type {HTMLElement|null} */ (document.getElementById('wkStatus'));
    var stepSel = /** @type {HTMLSelectElement|null} */ (document.getElementById('wkStep'));
    if (!grid || !status) return;
    var step = stepSel ? FF.parseNum(stepSel.value) : 50;
    if (stepSel) { try { localStorage.setItem(STEP_KEY, String(step)); } catch (e) {} }
    var done = doneSet();
    var totalMax = 0;
    for (var n = 1; n <= 52; n++) totalMax += n * step;
    var saved = 0;
    grid.textContent = '';
    for (var w = 1; w <= 52; w++) {
        var b = /** @type {HTMLButtonElement} */ (document.createElement('button'));
        b.type = 'button';
        b.className = 'week-cell' + (done[w] ? ' week-done' : '');
        b.textContent = String(w);
        b.setAttribute('aria-label', 'Неделя ' + w + ': ' + FF.fmtMoney(w * step) + ' ₽' + (done[w] ? ', отмечено' : ''));
        b.title = FF.fmtMoney(w * step) + ' ₽';
        (function (week, btn) {
            btn.addEventListener('click', function () {
                var arr = state();
                var idx = arr.indexOf(week);
                if (idx === -1) arr.push(week); else arr.splice(idx, 1);
                save(arr);
                render();
            });
        })(w, b);
        if (done[w]) saved += w * step;
        grid.appendChild(b);
    }
    var cnt = state().length;
    status.textContent = 'Отмечено недель: ' + cnt + ' из 52. Накоплено: ' + FF.fmtMoney(saved)
        + ' ' + FF.plural(saved, 'рубль', 'рубля', 'рублей') + ' из ' + FF.fmtMoney(totalMax) + ' по этому шагу.';
}

document.addEventListener('DOMContentLoaded', function () {
    var stepSel = /** @type {HTMLSelectElement|null} */ (document.getElementById('wkStep'));
    try {
        var s = localStorage.getItem(STEP_KEY);
        if (s && stepSel) stepSel.value = s;
    } catch (e) {}
    var reset = document.getElementById('wkReset');
    if (reset) reset.addEventListener('click', function () { save([]); render(); });
    if (stepSel) stepSel.addEventListener('change', render);
    render();
});
})();
