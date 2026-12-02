/* Optional sign-in and sync through Supabase (email + one-time code, no password).
   Does nothing unless sync-config.js has a project URL and key. The Supabase library is
   only downloaded once sync is configured, so the local-only site makes no outside requests. */
(function () {
  'use strict';
  const cfg = window.LT_SYNC_CONFIG || {};
  const configured = !!(cfg.url && cfg.key);
  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';
  const TABLE = 'progress';
  const BACK_TO = 'ltA1.afterSignIn';
  let clientP = null, urlError = '';

  function client() {
    if (!configured) return Promise.resolve(null);
    if (!clientP) {
      clientP = new Promise((resolve, reject) => {
        // detectSessionInUrl + pkce: coming back from Google or the email link, the ?code= in the address
        // is swapped for a session. That needs the key this browser saved when sign-in started.
        const make = () => {
          const c = window.supabase.createClient(cfg.url, cfg.key, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'ltA1.auth.v2' }
          });
          const q = new URLSearchParams(location.search);
          if (q.has('code') || q.has('error')) {
            urlError = q.get('error_description') || q.get('error') || '';
            const back = localStorage.getItem(BACK_TO) || location.hash;
            localStorage.removeItem(BACK_TO);
            c.auth.getSession().then(({ data }) => {
              if (!(data && data.session) && !urlError) urlError = 'Open the sign-in link in the same browser where you asked for it, or ask for a new link.';
            }).finally(() => {
              history.replaceState(null, '', location.pathname + back);
              window.dispatchEvent(new HashChangeEvent('hashchange'));
            });
          }
          return c;
        };
        if (window.supabase && window.supabase.createClient) { resolve(make()); return; }
        const s = document.createElement('script');
        s.src = LIB;
        s.async = true;
        s.onload = () => resolve(make());
        s.onerror = () => { clientP = null; s.remove(); reject(new Error('offline')); };
        document.head.append(s);
      });
    }
    return clientP;
  }

  const fail = error => { if (error) throw error; };

  async function user() {
    const c = await client();
    if (!c) return null;
    const { data } = await c.auth.getSession();
    return data && data.session ? data.session.user : null;
  }

  window.LT_SYNC = {
    configured,
    google: configured && !!cfg.google,
    // Google and the email link send you back to a web address, so they cannot work from a file opened directly.
    googleHere: /^https?:$/.test(location.protocol),
    linkHere: /^https?:$/.test(location.protocol),
    user,
    urlError: () => urlError,
    async signInWithGoogle() {
      const c = await client();
      localStorage.setItem(BACK_TO, '#/account');
      const { error } = await c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
      fail(error);
    },
    async onAuth(cb) {
      const c = await client();
      if (c) c.auth.onAuthStateChange((event, session) => cb(session ? session.user : null, event));
    },
    async sendCode(email) {
      const c = await client();
      localStorage.setItem(BACK_TO, '#/account');
      const { error } = await c.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } });
      fail(error);
    },
    async verifyCode(email, token) {
      const c = await client();
      const { data, error } = await c.auth.verifyOtp({ email, token, type: 'email' });
      fail(error);
      return data.user;
    },
    async signOut() {
      const c = await client();
      if (c) fail((await c.auth.signOut()).error);
    },
    async load() {
      const c = await client();
      const { data, error } = await c.from(TABLE).select('data').maybeSingle();
      fail(error);
      return data ? data.data : null;
    },
    async save(blob) {
      const c = await client();
      const u = await user();
      if (!u) throw new Error('signed out');
      const { error } = await c.from(TABLE).upsert({ user_id: u.id, data: blob, updated_at: new Date().toISOString() });
      fail(error);
    }
  };
})();
