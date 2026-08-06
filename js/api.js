window.FlowAPI = (() => {
  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const BASE_URL = window.FLOWY_API_URL || (isLocal ? 'http://localhost:3000' : 'https://flowy-backend-qk6s.onrender.com');
  const TOKEN_KEY = 'flowyToken';

  const url = (path) => `${BASE_URL}${path}`;
  const token = () => localStorage.getItem(TOKEN_KEY);
  const setToken = (value) => localStorage.setItem(TOKEN_KEY, value);
  const clearSession = () => localStorage.removeItem(TOKEN_KEY);
  const user = () => {
    const value = token();
    if (!value) return null;
    try {
      const payload = JSON.parse(atob(value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.exp * 1000 > Date.now() ? { id: payload.sub, nome: payload.nome, email: payload.email, nomeSalao: payload.nomeSalao, telefone: payload.telefone, instagram: payload.instagram } : null;
    } catch { return null; }
  };
  const requireAuth = () => {
    const currentUser = user();
    if (!currentUser) { clearSession(); window.location.replace('login.html'); }
    return currentUser;
  };
  const fetchApi = async (path, options = {}) => {
    const headers = new Headers(options.headers || {});
    const currentToken = token();
    if (currentToken) headers.set('Authorization', `Bearer ${currentToken}`);
    const response = await fetch(path.startsWith('http') ? path : url(path), { ...options, headers });
    if (response.status === 401 && currentToken) { clearSession(); if (!location.pathname.endsWith('/login.html')) window.location.replace('login.html'); }
    return response;
  };
  const notify = (message, type = 'error') => {
    let element = document.getElementById('flowy-message');
    if (!element) {
      element = document.createElement('div');
      element.id = 'flowy-message';
      element.setAttribute('role', 'status');
      Object.assign(element.style, { position: 'fixed', zIndex: 9999, left: '16px', right: '16px', bottom: '16px', maxWidth: '460px', margin: 'auto', padding: '12px 16px', borderRadius: '10px', color: '#fff', font: '14px Inter, sans-serif', boxShadow: '0 8px 24px rgba(0,0,0,.22)', display: 'none' });
      document.body.appendChild(element);
    }
    element.textContent = message;
    element.style.background = type === 'success' ? '#15803d' : '#b91c1c';
    element.style.display = 'block';
    clearTimeout(notify.timeout);
    notify.timeout = setTimeout(() => { element.style.display = 'none'; }, 4500);
  };
  window.alert = (message) => notify(message);
  const errorMessage = async (response, fallback = 'Não foi possível concluir a solicitação.') => {
    try { return (await response.json()).erro || fallback; } catch { return fallback; }
  };
  return { url, token, setToken, clearSession, user, requireAuth, fetch: fetchApi, errorMessage, notify };
})();
