// Ganze Songs mit Spotify Premium, direkt in der Handyseite (Web Playback SDK). Anmeldung per PKCE,
// ohne Server und ohne Geheimnis. Der Songname wird nirgends angezeigt oder weitergegeben.
window.Spot = (() => {
  const cid = (window.ZEITSPUR_CONFIG || {}).SPOTIFY_CLIENT_ID || '', LAGER = 'zeitspur-spotify', WEG = 'zeitspur-spotify-weg';
  const RECHTE = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state';
  const zurueck = () => location.origin + location.pathname;
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const setz = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) {} };
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const zufall = n => b64(crypto.getRandomValues(new Uint8Array(n)));
  const angemeldet = () => !!(cid && lies(LAGER));

  async function anmelden() {
    const v = zufall(48), state = zufall(12);
    setz(WEG, { v, state, hash: location.hash });
    const c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: cid, response_type: 'code', redirect_uri: zurueck(), scope: RECHTE, state, code_challenge_method: 'S256', code_challenge: c });
  }
  async function hol(daten) {
    const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', body: new URLSearchParams({ client_id: cid, ...daten }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(d.error || 'Anmeldung'), { status: r.status });
    const alt = lies(LAGER) || {};
    setz(LAGER, { zugang: d.access_token, neu: d.refresh_token || alt.neu, bis: Date.now() + (d.expires_in - 120) * 1000 });
    return d.access_token;
  }
  // Nach der Anmeldung zurück auf der Seite: Code einlösen und den gescannten Song wiederherstellen.
  async function rueckkehr() {
    const q = new URLSearchParams(location.search);
    if (!q.has('state') || !(q.has('code') || q.has('error'))) return '';
    const w = lies(WEG); setz(WEG, null);
    const passt = w && w.state === q.get('state');
    history.replaceState(null, '', location.pathname + (w ? w.hash : ''));
    if (!passt) return 'Die Anmeldung ist abgelaufen. Bitte nochmal versuchen.';
    if (q.has('error')) return 'Spotify-Anmeldung abgebrochen.';
    try { await hol({ grant_type: 'authorization_code', code: q.get('code'), redirect_uri: zurueck(), code_verifier: w.v }); return ''; } catch (e) { return 'Die Spotify-Anmeldung hat nicht geklappt.'; }
  }
  const allein = f => navigator.locks ? navigator.locks.request('zeitspur-spotify', f) : f();
  const zugang = neu => allein(async () => {
    const t = lies(LAGER); if (!t) throw new Error('abgemeldet');
    if (t.bis > Date.now() && t.zugang !== neu) return t.zugang;
    try { return await hol({ grant_type: 'refresh_token', refresh_token: t.neu }); } catch (e) { if (e.status === 400) setz(LAGER, null); throw e; }
  });
  async function api(weg, opt = {}) {
    let t = await zugang();
    for (let i = 0; ; i++) {
      const r = await fetch('https://api.spotify.com/v1/' + weg, { ...opt, headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' } });
      if (r.status === 401 && !i) { t = await zugang(t); continue; }
      if (!r.ok) throw Object.assign(new Error('Spotify ' + r.status), { status: r.status });
      return r;
    }
  }

  let player = null, geraet = '', start = null, lied = '', aktiv = false, soll = '', frueher = new Set(), z = { laeuft: false, fertig: false, pos: 0, dauer: 0, um: 0 }, beiStand = () => {}, beiAus = () => {};
  const jetzt = () => Math.min(z.dauer, z.pos + (z.laeuft ? Date.now() - z.um : 0));
  function stand(s) {
    if (!s) { z.laeuft = false; return beiStand(); }
    const tr = (s.track_window && s.track_window.current_track) || {}, id = tr.id, ids = [id, tr.linked_from && tr.linked_from.id];
    // Ein verspäteter Start des vorigen Songs (auf dem Tablet wurde inzwischen getauscht): sofort anhalten.
    if (!aktiv || !ids.includes(soll) && ids.some(i => frueher.has(i))) { if (!s.paused) player.pause(); return; }
    if (!lied && !s.paused) lied = id;
    // Spotify hängt manchmal von selbst weitere Songs an: dann anhalten.
    if (lied && id !== lied) { if (!s.paused) player.pause(); z = { ...z, laeuft: false, fertig: true, pos: 0 }; return beiStand(); }
    const ende = s.paused && s.position === 0 && z.dauer > 0 && jetzt() > z.dauer - 3000;
    z = { laeuft: !s.paused, fertig: ende || z.fertig && s.paused, pos: s.position, dauer: s.duration, um: Date.now() };
    beiStand();
  }
  // Baut den Player auf. Erfüllt sich, sobald er bereit ist.
  function vorbereiten() {
    return start = start || new Promise((ok, nein) => {
      const uhr = setTimeout(() => scheitern('Der Spotify-Player startet auf diesem Handy nicht.'), 15000);
      const scheitern = t => { clearTimeout(uhr); start = null; geraet = ''; if (player) player.disconnect(); player = null; nein(new Error(t)); beiAus(t); };
      const bau = () => {
        player = new Spotify.Player({ name: 'Zeitspur', volume: 1, getOAuthToken: cb => zugang().then(cb, () => scheitern('Bitte neu bei Spotify anmelden.')) });
        player.addListener('ready', d => { clearTimeout(uhr); geraet = d.device_id; ok(); });
        player.addListener('not_ready', () => { z.laeuft = false; beiStand(); });
        player.addListener('player_state_changed', stand);
        player.addListener('autoplay_failed', () => { z.laeuft = false; beiStand(); });
        player.addListener('initialization_error', () => scheitern('Der Spotify-Player startet auf diesem Handy nicht.'));
        player.addListener('authentication_error', () => { setz(LAGER, null); scheitern('Bitte neu bei Spotify anmelden.'); });
        player.addListener('account_error', () => scheitern('Dieses Spotify-Konto hat kein passendes Premium.'));
        player.connect();
      };
      if (window.Spotify) return bau();
      window.onSpotifyWebPlaybackSDKReady = bau;
      const el = document.createElement('script'); el.src = 'https://sdk.scdn.co/spotify-player.js';
      el.onerror = () => { el.remove(); scheitern('Spotify ist gerade nicht erreichbar.'); };
      document.head.append(el);
    });
  }
  async function kennung(song) {
    const id = (song.l || '').split('/track/')[1]; if (id) return id.split('?')[0];
    const r = await (await api('search?type=track&limit=10&q=' + encodeURIComponent(song.t + ' ' + song.a))).json();
    return (Hoerprobe.beste(song, r.tracks.items.map(x => ({ id: x.id, t: x.name, a: x.artists.map(k => k.name).join(', '), album: x.album.name, url: 'ja' }))) || {}).id || null;
  }
  return {
    moeglich: !!cid, angemeldet, anmelden, rueckkehr, vorbereiten, kennung,
    abmelden() { setz(LAGER, null); if (player) player.disconnect(); player = null; start = null; geraet = ''; },
    melde(a, b) { beiStand = a; beiAus = b; },
    get laeuft() { return z.laeuft; }, get fertig() { return z.fertig; }, get zeit() { return jetzt(); }, get dauer() { return z.dauer; },
    wecken() { if (player && player.activateElement) player.activateElement(); }, // muss direkt im Tippen passieren
    async spiele(id) { if (soll && soll !== id) frueher.add(soll); frueher.delete(id); soll = id; aktiv = true; lied = ''; z = { laeuft: false, fertig: false, pos: 0, dauer: 0, um: 0 }; await api('me/player/play?device_id=' + geraet, { method: 'PUT', body: JSON.stringify({ uris: ['spotify:track:' + id] }) }); },
    weiter() { return player && player.resume(); },
    stopp() { if (player && z.laeuft) { z = { ...z, pos: jetzt(), laeuft: false }; player.pause(); } },
    leeren() { this.stopp(); aktiv = false; z = { laeuft: false, fertig: false, pos: 0, dauer: 0, um: 0 }; },
    vorn() { return player && player.seek(0); },
  };
})();
