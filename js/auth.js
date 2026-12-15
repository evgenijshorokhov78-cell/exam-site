/* Проверка авторизации, выход, тема, снег */

function requireAuth() {
    const raw = localStorage.getItem('currentUser');
    if (!raw) {
        window.location.replace('login.html');
        return null;
    }
    try {
        const user = JSON.parse(raw);
        if (!user.token) {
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

/* ❄️ Снег */
function initSnow() {
    if (localStorage.getItem('noSnow') === '1') {
        document.body.classList.add('no-snow');
    }

    let snowContainer = document.querySelector('.snow');
    if (!snowContainer) {
        snowContainer = document.createElement('div');
        snowContainer.className = 'snow';
        document.body.appendChild(snowContainer);
    }

    if (snowContainer.childElementCount === 0) {
        const flakesCount = 40;
        for (let i = 0; i < flakesCount; i++) {
            const flake = document.createElement('span');
            flake.className = 'snowflake';
            flake.textContent = ['❄','❅','❆'][Math.floor(Math.random()*3)];
            flake.style.left = Math.random() * 100 + '%';
            flake.style.fontSize = (10 + Math.random() * 14) + 'px';
            flake.style.animationDuration = (6 + Math.random() * 10) + 's';
            flake.style.animationDelay = (Math.random() * 8) + 's';
            flake.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
            snowContainer.appendChild(flake);
        }
    }

    const nav = document.querySelector('.navbar nav');
    if (nav && !nav.querySelector('.snow-toggle')) {
        const snowBtn = document.createElement('button');
        snowBtn.className = 'snow-toggle';
        snowBtn.title = 'Снег вкл/выкл';
        snowBtn.textContent = document.body.classList.contains('no-snow') ? '☃️' : '❄️';
        snowBtn.addEventListener('click', () => {
            document.body.classList.toggle('no-snow');
            const off = document.body.classList.contains('no-snow');
            localStorage.setItem('noSnow', off ? '1' : '0');
            snowBtn.textContent = off ? '☃️' : '❄️';
        });
        nav.appendChild(snowBtn);
    }
}

function highlightNav() {
    const path = location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.navbar nav a').forEach(a => {
        if (a.getAttribute('href') === path) a.classList.add('active');
    });
}
