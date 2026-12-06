/* Кнопка печати: печатается только содержание, стили в css/print.css. */
(function () {
'use strict';
document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main-content') || document.querySelector('main');
    if (!main || document.getElementById('ffPrint')) return;
    var btn = document.createElement('button');
    btn.id = 'ffPrint';
    btn.type = 'button';
    btn.textContent = '🖨 Печать';
    btn.style.cssText = 'margin:12px 0 0;border:1px solid rgba(154,163,199,.25);border-radius:999px;' +
        'padding:9px 16px;background:transparent;color:inherit;font:700 13px/1 inherit;cursor:pointer';
    btn.addEventListener('click', function () { window.print(); });
    var h1 = main.querySelector('h1');
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(btn, h1.nextSibling);
    else main.insertBefore(btn, main.firstChild);
});
})();
