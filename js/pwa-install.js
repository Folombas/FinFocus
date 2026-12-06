/* Кнопка установки PWA: показывается только когда браузер разрешает установку. */
(function () {
'use strict';
var deferred = null, btn = null;
function make() {
    if (btn) return;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '📲 Установить приложение';
    btn.style.cssText = 'position:fixed;left:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));' +
        'z-index:399;border:1px solid rgba(154,163,199,.25);border-radius:999px;padding:10px 16px;' +
        'background:#161b26;color:#eef2ff;font:700 13px/1 Manrope,Inter,system-ui,sans-serif;cursor:pointer';
    btn.addEventListener('click', function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.finally(function () { deferred = null; remove(); });
    });
    document.body.appendChild(btn);
}
function remove() { if (btn && btn.parentNode) btn.parentNode.removeChild(btn); btn = null; }
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; make(); });
window.addEventListener('appinstalled', remove);
})();
