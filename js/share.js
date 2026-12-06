/* Поделиться статьёй: системный share, иначе копирование ссылки. */
(function () {
'use strict';
if (location.pathname.indexOf('/articles/') === -1) return;
document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main-content') || document.querySelector('main');
    if (!main || document.getElementById('ffShare')) return;
    var h1 = main.querySelector('h1');
    if (!h1) return;
    var btn = document.createElement('button');
    btn.id = 'ffShare';
    btn.type = 'button';
    btn.textContent = '🔗 Поделиться';
    btn.style.cssText = 'margin:10px 0 0;border:1px solid rgba(154,163,199,.25);border-radius:999px;' +
        'padding:9px 16px;background:transparent;color:inherit;font:700 13px/1 inherit;cursor:pointer';
    btn.addEventListener('click', function () {
        var data = { title: document.title, url: location.href };
        if (navigator.share) { navigator.share(data).catch(function () {}); return; }
        if (navigator.clipboard) {
            navigator.clipboard.writeText(location.href).then(function () {
                btn.textContent = '✅ Ссылка скопирована';
                setTimeout(function () { btn.textContent = '🔗 Поделиться'; }, 2200);
            });
        }
    });
    h1.parentNode.insertBefore(btn, h1.nextSibling);
});
})();
