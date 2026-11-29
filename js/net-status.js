/* Индикатор связи: ненавязчивые тосты при потере и возврате сети. */
(function () {
'use strict';
var box = null, timer = null;
function toast(text, ok) {
    if (!box) {
        box = document.createElement('div');
        box.setAttribute('role', 'status');
        box.setAttribute('aria-live', 'polite');
        box.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translate(-50%,16px);opacity:0;' +
            'padding:11px 18px;border-radius:999px;background:#161b26;color:#eef2ff;' +
            'border:1px solid rgba(154,163,199,.25);font:700 13px/1.3 Manrope,Inter,system-ui,sans-serif;' +
            'z-index:400;transition:opacity .25s ease,transform .25s ease;pointer-events:none';
        document.body.appendChild(box);
    }
    box.textContent = text;
    box.style.borderColor = ok ? 'rgba(77,212,172,.5)' : 'rgba(255,107,129,.5)';
    box.style.opacity = '1';
    box.style.transform = 'translate(-50%,0)';
    clearTimeout(timer);
    timer = setTimeout(function () {
        box.style.opacity = '0';
        box.style.transform = 'translate(-50%,16px)';
    }, 4000);
}
window.addEventListener('offline', function () { toast('Нет сети — открытые страницы работают офлайн', false); });
window.addEventListener('online', function () { toast('Связь вернулась', true); });
})();
