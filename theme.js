// Ждем загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ЛОГИКА ТЕМЫ
    const toggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Проверяем сохраненную тему или ставим темную по умолчанию
    const savedTheme = localStorage.getItem('finfocus-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    if (toggleBtn) toggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    // Обработчик клика
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('finfocus-theme', newTheme);
            toggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        });
    }

    // 2. ЛОГИКА ПРОГРЕСС-БАРА
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            
            if (scrollHeight > 0) {
                const scrolled = (scrollTop / scrollHeight) * 100;
                progressBar.style.width = scrolled + '%';
            }
        });
    }
});
