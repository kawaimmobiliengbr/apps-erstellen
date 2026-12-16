// Abgleich der Einträge mit Supabase. Die App arbeitet immer lokal (localStorage)
// und schiebt Änderungen im Hintergrund hoch; Änderungen anderer Geräte kommen live rein.
"use strict";
const Sync = (() => {
  const cfg = window.TP_CONFIG || {};
  const TABLE = "tagesplan_entries";
  let sb = null, session = null, channel = null, timer = null, busy = false, again = false;
  let status = "off"; // off | sync | ok | offline | error
  let lastError = "";
  const listeners = [];
  const hash = e => JSON.stringify(e);
  const meta = () => (S.sync = S.sync || { user: null, hash: {}, since: null });
  const setStatus = (s, err = "") => { status = s; lastError = err; listeners.forEach(f => f()); };

  async function init() {
    if (!cfg.SUPABASE_URL || !window.supabase) return;
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "tagesplan-auth" } });
    const { data } = await sb.auth.getSession();
    session = data.session;
    sb.auth.onAuthStateChange((ev, s) => {
      const was = session && session.user.id;
      session = s;
      if (s && s.user.id !== was) start();
      if (!s) stop();
      listeners.forEach(f => f());
    });
    if (session) start();
    if (session) setTimeout(() => { try { if (Notification.permission === "granted") Sync.enablePush(true).catch(() => {}); } catch (_) {} }, 1500);
    addEventListener("online", () => session && run());
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && session) run(); });
  }

  async function start() {
    const m = meta();
    if (m.user !== session.user.id) { m.user = session.user.id; m.hash = {}; m.since = null; }
    await run();
    subscribe();
  }
  function stop() {
    if (channel) { sb.removeChannel(channel); channel = null; }
    S.sync = { user: null, hash: {}, since: null }; persist();
    setStatus("off");
  }
  const persist = () => localStorage.setItem("tagesplan-v1", JSON.stringify(S));

  // Ein Remote-Datensatz in den lokalen Stand übernehmen (lokal ungesicherte Änderungen gewinnen).
  function apply(row) {
    const m = meta();
    const i = S.entries.findIndex(e => e.id === row.id);
    const local = i >= 0 ? S.entries[i] : null;
    const dirty = local ? hash(local) !== m.hash[row.id] : false;
    if (local && dirty) return false;
    if (row.deleted) {
      if (i >= 0) S.entries.splice(i, 1);
      delete m.hash[row.id];
      return i >= 0;
    }
    const data = Object.assign({}, row.data, { id: row.id });
    const changed = !local || hash(local) !== hash(data);
    if (i >= 0) S.entries[i] = data; else S.entries.push(data);
    m.hash[row.id] = hash(data);
    return changed;
  }

  async function pull() {
    const m = meta(); let changed = false, from = 0, maxTs = m.since;
    for (;;) {
      let q = sb.from(TABLE).select("id,data,deleted,updated_at").order("updated_at", { ascending: true }).range(from, from + 999);
      if (m.since) q = q.gt("updated_at", m.since);
      const { data, error } = await q;
      if (error) throw error;
      for (const row of data) { changed = apply(row) || changed; if (!maxTs || row.updated_at > maxTs) maxTs = row.updated_at; }
      if (data.length < 1000) break;
      from += 1000;
    }
    m.since = maxTs;
    return changed;
  }

  async function push() {
    const m = meta(), uid = session.user.id, rows = [], newHash = {};
    for (const e of S.entries) {
      const h = hash(e);
      if (m.hash[e.id] !== h) { rows.push({ user_id: uid, id: e.id, data: e, deleted: false }); newHash[e.id] = h; }
    }
    const ids = new Set(S.entries.map(e => e.id));
    const gone = Object.keys(m.hash).filter(id => !ids.has(id));
    for (const id of gone) rows.push({ user_id: uid, id, data: {}, deleted: true });
    for (let i = 0; i < rows.length; i += 500) {
      const { error } = await sb.from(TABLE).upsert(rows.slice(i, i + 500), { onConflict: "user_id,id" });
      if (error) throw error;
    }
    Object.assign(m.hash, newHash);
    for (const id of gone) delete m.hash[id];
    return rows.length;
  }

  async function run() {
    if (!session) return;
    if (busy) { again = true; return; }
    busy = true; setStatus("sync");
    try {
      const changed = await pull();
      await push();
      persist();
      if (changed && window.onRemoteChange) window.onRemoteChange();
      setStatus("ok");
    } catch (err) {
      setStatus(navigator.onLine ? "error" : "offline", err.message || String(err));
    } finally {
      busy = false;
      if (again) { again = false; run(); }
    }
  }

  function subscribe() {
    if (channel) sb.removeChannel(channel);
    channel = sb.channel("tagesplan-" + session.user.id)
      .on("postgres_changes", { event: "*", schema: "public", table: TABLE, filter: `user_id=eq.${session.user.id}` }, p => {
        if (!p.new || !p.new.id) return;
        const m = meta();
        if (!m.since || p.new.updated_at > m.since) m.since = p.new.updated_at;
        if (apply(p.new)) { persist(); window.onRemoteChange && window.onRemoteChange(); }
      })
      .subscribe();
  }

  return {
    init,
    get enabled() { return !!sb; },
    get user() { return session && session.user; },
    get status() { return status; },
    get error() { return lastError; },
    onChange(f) { listeners.push(f); },
    changed() { if (!session) return; clearTimeout(timer); timer = setTimeout(run, 700); },
    syncNow: run,
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    async signUp(email, password) {
      const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
      return !data.session; // true = Bestätigungsmail nötig
    },
    async signOut() { await sb.auth.signOut(); },
    // Erinnerungen als Push-Mitteilung (auch wenn die App zu ist)
    pushSupported() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; },
    async pushActive() {
      if (!this.pushSupported() || Notification.permission !== "granted") return false;
      const reg = await navigator.serviceWorker.getRegistration();
      return !!(reg && await reg.pushManager.getSubscription());
    },
    async enablePush(silent) {
      if (!session) throw new Error("Bitte zuerst anmelden.");
      if (!this.pushSupported()) throw new Error("Auf dem iPhone gehen Mitteilungen nur, wenn die App über „Zum Home-Bildschirm“ installiert ist und von dort geöffnet wird.");
      const perm = silent ? Notification.permission : await Notification.requestPermission();
      if (perm !== "granted") throw new Error("Mitteilungen wurden nicht erlaubt. Das kannst du in den Einstellungen des Geräts ändern.");
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        const { data: pub, error } = await sb.rpc("vapid_public_key");
        if (error || !pub) throw new Error("Schlüssel für Mitteilungen fehlt.");
        const key = Uint8Array.from(atob(pub.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((pub.length + 3) % 4)), ch => ch.charCodeAt(0));
        sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
      }
      const j = sub.toJSON();
      const { error } = await sb.from("tagesplan_push_subs").upsert({ user_id: session.user.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, { onConflict: "endpoint" });
      if (error) throw error;
    },
    async disablePush() {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && await reg.pushManager.getSubscription();
      if (sub) { if (sb) await sb.from("tagesplan_push_subs").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); }
    },
    async testPush() {
      const { data, error } = await sb.functions.invoke("tp-remind", { body: { action: "test" } });
      if (error) throw error;
      return data;
    },
  };
})();
