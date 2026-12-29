// Rechenkern: Schätzwerte, Zeitberechnung und automatische Vorschläge. Ohne DOM, damit er sich einzeln testen lässt.
"use strict";
(() => {
  const TYPEN = {
    batterie:   { name: "Batterie",       mehrzahl: "Batterien",          einheit: "Stück" },
    verbund:    { name: "Verbund",        mehrzahl: "Verbundfeuerwerk",   einheit: "Stück" },
    rakete:     { name: "Raketen",        mehrzahl: "Raketen",            einheit: "Packung", pool: true, takt: 6, brennt: 6 },
    singleshot: { name: "Single Shots",   mehrzahl: "Single Shots und Bombenrohre", einheit: "Packung", pool: true, takt: 4, brennt: 4 },
    boeller:    { name: "Böller",         mehrzahl: "Böller",             einheit: "Packung", pool: true, takt: 4, brennt: 3 },
    fontaene:   { name: "Fontäne",        mehrzahl: "Fontänen und Vulkane", einheit: "Packung" },
    roemisch:   { name: "Römisches Licht", mehrzahl: "Römische Lichter",  einheit: "Packung" },
    sortiment:  { name: "Sortiment",      mehrzahl: "Sortimente",         einheit: "Packung" },
    sonstiges:  { name: "Sonstiges",      mehrzahl: "Sonstiges",          einheit: "Packung" },
  };
  const WECHSEL = 10; // Sekunden, die eine Person mindestens braucht, bis sie den nächsten Artikel anzünden kann
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // --- Schätzwerte: nur dort, wo Hersteller oder Tim nichts angegeben haben ---
  function werte(p) {
    const teile = Math.max(1, p.teile || 1);
    const schuss = p.schuss || (p.typ === "verbund" ? 110 : p.typ === "batterie" ? 25 : p.typ === "roemisch" ? 8 : 1);
    let kaliber = p.kaliber;
    if (!kaliber) {
      if (p.typ === "verbund") kaliber = 25;
      else if (p.typ === "batterie") { const jeSchuss = p.preis ? p.preis / schuss : 0.4; kaliber = jeSchuss > 0.9 ? 30 : jeSchuss > 0.45 ? 25 : jeSchuss > 0.2 ? 20 : 14; }
      else if (p.typ === "singleshot") kaliber = 25;
      else kaliber = 15;
    }
    let hoehe = p.hoehe;
    if (!hoehe) hoehe = p.typ === "fontaene" ? 4 : p.typ === "rakete" || p.typ === "sortiment" ? 60 : p.typ === "boeller" ? 1 : p.typ === "roemisch" ? 15 : p.typ === "sonstiges" ? 3 : Math.round(clamp(kaliber * 1.6, 15, 50));
    let dauer = p.dauer;
    if (!dauer) {
      if (p.typ === "batterie") dauer = Math.round(clamp(21 + schuss * 0.27, 15, 95));
      else if (p.typ === "verbund") dauer = Math.round(clamp(42 + schuss * 0.32, 45, 150));
      else if (p.typ === "fontaene") dauer = 50;
      else if (p.typ === "roemisch") dauer = 25;
      else if (p.typ === "sortiment" || p.typ === "sonstiges") dauer = 30;
      else dauer = TYPEN[p.typ].brennt;
    }
    let nem = p.nem ? p.nem / teile : null;
    if (!nem) {
      const jeSchuss = kaliber >= 28 ? 17 : kaliber >= 23 ? 11 : kaliber >= 18 ? 7 : 2.6;
      if (p.typ === "batterie") nem = clamp(schuss * jeSchuss, 20, 500);
      else if (p.typ === "verbund") nem = clamp(schuss * jeSchuss, 300, 2000);
      else if (p.typ === "rakete") nem = 16;
      else if (p.typ === "singleshot") nem = 12;
      else if (p.typ === "boeller") nem = 3;
      else if (p.typ === "fontaene") nem = 80;
      else if (p.typ === "roemisch") nem = 20;
      else if (p.typ === "sortiment") nem = clamp(teile * 2, 50, 600) / teile;
      else nem = 5;
    }
    return {
      teile, schuss, kaliber, hoehe, dauer, nem,
      geschaetzt: { dauer: !p.dauer, nem: !p.nem, hoehe: !p.hoehe, kaliber: !p.kaliber, schuss: !p.schuss },
    };
  }
  // Wucht 0..100, daraus 1 bis 5 Balken
  function kraft(p) {
    if (p.wucht) return p.wucht * 20 - 10;
    const w = werte(p);
    if (p.typ === "boeller") return 25;
    if (p.typ === "rakete") return 40;
    if (p.typ === "singleshot") return clamp(20 + w.kaliber, 30, 60);
    if (p.typ === "fontaene") return 12;
    if (p.typ === "roemisch") return 15;
    if (p.typ === "sortiment" || p.typ === "sonstiges") return 8;
    // „200 g“ ist auf kleinen Batterien oft nur die Obergrenze der Klasse, deshalb nach Schuss und Kaliber begrenzen
    const jeSchuss = w.kaliber >= 28 ? 26 : w.kaliber >= 23 ? 18 : w.kaliber >= 18 ? 12 : 4;
    const n = clamp(Math.log(Math.min(w.nem, w.schuss * jeSchuss) / 40) / Math.log(2000 / 40), 0, 1);
    return clamp(100 * (n * 0.72 + clamp((w.kaliber - 8) / 22, 0, 1) * 0.16 + clamp(w.hoehe / 60, 0, 1) * 0.12), 1, 100);
  }
  const wucht = p => clamp(Math.ceil(kraft(p) / 20), 1, 5);

  // Wie viel vom Artikel lässt sich einplanen?
  const planTyp = p => (p.typ === "sortiment" && p.raketen ? "rakete" : p.typ);
  const istPool = p => !!TYPEN[planTyp(p)].pool;
  function vorrat(p) {
    if (p.typ === "sortiment") return p.raketen ? p.raketen * p.menge : p.menge;
    return Math.max(1, p.teile || 1) * p.menge;
  }

  // --- Zeitplan ausrechnen ---
  // plan: {pause, lunte, personen, eintraege:[{id, artikel, anzahl, takt, dauer, mit, versatz, phase}]}
  function dauerVon(e, p) {
    if (istPool(p)) {
      const t = TYPEN[planTyp(p)], einzeln = p.typ === "sortiment" ? t.brennt : e.dauer || (p.dauer ? Math.min(p.dauer, 12) : t.brennt);
      return (e.anzahl - 1) * (e.takt || t.takt) + einzeln;
    }
    return e.dauer || werte(p).dauer;
  }
  function zeitplan(plan, artikelMap) {
    const personen = plan.personen || 1, lunte = plan.lunte ?? 5, pause = plan.pause ?? 3;
    const frei = Array(personen).fill(-Infinity);
    let blockStart = 0, blockEnde = null, nr = 0, chef = 0;
    const zeilen = [];
    for (const e of plan.eintraege) {
      const p = artikelMap.get(e.artikel);
      if (!p) continue;
      const pool = istPool(p), dauer = dauerVon(e, p), takt = e.takt || TYPEN[planTyp(p)].takt;
      const beschaeftigt = pool ? (e.anzahl - 1) * takt + WECHSEL : WECHSEL;
      const mit = !!e.mit && zeilen.length > 0;
      let start;
      if (mit) start = blockStart + (e.versatz || 0);
      else {
        start = blockEnde === null ? 0 : blockEnde + pause + (e.versatz || 0);
        // nicht früher als der vorherige Artikel und nur, wenn jemand die Hände frei hat
        if (blockEnde !== null) start = Math.max(start, blockStart + 1, Math.min(...frei) + lunte);
      }
      start = Math.max(0, Math.round(start));
      const zuenden = start - lunte;
      const fruehest = Math.min(...frei) + lunte;
      let wer = frei.findIndex(f => f <= zuenden), eng = false;
      if (wer < 0) { wer = frei.indexOf(Math.min(...frei)); eng = true; }
      frei[wer] = Math.max(frei[wer], zuenden + beschaeftigt);
      if (!mit) chef = nr + 1;
      const z = { e, p, nr: ++nr, chef, start, dauer, ende: start + dauer, zuenden, wer, eng, mit, pool, takt, fruehest, blockStart, blockEnde };
      zeilen.push(z);
      if (mit) blockEnde = Math.max(blockEnde, z.ende); else { blockStart = start; blockEnde = z.ende; }
    }
    return { zeilen, dauer: zeilen.reduce((m, z) => Math.max(m, z.ende), 0), eng: zeilen.filter(z => z.eng).length };
  }

  const verplant = plan => { const m = new Map(); for (const e of plan.eintraege) m.set(e.artikel, (m.get(e.artikel) || 0) + (e.anzahl || 1)); return m; };

  // --- Umstellen ---
  // Der Plan als Abschnitte mit Gruppen: der erste Eintrag einer Gruppe startet, die übrigen zünden gleichzeitig mit ihm.
  // Leergeräumte Abschnitte stehen in plan.leer als {name, pos}, damit man dort wieder etwas ablegen kann.
  function gliedern(plan) {
    const abs = [];
    for (const e of plan.eintraege) {
      const a = abs[abs.length - 1], name = e.phase || "";
      if (e.mit && a) a.gruppen[a.gruppen.length - 1].push(e);
      else if (a && a.name === name) a.gruppen.push([e]);
      else abs.push({ name, gruppen: [[e]] });
    }
    for (const l of plan.leer || []) abs.splice(clamp(l.pos, 0, abs.length), 0, { name: l.name, gruppen: [] });
    return abs;
  }
  function zusammen(plan, abs) {
    const l = [];
    for (const a of abs) {
      const v = l[l.length - 1], gruppen = a.gruppen.filter(g => g.length);
      if (!gruppen.length && !a.name) continue;
      if (v && v.name === a.name) v.gruppen.push(...gruppen); else l.push({ name: a.name, gruppen });
    }
    plan.eintraege = l.flatMap(a => a.gruppen.flatMap(g => g.map((e, i) => { e.phase = a.name; if (i) e.mit = true; else if (e.mit) { delete e.mit; delete e.versatz; delete e.auto; } return e; })));
    if (plan.eintraege[0]) { delete plan.eintraege[0].versatz; delete plan.eintraege[0].auto; }
    const leer = plan.eintraege.length ? l.map((a, pos) => ({ name: a.name, pos, n: a.gruppen.length })).filter(a => !a.n).map(({ name, pos }) => ({ name, pos })) : [];
    if (leer.length) plan.leer = leer; else delete plan.leer;
  }
  const finden = (abs, id) => { for (let s = 0; s < abs.length; s++) for (let g = 0; g < abs[s].gruppen.length; g++) { const j = abs[s].gruppen[g].findIndex(e => e.id === id); if (j >= 0) return { s, g, j, gruppe: abs[s].gruppen[g] }; } return null; };
  // Ziel: {ab, vor} = eigener Platz im Abschnitt ab vor dem Eintrag vor (null: ans Ende),
  // {bei, vor} = gleichzeitig mit dem Eintrag bei. Wer eine Gruppe anführt, nimmt sie mit.
  function umsetzen(plan, id, ziel) {
    const abs = gliedern(plan), von = finden(abs, id); if (!von) return false;
    const los = von.gruppe.splice(von.j, von.j ? 1 : von.gruppe.length), e = los[0];
    if (ziel.bei) {
      const nach = finden(abs, ziel.bei); if (!nach) return false;
      if (nach.gruppe !== von.gruppe) { delete e.versatz; delete e.auto; }
      const i = ziel.vor ? nach.gruppe.findIndex(x => x.id === ziel.vor) : -1;
      nach.gruppe.splice(i < 1 ? nach.gruppe.length : i, 0, ...los);
    } else {
      const a = abs[ziel.ab]; if (!a) return false;
      if (e.versatz < 0) delete e.versatz; // „startet früher“ galt dem alten Vorgänger
      const i = ziel.vor ? a.gruppen.findIndex(g => g.length && g[0].id === ziel.vor) : -1;
      a.gruppen.splice(i < 0 ? a.gruppen.length : i, 0, los);
    }
    zusammen(plan, abs); return true;
  }
  // Hat beim gleichzeitigen Zünden niemand die Hände frei, startet der Artikel so früh wie möglich danach.
  // Solche Zeiten tragen auto und werden bei jeder Änderung neu gerechnet, selbst eingestellte bleiben stehen.
  function ausgleichen(plan, artikelMap) {
    for (const e of plan.eintraege) if (e.auto) { delete e.auto; delete e.versatz; }
    for (let n = 0; n < plan.eintraege.length; n++) {
      const r = zeitplan(plan, artikelMap).zeilen.find(x => x.eng && x.mit && x.e.versatz === undefined); if (!r) break;
      r.e.versatz = clamp(r.fruehest - r.blockStart, 0, 3600); r.e.auto = true;
    }
  }
  // Ein Schritt nach oben (-1) oder unten (1). An der Grenze geht es zuerst in den Nachbarabschnitt.
  function schritt(plan, id, d) {
    const abs = gliedern(plan), o = finden(abs, id); if (!o) return null;
    const G = abs[o.s].gruppen, kopf = g => (g ? g[0].id : null);
    if (o.j) {
      if (d < 0) return o.j > 1 ? { bei: kopf(o.gruppe), vor: o.gruppe[o.j - 1].id } : { ab: o.s, vor: kopf(o.gruppe) };
      return o.j < o.gruppe.length - 1 ? { bei: kopf(o.gruppe), vor: (o.gruppe[o.j + 2] || {}).id || null } : { ab: o.s, vor: kopf(G[o.g + 1]) };
    }
    if (d < 0) return o.g > 0 ? { ab: o.s, vor: kopf(G[o.g - 1]) } : o.s > 0 ? { ab: o.s - 1, vor: null } : null;
    return o.g < G.length - 1 ? { ab: o.s, vor: kopf(G[o.g + 2]) } : o.s < abs.length - 1 ? { ab: o.s + 1, vor: kopf(abs[o.s + 1].gruppen[0]) } : null;
  }
  // Fällt der Anführer einer Gruppe weg, rückt der nächste nach
  function herausnehmen(plan, weg) {
    const abs = gliedern(plan);
    for (const a of abs) a.gruppen = a.gruppen.map(g => g.filter(e => !weg(e)));
    zusammen(plan, abs);
  }

  // --- Automatischer Vorschlag ---
  const STILE = {
    finale:  { name: "Großes Finale",  kurz: "Starker Start, langsam steigern, Ruhepunkt, dann das Beste zum Schluss." },
    wellen:  { name: "In Wellen",      kurz: "Mehrere Höhepunkte: jede Welle fängt klein an und endet groß." },
    vollgas: { name: "Vollgas",        kurz: "Dicht hintereinander, kaum Pausen, von Anfang an volle Wucht." },
    ruhig:   { name: "Bunt und ruhig", kurz: "Farben statt Krach: ohne Böller und Single Shots, mit Zeit zum Gucken." },
  };
  let zaehler = 0;
  const neueId = () => "e" + Date.now().toString(36) + (zaehler++).toString(36);

  function vorschlag(bestand, opt) {
    const o = Object.assign({ stil: "finale", personen: 1, pause: 3, lunte: 5, maxMin: 0 }, opt);
    const map = new Map(bestand.map(p => [p.id, p]));
    const zwei = o.personen >= 2;
    let schuesse = [], fontaenen = [], roemisch = [], raketen = [], shots = [], boeller = [];
    for (const p of bestand) {
      const n = vorrat(p), t = planTyp(p);
      if (t === "batterie" || t === "verbund") for (let i = 0; i < n; i++) schuesse.push(p);
      else if (t === "fontaene") for (let i = 0; i < Math.min(n, 6); i++) fontaenen.push(p);
      else if (t === "roemisch") for (let i = 0; i < Math.min(n, 4); i++) roemisch.push(p);
      else if (t === "rakete") raketen.push([p, n]);
      else if (t === "singleshot") shots.push([p, n]);
      else if (t === "boeller") boeller.push([p, Math.min(n, 20)]);
    }
    const nachKraft = (a, b) => kraft(a) - kraft(b) || a.name.localeCompare(b.name);
    schuesse.sort(nachKraft);
    // Raketen aus Familiensortimenten sind kleiner: sie kommen zuerst dran, die richtigen Raketen später
    raketen.sort((a, b) => (a[0].typ === "sortiment" ? 0 : 1) - (b[0].typ === "sortiment" ? 0 : 1));
    if (o.stil === "ruhig") { boeller = []; shots = []; }
    const salven = (pools, gross) => {
      const aus = [];
      for (const [p, n] of pools) { let r = n; const teile = Math.ceil(n / gross); for (let i = 0; i < teile; i++) { const k = Math.ceil(r / (teile - i)); aus.push([p, k]); r -= k; } }
      return aus;
    };
    const E = (p, phase, extra) => Object.assign({ id: neueId(), artikel: p.id, anzahl: 1, phase }, extra);
    const S = (s, phase, extra) => E(s[0], phase, Object.assign({ anzahl: s[1] }, extra));

    function bauen(liste, fo, ro, ra, si, bo) {
      const plan = { stil: o.stil, personen: o.personen, pause: o.pause, lunte: o.lunte, eintraege: [] };
      const out = plan.eintraege, B = liste.slice();
      // Raketen und Böller neben einer laufenden Batterie nur, wenn eine zweite Person da ist
      const dazu = (s, phase) => out.push(S(s, phase, zwei && out.length && !out[out.length - 1].mit ? { mit: true } : {}));
      const ruhepunkt = phase => {
        const f = fo.splice(0, Math.min(fo.length, zwei ? 2 : 1));
        f.forEach((p, i) => out.push(E(p, phase, i ? { mit: true } : {})));
        const r = ro.splice(0, Math.min(ro.length, f.length && !zwei ? 0 : 1));
        r.forEach(p => out.push(E(p, phase, f.length === 1 ? { mit: true } : {})));
        return f.length + r.length;
      };
      if (o.stil === "vollgas") plan.pause = 0;
      if (o.stil === "ruhig") plan.pause = Math.max(o.pause, 6);

      if (o.stil === "wellen") {
        const w = clamp(Math.round(B.length / 3), 1, 5), wellen = Array.from({ length: w }, () => []);
        // stärkste Artikel von hinten verteilen, damit die letzte Welle die größte ist
        B.slice().reverse().forEach((p, i) => wellen[w - 1 - (i % w)].push(p));
        wellen.forEach((l, i) => {
          const phase = i === w - 1 && w > 1 ? "Letzte Welle" : (i + 1) + ". Welle";
          l.reverse().forEach((p, j) => {
            out.push(E(p, phase));
            if (j === l.length - 1) { if (ra.length) dazu(ra.shift(), phase); if (bo.length && i === 0) dazu(bo.shift(), phase); }
            else if (si.length) dazu(si.shift(), phase);
          });
          if (i < w - 1) ruhepunkt("Atempause");
        });
      } else if (o.stil === "vollgas") {
        const letzte = B.pop(), erste = B.pop();
        if (erste) out.push(E(erste, "Auftakt"));
        if (bo.length) dazu(bo.shift(), "Auftakt");
        const rest = B.reverse();
        rest.forEach((p, i) => {
          const paar = zwei && i % 2 === 1 && kraft(p) < 70;
          out.push(E(p, "Dauerfeuer", paar ? { mit: true } : {}));
          if (!paar && i % 3 === 2) { if (ra.length) dazu(ra.shift(), "Dauerfeuer"); else if (si.length) dazu(si.shift(), "Dauerfeuer"); }
        });
        if (letzte) out.push(E(letzte, "Finale"));
        if (ra.length && zwei) dazu(ra.shift(), "Finale");
      } else if (o.stil === "ruhig") {
        const finale = B.pop();
        const start = B.length > 2 ? B.splice(Math.floor(B.length / 2), 1)[0] : B.shift();
        if (start) out.push(E(start, "Auftakt"));
        B.forEach((p, i) => { out.push(E(p, "Farbenspiel")); if (i % 2 === 1) { if (fo.length || ro.length) ruhepunkt("Farbenspiel"); else if (ra.length) dazu(ra.shift(), "Farbenspiel"); } });
        while (fo.length || ro.length) { if (!ruhepunkt("Farbenspiel")) break; }
        if (finale) out.push(E(finale, "Ausklang"));
        if (ra.length && zwei) dazu(ra.shift(), "Ausklang");
      } else {
        const nFinale = B.length >= 8 ? 3 : B.length >= 4 ? 2 : B.length >= 2 ? 1 : 0;
        const finale = B.splice(B.length - nFinale, nFinale);
        // Auftakt: kräftig, aber nicht das Beste, möglichst kurz und knackig
        let auf = null;
        if (B.length) {
          const kand = B.map((p, i) => [i, kraft(p) - werte(p).dauer * 0.4]).slice(Math.floor(B.length / 2));
          kand.sort((a, b) => b[1] - a[1]); auf = B.splice(kand[0][0], 1)[0];
        }
        if (auf) out.push(E(auf, "Auftakt"));
        if (bo.length && zwei) dazu(bo.shift(), "Auftakt");
        const mitte = Math.ceil(B.length * 0.55), auf1 = B.slice(0, mitte), steig = B.slice(mitte);
        // kleiner Sägezahn, damit nicht zwei fast gleiche Batterien aufeinander folgen
        for (let i = 0; i + 1 < auf1.length; i += 2) [auf1[i], auf1[i + 1]] = [auf1[i + 1], auf1[i]];
        const salveVorFinale = ra.length > 1 ? ra.pop() : null, salveFinale = ra.length ? ra.pop() : null;
        auf1.forEach((p, i) => { out.push(E(p, "Aufbau")); if (i % 2 === 1) { if (si.length > 1) dazu(si.shift(), "Aufbau"); else if (ra.length) dazu(ra.shift(), "Aufbau"); } });
        ruhepunkt("Ruhepunkt");
        if (fo.length > 2) ruhepunkt("Ruhepunkt");
        steig.forEach((p, i) => { out.push(E(p, "Steigerung")); if (si.length) dazu(si.shift(), "Steigerung"); else if (ra.length && i % 2 === 0) dazu(ra.shift(), "Steigerung"); });
        if (bo.length && !zwei) out.push(S(bo.shift(), "Steigerung"));
        if (salveVorFinale) dazu(salveVorFinale, "Steigerung");
        // allein kann man Raketen nicht neben der letzten Batterie starten, also davor
        if (salveFinale && !zwei && finale.length) out.push(S(salveFinale, "Finale"));
        finale.forEach((p, i) => {
          const letztes = i === finale.length - 1;
          // mit zweiter Person setzt der letzte Artikel schon in die Endphase des vorletzten ein
          out.push(E(p, "Finale", letztes && i > 0 && zwei ? { versatz: -8 } : {}));
          if (letztes && salveFinale && zwei) dazu(salveFinale, "Finale");
        });
        if (!finale.length && salveFinale) out.push(S(salveFinale, "Finale"));
      }
      // Was an Salven übrig ist, sinnvoll vor den letzten Artikel legen (höchstens zwei Salven)
      if (!out.length) { ruhepunkt("Auftakt"); if (bo.length) dazu(bo.shift(), "Auftakt"); } // nur Fontänen oder Böller da
      const rest = [...ra, ...si], extra = rest.splice(2);
      if (rest.length) {
        const erstesFinale = out.findIndex(e => e.phase === "Finale");
        const i = erstesFinale > 0 ? erstesFinale : Math.max(0, out.map(e => !e.mit).lastIndexOf(true)), ph = i > 0 ? out[i - 1].phase : (out[0] || {}).phase || "Auftakt";
        out.splice(i, 0, ...rest.map(s => S(s, ph)));
      }
      // Ohne Zeitgrenze sollen auch die übrigen Raketen und Bombenrohre mit: gleichmäßig zwischen die Batterien verteilt
      if (!o.maxMin && extra.length) {
        const allein = out.filter((e, i) => !e.mit && e.phase !== "Finale" && !istPool(map.get(e.artikel)) && !(out[i + 1] || {}).mit), n = Math.min(extra.length, Math.max(4, allein.length));
        for (let k = 0; k < n; k++) {
          const nach = allein[Math.floor((k * allein.length) / n)], i = nach ? out.indexOf(nach) : out.length - 1;
          out.splice(i + 1, 0, S(extra[k], (out[Math.max(0, i)] || {}).phase || "Auftakt", zwei && nach && !(out[i + 1] || {}).mit ? { mit: true } : {}));
        }
      }
      // Engstellen auflösen: später starten, wenn gerade niemand die Hände frei hat, sonst hintereinander
      for (let k = 0; k < out.length + 5; k++) {
        const z = zeitplan(plan, map).zeilen.find(q => q.eng);
        if (!z) break;
        if (z.mit && z.fruehest < z.blockEnde - 5) { z.e.versatz = Math.max(0, z.fruehest - z.blockStart); z.e.auto = true; } else { delete z.e.mit; delete z.e.versatz; }
      }
      return plan;
    }

    const args = () => [fontaenen.slice(), roemisch.slice(), salven(raketen, 5), salven(shots, 5), zwei ? salven(boeller, 10).slice(0, 2) : salven(boeller, 5).slice(0, 1)];
    let plan = bauen(schuesse, ...args());
    if (o.maxMin > 0) {
      const max = o.maxMin * 60, laenge = pl => zeitplan(pl, map).dauer;
      let B = schuesse.slice(), f = fontaenen.slice(), a = args();
      while (laenge(plan) > max) {
        if (f.length > 1 || (f.length && B.length < 6)) f.pop();
        else if (a[4].length > 1) a[4].pop();
        else if (a[2].length > 2) a[2].pop();
        else if (a[3].length > 1) a[3].pop();
        else if (B.length > 2) B.splice(0, 1);
        else if (a[1].length) a[1].pop();
        else if (a[2].length) a[2].pop();
        else if (a[3].length) a[3].pop();
        else if (a[4].length) a[4].pop();
        else if (f.length) f.pop();
        else if (B.length > 1) {
          // passt der stärkste Artikel nicht in die Zeit, lieber den nächst kürzeren nehmen
          const lang = B.reduce((m, p, i) => (werte(p).dauer > werte(B[m]).dauer ? i : m), 0); B.splice(lang, 1);
        } else break;
        plan = bauen(B, f.slice(), a[1].slice(), a[2].slice(), a[3].slice(), a[4].slice());
      }
    }
    return plan;
  }

  const root = typeof window !== "undefined" ? window : globalThis;
  root.ZP = { TYPEN, STILE, WECHSEL, werte, kraft, wucht, vorrat, planTyp, istPool, dauerVon, zeitplan, verplant, vorschlag, neueId, clamp, gliedern, zusammen, finden, umsetzen, ausgleichen, schritt, herausnehmen };
})();
