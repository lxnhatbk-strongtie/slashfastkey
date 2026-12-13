/**
 * SlashFastKey Unified Storage Adapter
 * Supports:
 * - Browser Extension (Chrome / Edge / Brave / Arc): chrome.storage.local + chrome.storage.sync
 * - Web / PWA: localStorage
 * - Future Portable Desktop (Tauri): extensible hook via window.__TAURI__
 */
(function () {
  const isExtension =
    typeof chrome !== 'undefined' &&
    Boolean(chrome.storage && chrome.storage.local);
  const hasChromeSync =
    isExtension && Boolean(chrome.storage && chrome.storage.sync);
  const isDesktop = typeof window.__TAURI__ !== 'undefined';
  const env = isDesktop ? 'desktop' : isExtension ? 'extension' : 'web';

  const SYNC_PREFIX = 'sfk_sync_v1_';
  const SYNC_CHUNK_SIZE = 7000; // safely below Chrome's 8192-byte per-item limit
  const SYNC_MAX_BYTES = 90000; // safely below Chrome's 102400-byte total sync quota
  const ACTIVE_STATE_KEY = 'sfk_active_state';

  function getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {}
  }

  function removeItem(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {}
  }

  function chromeLocalGet(keys) {
    return new Promise(resolve => {
      if (!isExtension) return resolve({});
      try {
        chrome.storage.local.get(keys, res => {
          if (chrome.runtime && chrome.runtime.lastError) return resolve({});
          resolve(res || {});
        });
      } catch (e) {
        resolve({});
      }
    });
  }

  function chromeLocalSet(obj) {
    return new Promise(resolve => {
      if (!isExtension) return resolve(false);
      try {
        chrome.storage.local.set(obj, () => {
          resolve(!(chrome.runtime && chrome.runtime.lastError));
        });
      } catch (e) {
        resolve(false);
      }
    });
  }

  function chromeLocalRemove(keys) {
    return new Promise(resolve => {
      if (!isExtension) return resolve(false);
      try {
        chrome.storage.local.remove(keys, () => resolve(true));
      } catch (e) {
        resolve(false);
      }
    });
  }

  function chromeSyncGet(keys) {
    return new Promise(resolve => {
      if (!hasChromeSync) return resolve({});
      try {
        chrome.storage.sync.get(keys, res => {
          if (chrome.runtime && chrome.runtime.lastError) return resolve({});
          resolve(res || {});
        });
      } catch (e) {
        resolve({});
      }
    });
  }

  function chromeSyncSet(obj) {
    return new Promise(resolve => {
      if (!hasChromeSync) return resolve(false);
      try {
        chrome.storage.sync.set(obj, () => {
          resolve(!(chrome.runtime && chrome.runtime.lastError));
        });
      } catch (e) {
        resolve(false);
      }
    });
  }

  function chromeSyncRemove(keys) {
    return new Promise(resolve => {
      if (!hasChromeSync) return resolve(false);
      try {
        chrome.storage.sync.remove(keys, () => resolve(true));
      } catch (e) {
        resolve(false);
      }
    });
  }

  async function saveToChromeSync(stateObj) {
    if (!hasChromeSync) return false;
    try {
      const json = JSON.stringify(stateObj);
      if (json.length > SYNC_MAX_BYTES) return false;
      const count = Math.ceil(json.length / SYNC_CHUNK_SIZE);
      const payload = { [SYNC_PREFIX + 'meta']: { count, updated_at: Date.now() } };
      for (let i = 0; i < count; i++) {
        payload[SYNC_PREFIX + 'c_' + i] = json.slice(i * SYNC_CHUNK_SIZE, (i + 1) * SYNC_CHUNK_SIZE);
      }
      const ok = await chromeSyncSet(payload);
      // Clean up any stale trailing chunks
      const stale = [];
      for (let i = count; i < count + 5; i++) {
        stale.push(SYNC_PREFIX + 'c_' + i);
      }
      if (stale.length) await chromeSyncRemove(stale);
      return ok;
    } catch (e) {
      return false;
    }
  }

  async function loadFromChromeSync() {
    if (!hasChromeSync) return null;
    try {
      const metaRes = await chromeSyncGet([SYNC_PREFIX + 'meta']);
      const meta = metaRes[SYNC_PREFIX + 'meta'];
      if (!meta || !meta.count || meta.count <= 0) return null;
      const keys = [];
      for (let i = 0; i < meta.count; i++) {
        keys.push(SYNC_PREFIX + 'c_' + i);
      }
      const chunks = await chromeSyncGet(keys);
      let joined = '';
      for (let i = 0; i < meta.count; i++) {
        if (typeof chunks[SYNC_PREFIX + 'c_' + i] !== 'string') return null;
        joined += chunks[SYNC_PREFIX + 'c_' + i];
      }
      return JSON.parse(joined);
    } catch (e) {
      return null;
    }
  }

  async function loadAppState(storageKey) {
    if (isExtension) {
      const localRes = await chromeLocalGet([storageKey, ACTIVE_STATE_KEY]);
      if (localRes[storageKey] && typeof localRes[storageKey] === 'object') {
        return localRes[storageKey];
      }
      // If guest mode and chrome.storage.sync has synced data from another Chrome device, restore it
      if (storageKey === 'slashkey_v12_data_guest') {
        const synced = await loadFromChromeSync();
        if (synced && Array.isArray(synced.snippets)) {
          await chromeLocalSet({ [storageKey]: synced, [ACTIVE_STATE_KEY]: synced });
          return synced;
        }
        if (localRes[ACTIVE_STATE_KEY] && Array.isArray(localRes[ACTIVE_STATE_KEY].snippets)) {
          return localRes[ACTIVE_STATE_KEY];
        }
      }
    }

    const raw = getItem(storageKey);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (isExtension && parsed && typeof parsed === 'object') {
          await chromeLocalSet({ [storageKey]: parsed, [ACTIVE_STATE_KEY]: parsed });
        }
        return parsed;
      } catch (e) {}
    }
    return null;
  }

  async function saveAppState(storageKey, stateObj, options = {}) {
    try {
      setItem(storageKey, JSON.stringify(stateObj));
    } catch (e) {}

    if (isExtension) {
      await chromeLocalSet({
        [storageKey]: stateObj,
        [ACTIVE_STATE_KEY]: stateObj
      });
      if (options.syncToChrome !== false && storageKey === 'slashkey_v12_data_guest') {
        await saveToChromeSync(stateObj);
      }
    }
  }

  async function getKV(key) {
    if (isExtension) {
      const res = await chromeLocalGet([key]);
      if (res[key] !== undefined) return res[key];
    }
    return getItem(key);
  }

  async function setKV(key, value) {
    setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    if (isExtension) {
      await chromeLocalSet({ [key]: value });
    }
  }

  async function removeKV(key) {
    removeItem(key);
    if (isExtension) {
      await chromeLocalRemove([key]);
    }
  }

  window.SFKStorage = {
    env,
    isExtension,
    hasChromeSync,
    isDesktop,
    ACTIVE_STATE_KEY,
    getItem,
    setItem,
    removeItem,
    getKV,
    setKV,
    removeKV,
    loadAppState,
    saveAppState
  };
})();
