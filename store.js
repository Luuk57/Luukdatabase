// store.js — gedeelde state + Firebase Realtime Database sync
const STORAGE_KEY = 'wagt_os_modules_v1';

export function createStore(dbUrl, getToken) {
  let state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const listeners = new Set();
  let pushTimer = null;

  function notify() {
    listeners.forEach((fn) => fn(state));
  }

  function saveLocal() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    notify();
  }

  async function pushRemote(uid) {
    if (!uid || !dbUrl) return;
    const token = await getToken();
    const url = `${dbUrl.replace(/\/$/, '')}/users/${uid}/wagt_os.json?auth=${encodeURIComponent(token)}`;
    await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
  }

  return {
    getState: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    async pull(uid) {
      if (!uid || !dbUrl) return;
      const token = await getToken();
      const url = `${dbUrl.replace(/\/$/, '')}/users/${uid}/wagt_os.json?auth=${encodeURIComponent(token)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const remote = await res.json();
      if (remote && typeof remote === 'object') {
        state = remote;
        saveLocal();
      }
    },
    setSection(section, value, uid) {
      state[section] = value;
      saveLocal();
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => pushRemote(uid).catch(() => {}), 400);
    }
  };
}
