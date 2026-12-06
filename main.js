'use strict';
(function() {
// FAQ logic optimized
// 7. Кнопка "Наверх"
function initBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.className = 'back-to-top';
    btn.title = 'Наверх';
    btn.setAttribute('aria-label', 'Наверх');
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) btn.classList.add('visible');
        else btn.classList.remove('visible');
    });
    btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
document.addEventListener('DOMContentLoaded', initBackToTop);

// Глобальная утилита для форматирования чисел с пробелами (например, 108 000)
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

})();
// Утилита вынесена в глобальную область внутри IIFE
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
// 8. Автоматическое обновление года в подвале
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});
