// Findet zu einem Song die 30-Sekunden-Hörprobe: zuerst die fest zugeordnete Deezer-Nummer aus
// hoerproben.js, sonst Suche bei Deezer, danach bei iTunes. Beide sind ohne Konto nutzbar.
globalThis.Hoerprobe = (() => {
  const glatt = t => String(t).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ø/g, 'o').replace(/я/g, 'r').replace(/æ/g, 'ae').replace(/&/g, ' and ').replace(/['’`´.]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const kern = t => glatt(String(t).replace(/\s*[([].*?[)\]]/g, '').replace(/\s+-\s+.*$/, '').replace(/\s+(feat|ft)\.?\s.*$/i, '')) || glatt(t);
  const leute = a => String(a).split(/\s*(?:,|&|\/|\+|\bfeat\.?|\bft\.?|\bmit\b|\bund\b|\bx\b)\s*/i).map(glatt).filter(Boolean);
  const FALSCH = /\b(karaoke|tribute|made famous|originally performed|in the style of|cover version|instrumental|playback|lullaby|8 bit|sped up|slowed|nightcore|ringtone)\b/;
  const ANDERS = /\b(live|remix|mix|acoustic|unplugged|demo|re recorded|rerecorded|neuaufnahme|medley|session|orchestral|reprise|taylors version)\b/;

  // Punkte, wie gut ein Treffer passt. 0 heißt: nicht nehmen.
  function punkte(song, k) {
    const st = glatt(song.t), kt = glatt(k.t), ka = glatt(k.a), alles = kt + ' ' + ka + ' ' + glatt(k.album || '');
    if (!k.url || FALSCH.test(alles) && !FALSCH.test(st)) return 0;
    const a = leute(song.a), b = leute(k.a), ganz = glatt(song.a);
    let p = ka === ganz ? 40 : a[0] && b.includes(a[0]) ? 35 : a.some(x => b.includes(x)) ? 28 : a.some(x => x.length > 3 && (' ' + ka + ' ').includes(' ' + x + ' ')) || ka.length > 3 && (' ' + ganz + ' ').includes(' ' + ka + ' ') ? 22 : 0;
    if (!p) return 0;
    const s1 = kern(song.t), k1 = kern(k.t);
    if (kt === st) p += 50; else if (s1 === k1) p += 44; else if (s1.replace(/ /g, '') === k1.replace(/ /g, '')) p += 42;
    else if (s1.length > 4 && k1.startsWith(s1 + ' ') || k1.length > 4 && s1.startsWith(k1 + ' ')) p += 25; else return 0;
    if (ANDERS.test(kt) && !ANDERS.test(st)) p -= 25;
    if (/\blive\b/.test(glatt(k.album || '')) && !/\blive\b/.test(st)) p -= 12;
    return p;
  }
  function beste(song, liste) {
    let b = null, bp = 39;
    for (const k of liste) { const p = punkte(song, k); if (p > bp) { b = k; bp = p; } }
    return b && { ...b, punkte: bp };
  }
  const deezer = r => ({ id: r.id, t: r.title, a: r.artist && r.artist.name, album: r.album && r.album.title, url: r.preview });
  const itunes = r => ({ t: r.trackName, a: r.artistName, album: r.collectionName, url: r.previewUrl });

  // JSONP, weil Deezer keine direkten Abfragen aus dem Browser erlaubt.
  let nr = 0;
  const hol = adresse => new Promise((ok, nein) => {
    const name = '__zs' + (++nr), el = document.createElement('script');
    const ende = (f, w) => { clearTimeout(uhr); window[name] = () => {}; el.remove(); f(w); };
    const uhr = setTimeout(() => ende(nein, new Error('Zeit')), 9000);
    window[name] = d => ende(ok, d);
    el.onerror = () => ende(nein, new Error('Netz'));
    el.src = adresse + '&callback=' + name;
    document.head.append(el);
  });
  const DZ = 'https://api.deezer.com/', p = encodeURIComponent;
  const wege = song => [
    async () => {
      const nummer = !song.own && (window.HOERPROBEN || {})[(song.l || '').split('/').pop().slice(0, 6)];
      return nummer ? (await hol(DZ + 'track/' + nummer + '?output=jsonp')).preview || null : undefined;
    },
    async () => { const r = await hol(DZ + 'search?output=jsonp&limit=25&q=' + p(song.a + ' ' + song.t)); return (beste(song, (r.data || []).map(deezer)) || {}).url || null; },
    async () => { const r = await hol('https://itunes.apple.com/search?country=de&media=music&entity=song&limit=25&term=' + p(song.a + ' ' + song.t)); return (beste(song, (r.results || []).map(itunes)) || {}).url || null; },
  ];
  // Liefert die Adresse der Hörprobe oder null, wenn es keine gibt. Wirft nur, wenn das Netz fehlt.
  async function finde(song) {
    let netz = null, da = false;
    for (const weg of wege(song)) try { const u = await weg(); if (u) return u; if (u !== undefined) da = true; } catch (e) { netz = e; }
    if (netz && !da) throw netz;
    return null;
  }
  return { finde, beste, punkte, deezer, itunes };
})();
