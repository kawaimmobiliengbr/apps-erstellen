// Datenschicht: LocalStore (nur dieses Gerät) oder SupabaseStore (Cloud, Freunde).
// Beide haben dieselbe Schnittstelle, die app.js nutzt.
(function () {
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));

  // ---------- IndexedDB-Hilfen ----------
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("petri", 1);
      r.onupgradeneeded = () => {
        const db = r.result;
        db.createObjectStore("catches", { keyPath: "id" });
        db.createObjectStore("photos");
        db.createObjectStore("kv");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  function tx(db, store, mode, fn) {
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      const out = fn(s);
      t.oncomplete = () => res(out && "result" in out ? out.result : out);
      t.onerror = () => rej(t.error);
    });
  }

  class LocalStore {
    constructor() { this.mode = "local"; this.urlCache = new Map(); }
    async init() { this.db = await idb(); return true; }
    me() {
      let name = "Ich";
      try { name = localStorage.getItem("petri.name") || "Ich"; } catch (e) {}
      return { id: "local", name };
    }
    setName(n) { try { localStorage.setItem("petri.name", n); } catch (e) {} }
    async listCatches() {
      const all = await tx(this.db, "catches", "readonly", s => s.getAll());
      return all.map(c => ({ ...c, mine: true, owner_name: this.me().name }));
    }
    async saveCatch(c, newPhotos) {
      const old = c.id ? await tx(this.db, "catches", "readonly", s => s.get(c.id)) : null;
      const id = c.id || uid();
      const refs = (old && old.photos) || [];
      for (const blob of newPhotos) {
        const pid = uid();
        await tx(this.db, "photos", "readwrite", s => s.put(blob, pid));
        refs.push(pid);
      }
      const row = { ...c, id, user_id: "local", photos: refs, created_at: (old && old.created_at) || new Date().toISOString() };
      delete row.mine; delete row.owner_name;
      await tx(this.db, "catches", "readwrite", s => s.put(row));
      return row;
    }
    async deleteCatch(c) {
      for (const p of c.photos || []) await tx(this.db, "photos", "readwrite", s => s.delete(p));
      await tx(this.db, "catches", "readwrite", s => s.delete(c.id));
    }
    async photoUrls(c) {
      const out = [];
      for (const p of c.photos || []) {
        if (!this.urlCache.has(p)) {
          const b = await tx(this.db, "photos", "readonly", s => s.get(p));
          if (b) this.urlCache.set(p, URL.createObjectURL(b));
        }
        if (this.urlCache.has(p)) out.push(this.urlCache.get(p));
      }
      return out;
    }
    async exportAll() {
      const catches = await tx(this.db, "catches", "readonly", s => s.getAll());
      return { app: "petri", version: 1, exported_at: new Date().toISOString(), catches };
    }
    async importAll(data) {
      let n = 0;
      for (const c of (data && data.catches) || []) {
        if (!c.id || !c.species) continue;
        await tx(this.db, "catches", "readwrite", s => s.put({ ...c, photos: [] }));
        n++;
      }
      return n;
    }
    onNewCatch() {}
  }

  // ---------- Supabase ----------
  class SupabaseStore {
    constructor(cfg) {
      this.mode = "cloud";
      this.cfg = cfg;
      this.sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true },
      });
      this.profileCache = new Map();
      this.urlCache = new Map();
    }
    async init() {
      const { data } = await this.sb.auth.getSession();
      this.session = data.session;
      if (this.session) await this.loadProfile();
      return !!this.session;
    }
    async signUp(email, password, name) {
      const { data, error } = await this.sb.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
      this.session = data.session;
      if (this.session) await this.loadProfile();
      return !!this.session;
    }
    async signIn(email, password) {
      const { data, error } = await this.sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      this.session = data.session;
      await this.loadProfile();
    }
    async signOut() { await this.sb.auth.signOut(); this.session = null; }
    async loadProfile() {
      const id = this.session.user.id;
      const { data } = await this.sb.from("profiles").select("*").eq("id", id).maybeSingle();
      this.profile = data || { id, display_name: "Ich", friend_code: "" };
    }
    me() { return this.profile ? { id: this.profile.id, name: this.profile.display_name, code: this.profile.friend_code } : null; }
    async setName(n) {
      await this.sb.from("profiles").update({ display_name: n }).eq("id", this.profile.id);
      this.profile.display_name = n;
    }
    async names(ids) {
      const missing = [...new Set(ids)].filter(i => !this.profileCache.has(i));
      if (missing.length) {
        const { data } = await this.sb.from("profiles").select("id,display_name").in("id", missing);
        (data || []).forEach(p => this.profileCache.set(p.id, p.display_name));
      }
    }
    async listCatches() {
      const { data, error } = await this.sb.from("catches").select("*").order("caught_at", { ascending: false }).limit(500);
      if (error) throw error;
      await this.names(data.map(c => c.user_id));
      const me = this.profile.id;
      return data.map(c => ({ ...c, mine: c.user_id === me, owner_name: this.profileCache.get(c.user_id) || "Freund" }));
    }
    async saveCatch(c, newPhotos) {
      const me = this.profile.id;
      const id = c.id || uid();
      const refs = [...(c.photos || [])];
      for (const blob of newPhotos) {
        const path = `${me}/${id}/${uid()}.jpg`;
        const { error } = await this.sb.storage.from("fotos").upload(path, blob, { contentType: "image/jpeg" });
        if (error) throw error;
        refs.push(path);
      }
      const row = { ...c, id, user_id: me, photos: refs };
      delete row.mine; delete row.owner_name; delete row.created_at;
      const { data, error } = await this.sb.from("catches").upsert(row).select().single();
      if (error) throw error;
      return data;
    }
    async deleteCatch(c) {
      if (c.photos && c.photos.length) await this.sb.storage.from("fotos").remove(c.photos);
      const { error } = await this.sb.from("catches").delete().eq("id", c.id);
      if (error) throw error;
    }
    async photoUrls(c) {
      const need = (c.photos || []).filter(p => !this.urlCache.has(p));
      if (need.length) {
        const { data } = await this.sb.storage.from("fotos").createSignedUrls(need, 60 * 60 * 6);
        (data || []).forEach(d => d.signedUrl && this.urlCache.set(d.path, d.signedUrl));
      }
      return (c.photos || []).map(p => this.urlCache.get(p)).filter(Boolean);
    }
    // Freunde
    async friends() {
      const me = this.profile.id;
      const { data, error } = await this.sb.from("friendships").select("*").or(`requester.eq.${me},addressee.eq.${me}`);
      if (error) throw error;
      const other = f => (f.requester === me ? f.addressee : f.requester);
      await this.names(data.map(other));
      return data.map(f => ({ ...f, other: other(f), name: this.profileCache.get(other(f)) || "Unbekannt", incoming: f.addressee === me }));
    }
    async addFriend(code) {
      const { data, error } = await this.sb.rpc("request_friend", { code: code.trim().toUpperCase() });
      if (error) throw error;
      return data;
    }
    async acceptFriend(id) {
      const { error } = await this.sb.from("friendships").update({ status: "accepted" }).eq("id", id);
      if (error) throw error;
    }
    async removeFriend(id) {
      const { error } = await this.sb.from("friendships").delete().eq("id", id);
      if (error) throw error;
    }
    // Live: neue Fänge von Freunden
    onNewCatch(cb) {
      const me = this.profile.id;
      this.channel = this.sb.channel("catches-live")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "catches" }, async payload => {
          const c = payload.new;
          if (!c || c.user_id === me) return;
          await this.names([c.user_id]);
          cb({ ...c, mine: false, owner_name: this.profileCache.get(c.user_id) || "Freund" });
        })
        .subscribe();
    }
    // Web-Push (App geschlossen)
    async vapidKey() {
      if (this.cfg.VAPID_PUBLIC_KEY) return this.cfg.VAPID_PUBLIC_KEY;
      const { data, error } = await this.sb.functions.invoke("notify-friends", { body: { action: "init" } });
      if (error) throw error;
      return data.publicKey;
    }
    async savePushSubscription(sub) {
      const j = sub.toJSON();
      const { error } = await this.sb.from("push_subscriptions").upsert(
        { user_id: this.profile.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth },
        { onConflict: "endpoint" });
      if (error) throw error;
    }
  }

  window.createStore = function (cfg) {
    if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase) return new SupabaseStore(cfg);
    return new LocalStore();
  };
})();
