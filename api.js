/* Обёртка над fetch: таймаут, JSON, единый формат ошибок, экранирование */

async function apiGet(action, params = {}, timeoutMs = 15000) {
    const qs = new URLSearchParams({ action, ...params }).toString();
    return apiRequest(`${API_URL}?${qs}`, { method: 'GET' }, timeoutMs);
}

async function apiPost(payload, timeoutMs = 15000) {
    return apiRequest(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
    }, timeoutMs);
}

async function apiRequest(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const resp = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timer);
        const data = await resp.json();
        if (!data.success) {
            throw new Error(data.error || data.message || 'Ошибка сервера');
        }
        return data;
    } catch (err) {
        clearTimeout(timer);
        if (err.name === 'AbortError') throw new Error('Превышено время ожидания');
        throw err;
    }
}

/* Экранирование HTML */
function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}