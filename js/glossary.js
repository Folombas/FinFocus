/* Подсказки к финансовым терминам: первое вхождение в статье получает пояснение. */
(function () {
'use strict';
if (location.pathname.indexOf('/articles/') === -1) return;
document.addEventListener('DOMContentLoaded', function () {
    var main = document.getElementById('main-content') || document.querySelector('main');
    if (!main) return;
    fetch('../data/glossary.json').then(function (r) { return r.ok ? r.json() : null; })
        .then(function (dict) {
            if (!dict) return;
            var terms = Object.keys(dict).sort(function (a, b) { return b.length - a.length; });
            var done = {};
            var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
                acceptNode: function (n) {
                    var p = n.parentNode;
                    if (!p) return NodeFilter.FILTER_REJECT;
                    var tag = p.nodeName;
                    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'A' || tag === 'BUTTON' || tag === 'H1' || tag === 'H2') {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return n.nodeValue && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
                }
            });
            var nodes = [], n;
            while ((n = walker.nextNode())) nodes.push(n);
            nodes.forEach(function (node) {
                var text = node.nodeValue, low = text.toLowerCase(), hit = null, at = -1;
                terms.forEach(function (t) {
                    if (done[t]) return;
                    var i = low.indexOf(t.toLowerCase());
                    if (i !== -1 && (at === -1 || i < at)) { at = i; hit = t; }
                });
                if (!hit) return;
                done[hit] = true;
                var span = document.createElement('span');
                span.className = 'ff-term';
                span.textContent = text.substr(at, hit.length);
                span.title = dict[hit];
                span.tabIndex = 0;
                span.style.cssText = 'border-bottom:1px dashed currentColor;cursor:help';
                var frag = document.createDocumentFragment();
                frag.appendChild(document.createTextNode(text.slice(0, at)));
                frag.appendChild(span);
                frag.appendChild(document.createTextNode(text.slice(at + hit.length)));
                node.parentNode.replaceChild(frag, node);
            });
        }).catch(function () {});
});
})();
