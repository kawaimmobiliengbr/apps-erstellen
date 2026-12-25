// Ordnet jedem Song der Liste eine Deezer-Nummer zu und schreibt hoerproben.js.
// Aufruf: node werkzeug/hoerproben.mjs   (bereits gefundene Nummern bleiben, "neu" als Argument beginnt von vorn)
import fs from 'node:fs';
import vm from 'node:vm';
const ort = new URL('..', import.meta.url), lies = d => fs.readFileSync(new URL(d, ort), 'utf8');
globalThis.window = globalThis;
vm.runInThisContext(lies('hoerprobe.js')); vm.runInThisContext(lies('hoerproben.js'));
const SONGS = vm.runInThisContext(lies('songs.js') + ';SONGS').filter(s => s.l);
const da = process.argv[2] === 'neu' ? {} : { ...globalThis.HOERPROBEN }, offen = [];
const warte = ms => new Promise(r => setTimeout(r, ms));
async function suche(q) {
  for (let i = 0; i < 6; i++) {
    try {
      const r = await (await fetch('https://api.deezer.com/search?limit=25&q=' + encodeURIComponent(q))).json();
      if (!r.error) return (r.data || []).map(Hoerprobe.deezer);
    } catch (e) { /* gleich nochmal */ }
    await warte(1500 * (i + 1));
  }
  throw new Error('Deezer antwortet nicht: ' + q);
}
const schluessel = s => s.l.split('/').pop().slice(0, 6), liste = SONGS.filter(s => !da[schluessel(s)]);
let n = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let s; (s = liste.shift());) {
    const kern = s.t.replace(/\s*[([].*?[)\]]/g, ''), erster = s.a.split(/,|&| feat/)[0].trim();
    let b = null;
    for (const q of [`artist:"${erster}" track:"${kern}"`, `${s.a} ${s.t}`, `${erster} ${kern}`]) {
      const t = Hoerprobe.beste(s, await suche(q));
      if (t && (!b || t.punkte > b.punkte)) b = t;
      if (b && b.punkte >= 79) break;
      await warte(100);
    }
    if (b && b.punkte >= 60) da[schluessel(s)] = b.id; else offen.push(`${s.t} | ${s.a} | ${s.y}` + (b ? `  (unsicher: ${b.t} | ${b.a}, ${b.punkte})` : ''));
    if (++n % 200 === 0) console.log(n, 'geprüft');
    await warte(120);
  }
}));
const zeilen = SONGS.map(schluessel).filter(k => da[k]).map(k => `'${k}':${da[k]}`);
fs.writeFileSync(new URL('hoerproben.js', ort), '// Deezer-Nummern der Hörproben, Schlüssel = erste 6 Zeichen der Spotify-Kennung. Erzeugt mit werkzeug/hoerproben.mjs.\nwindow.HOERPROBEN = {' + zeilen.join(',').replace(/((?:[^,]*,){8})/g, '$1\n') + '};\n');
console.log(zeilen.length, 'zugeordnet,', offen.length, 'offen'); console.log(offen.join('\n'));
