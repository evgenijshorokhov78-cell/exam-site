/* Проверка авторизации, выход, переключение темы */

function requireAuth() {
    const raw = localStorage.getItem('currentUser');
    if (!raw) {
        window.location.replace('login.html');
        return null;
    }
    try {
        const user = JSON.parse(raw);
        if (!user.token) {
            // Старая сессия без токена — выходим
            localStorage.removeItem('currentUser');
            window.location.replace('login.html');
            return null;
        }
        return user;
    } catch {
        localStorage.removeItem('currentUser');
        window.location.replace('login.html');
        return null;
    }
}

async function logout() {
    const raw = localStorage.getItem('currentUser');
    if (raw) {
        try {
            const user = JSON.parse(raw);
            if (user.token) {
                await fetch(`${API_URL}?action=logout&token=${encodeURIComponent(user.token)}`);
            }
        } catch (e) { /* ignore */ }
    }
    localStorage.removeItem('currentUser');
    window.location.replace('login.html');
}

function initThemeToggle() {
    const saved = localStorage.getItem('theme');
    if (saved) document.documentElement.dataset.theme = saved;

    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.title = 'Переключить тему';
    const isDark = () => document.documentElement.dataset.theme === 'dark';
    btn.textContent = isDark() ? '☀️' : '🌙';

    btn.addEventListener('click', () => {
        document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
        localStorage.setItem('theme', isDark() ? 'dark' : 'light');
        btn.textContent = isDark() ? '☀️' : '🌙';
    });

    const nav = document.querySelector('.navbar nav');
    if (nav) nav.appendChild(btn);
}

/* Подсветка активной ссылки в навбаре */
function highlightNav() {
    const path = location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.navbar nav a').forEach(a => {
        if (a.getAttribute('href') === path) a.classList.add('active');
    });
}