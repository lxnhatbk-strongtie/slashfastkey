/**
 * SlashFastKey Supabase Lite Client (Zero external CDN, 100% Manifest V3 compliant)
 * Handles 1-click Google OAuth (Web redirect + Chrome Extension chrome.identity)
 * and Cloud Sync with Supabase `user_snippets` table.
 */
(function () {
  const SESSION_KEY = 'sfk_sb_session_v1';

  function getConfig() {
    const cfg = window.SFK_CONFIG || {};
    const url = String(cfg.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const key = String(cfg.SUPABASE_ANON_KEY || '').trim();
    return { url, key };
  }

  function isConfigured() {
    const { url, key } = getConfig();
    return Boolean(url && key);
  }

  function authHeaders(accessToken) {
    const { key } = getConfig();
    const h = {
      apikey: key,
      'Content-Type': 'application/json'
    };
    if (accessToken) {
      h.Authorization = 'Bearer ' + accessToken;
    }
    return h;
  }

  function parseHashParams(urlOrHash) {
    const idx = urlOrHash.indexOf('#');
    const hash = idx >= 0 ? urlOrHash.slice(idx + 1) : urlOrHash;
    const params = new URLSearchParams(hash);
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    const expires_in = Number(params.get('expires_in') || 3600);
    if (!access_token) return null;
    return {
      access_token,
      refresh_token: refresh_token || '',
      expires_at: Date.now() + expires_in * 1000
    };
  }

  async function fetchUserProfile(accessToken) {
    const { url } = getConfig();
    const res = await fetch(url + '/auth/v1/user', {
      headers: authHeaders(accessToken)
    });
    if (!res.ok) return null;
    const u = await res.json();
    if (!u || !u.id) return null;
    return {
      id: u.id,
      email: u.email || '',
      name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || (u.email ? u.email.split('@')[0] : 'User'),
      avatar: (u.user_metadata && (u.user_metadata.avatar_url || u.user_metadata.picture)) || '',
      mode: 'cloud'
    };
  }

  async function refreshSession(refreshToken) {
    if (!refreshToken) return null;
    const { url } = getConfig();
    try {
      const res = await fetch(url + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ refresh_token: refreshToken })
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || !data.access_token) return null;
      const user = await fetchUserProfile(data.access_token);
      if (!user) return null;
      const nextSession = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || refreshToken,
        expires_at: Date.now() + Number(data.expires_in || 3600) * 1000,
        user
      };
      await saveSession(nextSession);
      return nextSession;
    } catch (e) {
      return null;
    }
  }

  async function saveSession(session) {
    if (window.SFKStorage) {
      await window.SFKStorage.setKV(SESSION_KEY, JSON.stringify(session));
    }
  }

  async function clearSession() {
    if (window.SFKStorage) {
      await window.SFKStorage.removeKV(SESSION_KEY);
    }
  }

  async function loadStoredSession() {
    if (!window.SFKStorage) return null;
    const raw = await window.SFKStorage.getKV(SESSION_KEY);
    if (!raw) return null;
    try {
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch (e) {
      return null;
    }
  }

  async function getSession() {
    if (!isConfigured()) return null;

    // 1. Check OAuth redirect hash on Web
    if (window.location && window.location.hash && window.location.hash.includes('access_token=')) {
      const parsed = parseHashParams(window.location.hash);
      if (parsed) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (e) {}
        const user = await fetchUserProfile(parsed.access_token);
        if (user) {
          const session = { ...parsed, user };
          await saveSession(session);
          return session;
        }
      }
    }

    // 2. Restore stored session (refresh if close to expiry)
    const stored = await loadStoredSession();
    if (!stored || !stored.access_token) return null;
    if (stored.expires_at && Date.now() > stored.expires_at - 60000) {
      const refreshed = await refreshSession(stored.refresh_token);
      if (refreshed) return refreshed;
      await clearSession();
      return null;
    }
    return stored;
  }

  async function signInWithGoogle() {
    if (!isConfigured()) {
      throw new Error('SUPABASE_NOT_CONFIGURED');
    }
    const { url } = getConfig();

    // Chrome/Edge Extension 1-click OAuth popup via chrome.identity
    if (typeof chrome !== 'undefined' && chrome.identity && typeof chrome.identity.launchWebAuthFlow === 'function') {
      const redirectUrl = chrome.identity.getRedirectURL('oauth');
      const authUrl = `${url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectUrl)}`;

      const callbackUrl = await new Promise((resolve, reject) => {
        chrome.identity.launchWebAuthFlow({ url: authUrl, interactive: true }, responseUrl => {
          if (chrome.runtime && chrome.runtime.lastError) {
            return reject(new Error(chrome.runtime.lastError.message));
          }
          if (!responseUrl) return reject(new Error('AUTH_CANCELLED'));
          resolve(responseUrl);
        });
      });

      const parsed = parseHashParams(callbackUrl);
      if (!parsed) throw new Error('AUTH_NO_TOKEN');
      const user = await fetchUserProfile(parsed.access_token);
      if (!user) throw new Error('AUTH_USER_FAILED');
      const session = { ...parsed, user };
      await saveSession(session);
      return session;
    }

    // Web OAuth redirect
    const redirectTo = window.location.href.split('#')[0];
    window.location.href = `${url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
    return null;
  }

  async function signOut() {
    const stored = await loadStoredSession();
    if (isConfigured() && stored && stored.access_token) {
      const { url } = getConfig();
      try {
        await fetch(url + '/auth/v1/logout', {
          method: 'POST',
          headers: authHeaders(stored.access_token)
        });
      } catch (e) {}
    }
    await clearSession();
  }

  async function fetchCloudPayload(userId) {
    const session = await getSession();
    if (!session || !session.access_token) return null;
    const { url } = getConfig();
    const res = await fetch(
      `${url}/rest/v1/user_snippets?select=payload&user_id=eq.${encodeURIComponent(userId)}&limit=1`,
      { headers: authHeaders(session.access_token) }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] && rows[0].payload ? rows[0].payload : null;
  }

  async function upsertCloudPayload(userId, email, payload) {
    const session = await getSession();
    if (!session || !session.access_token) return false;
    const { url } = getConfig();
    const res = await fetch(`${url}/rest/v1/user_snippets?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        ...authHeaders(session.access_token),
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        user_id: userId,
        email,
        payload,
        updated_at: new Date().toISOString()
      })
    });
    return res.ok;
  }

  window.SFKSupabase = {
    isConfigured,
    getSession,
    signInWithGoogle,
    signOut,
    fetchCloudPayload,
    upsertCloudPayload
  };
})();
