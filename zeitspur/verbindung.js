// Gemeinsamer Teil von Tablet (index.html) und Handy (handy.html):
// Kennung eines Songs für den QR-Code und der Funkkanal zwischen den Geräten.
window.Verbindung = (() => {
  const ZEICHEN = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const raum = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), n => ZEICHEN[n % 32]).join('');

  // Songs aus der Liste: die ersten 6 Zeichen der Spotify-Kennung (in der Liste eindeutig, kurz für den QR-Code).
  // Eigene Songs: "~" plus Titel, Interpret und Spotify-Kennung, unleserlich verpackt.
  const kurz = s => (/^https:\/\/open\.spotify\.com\/track\/(\w{6})/.exec(s.l || '') || [])[1];
  const pack = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const auspack = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
  const kennung = s => (!s.own && kurz(s)) || '~' + pack([s.t, s.a, (/\/track\/(\w+)/.exec(s.l || '') || [])[1] || ''].join('\n'));
  function song(k) {
    if (!k) return null;
    if (k[0] !== '~') return SONGS.find(s => kurz(s) === k) || null;
    try { const [t, a, i] = auspack(k.slice(1)).split('\n'); return t && a ? { t, a, l: /^\w+$/.test(i || '') ? 'https://open.spotify.com/track/' + i : '', own: 1 } : null; } catch (e) { return null; }
  }
  const adresse = (r, s) => new URL('handy.html#' + r + '-' + kennung(s), location.href).href;
  const lies = hash => { const m = /^#([A-HJ-NP-Z2-9]{5})(?:-(~?[\w-]+))?$/.exec(hash || ''); return m ? { raum: m[1], kennung: m[2] || '' } : null; };

  // rolle: 'tablet' oder 'handy'. melde(nachricht) kommt vom anderen Gerät, stand({an, handys, tablet, da}) bei jeder Änderung.
  function kanal(r, rolle, melde, stand) {
    const c = window.ZEITSPUR_CONFIG || {};
    const ich = rolle + '-' + raum();
    let an = false, handys = 0, tablet = false, da = [], ch = null, sb = null;
    const sag = () => stand({ an, handys, tablet, da });
    if (c.SUPABASE_URL && window.supabase) try {
      sb = supabase.createClient(c.SUPABASE_URL, c.SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
      ch = sb.channel('zeitspur-' + r, { config: { broadcast: { self: false }, presence: { key: ich } } });
      ch.on('broadcast', { event: 'm' }, e => {
        if (!e.payload || e.payload.von === rolle) return;
        if (e.payload.von === 'tablet' && !tablet) { tablet = true; sag(); }
        melde(e.payload);
      })
        .on('presence', { event: 'sync' }, () => {
          da = Object.keys(ch.presenceState());
          handys = da.filter(k => k.startsWith('handy-')).length;
          tablet = da.some(k => k.startsWith('tablet-'));
          sag();
        })
        .subscribe(s => {
          an = s === 'SUBSCRIBED';
          if (an) { ch.track({ rolle }); melde({ k: 'an' }); } else { handys = 0; tablet = false; da = []; }
          sag();
        });
    } catch (e) { ch = null; }
    return { sende(m) { if (ch && an) ch.send({ type: 'broadcast', event: 'm', payload: { ...m, von: rolle, ich } }); }, zu() { an = false; if (ch) sb.removeChannel(ch); ch = null; } };
  }
  return { raum, kennung, song, adresse, lies, kanal };
})();
