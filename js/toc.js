/* Оглавление статьи: собирается из h2 внутри main, сворачиваемое. */
(function () {
'use strict';
if (location.pathname.indexOf('/articles/') === -1) return;
document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main-content') || document.querySelector('main');
    if (!main || document.getElementById('ffToc')) return;
    var heads = Array.prototype.slice.call(main.querySelectorAll('h2'));
    if (heads.length < 3) return;
    var det = document.createElement('details');
    det.id = 'ffToc';
    det.className = 'ff-toc';
    det.style.cssText = 'margin:18px 0;padding:14px 16px;border-radius:16px;' +
        'border:1px solid rgba(154,163,199,.22);background:rgba(154,163,199,.06)';
    var sum = document.createElement('summary');
    sum.textContent = '📑 Оглавление (' + heads.length + ')';
    sum.style.cssText = 'cursor:pointer;font-weight:700';
    det.appendChild(sum);
    var ol = document.createElement('ol');
    ol.style.cssText = 'margin:10px 0 0;padding-left:20px';
    heads.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-' + (i + 1);
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.replace(/#\s*$/, '').trim();
        li.appendChild(a);
        ol.appendChild(li);
    });
    det.appendChild(ol);
    main.insertBefore(det, heads[0]);
});
})();
