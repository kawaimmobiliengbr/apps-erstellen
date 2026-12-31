// Der Himmel über dem Plan: als Standbild wie eine Langzeitbelichtung der ganzen Show,
// beim Abspielen als kleine Simulation. Alles wird aus der Zeit berechnet, dadurch kann man beliebig springen.
"use strict";
(() => {
  const FARBE = { r: [255, 82, 72], g: [70, 226, 128], b: [86, 150, 255], o: [255, 196, 74], w: [240, 243, 255], v: [214, 110, 255] };
  const rnd = seed => { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  function farben(p) {
    const f = [...(p.farben || "")].filter(c => FARBE[c]);
    if (f.length) return f;
    const alle = ["ro", "gb", "ov", "rgb", "ow", "bw", "vg", "rb"];
    return [...alle[hash(p.id) % alle.length]];
  }
  // Alle Schüsse eines Planeintrags
  function schuesse(z, max) {
    const p = z.p, w = ZP.werte(p), typ = ZP.planTyp(p), r = rnd(hash(z.e.id)), f = farben(p), aus = [];
    const knister = (p.farben || "").includes("k");
    const mitte = 0.5 + (z.mit ? (r() < 0.5 ? -1 : 1) * (0.16 + r() * 0.14) : (r() - 0.5) * 0.24);
    const dazu = (t, h, groesse, art) => aus.push({ t, x: mitte, zx: mitte + (r() - 0.5) * (art === "boden" ? 0.03 : 0.2), h: h * (0.7 + r() * 0.5), g: groesse, f: FARBE[f[Math.floor(r() * f.length)]], art, k: knister, seed: Math.floor(r() * 1e9) });
    if (typ === "fontaene" || typ === "sonstiges" || (typ === "sortiment")) {
      const n = Math.min(max, Math.round(z.dauer * 1.2)); for (let i = 0; i < n; i++) dazu(z.start + (i / n) * z.dauer, w.hoehe, 5, "fontaene");
    } else if (typ === "boeller") for (let i = 0; i < z.e.anzahl; i++) dazu(z.start + i * z.takt + 1, 2, 8, "boden");
    else if (typ === "rakete") for (let i = 0; i < z.e.anzahl; i++) dazu(z.start + i * z.takt + 1.4, 62, 17, "bukett");
    else if (typ === "singleshot") for (let i = 0; i < z.e.anzahl; i++) dazu(z.start + i * z.takt + 0.8, w.hoehe, 14, "bukett");
    else {
      const n = Math.min(max, w.schuss), fin = Math.max(1, Math.round(n * 0.12));
      for (let i = 0; i < n; i++) {
        const letzte = i >= n - fin, t = letzte ? 0.93 + 0.05 * ((i - n + fin) / fin) : 0.02 + 0.88 * (i / Math.max(1, n - fin));
        dazu(z.start + t * z.dauer, w.hoehe, 5 + w.kaliber * 0.42, "bukett");
      }
    }
    return aus;
  }

  class Himmel {
    constructor(canvas, beiZeit) {
      this.c = canvas; this.g = canvas.getContext("2d"); this.beiZeit = beiZeit || (() => {});
      this.zeilen = []; this.dauer = 0; this.t = 0; this.tempo = 4; this.laeuft = false; this.zeigtFilm = false;
      this.ro = new ResizeObserver(() => { if (this.c.clientWidth !== this.w || this.c.clientHeight !== this.h) this.malen(); });
      this.ro.observe(canvas);
    }
    setzen(zeilen, dauer) {
      this.stop(); this.zeilen = zeilen; this.dauer = dauer; this.t = 0; this.zeigtFilm = false;
      this.film = zeilen.flatMap(z => schuesse(z, 220)).sort((a, b) => a.t - b.t);
      this.bild = zeilen.flatMap(z => schuesse(z, Math.max(5, Math.round(26 - zeilen.length * 0.4))));
      this.malen();
    }
    masse() {
      const d = Math.min(2, devicePixelRatio || 1); this.w = this.c.clientWidth; this.h = this.c.clientHeight;
      if (!this.w || !this.h) return false;
      if (this.c.width !== Math.round(this.w * d) || this.c.height !== Math.round(this.h * d)) { this.c.width = Math.round(this.w * d); this.c.height = Math.round(this.h * d); }
      this.g.setTransform(d, 0, 0, d, 0, 0); return true;
    }
    grund(boden) {
      const g = this.g, { w, h } = this, v = g.createLinearGradient(0, 0, 0, h);
      v.addColorStop(0, "#0b0c20"); v.addColorStop(0.7, "#1a1c44"); v.addColorStop(1, "#342a55");
      g.globalCompositeOperation = "source-over"; g.fillStyle = v; g.fillRect(0, 0, w, h);
      const r = rnd(7); g.fillStyle = "rgba(255,255,255,.35)";
      for (let i = 0; i < w / 14; i++) g.fillRect(r() * w, r() * boden * 0.8, 1, 1);
    }
    dorf(boden) {
      const g = this.g, { w, h } = this, r = rnd(21);
      g.globalCompositeOperation = "source-over"; g.fillStyle = "#080916"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, boden);
      let x = 0;
      while (x < w) {
        const b = 16 + r() * 26, k = r();
        if (k < 0.42) { const hh = 6 + r() * 6; g.lineTo(x, boden - hh); g.lineTo(x + b / 2, boden - hh - 6 - r() * 4); g.lineTo(x + b, boden - hh); g.lineTo(x + b, boden); }
        else if (k < 0.7) { g.lineTo(x, boden); g.quadraticCurveTo(x + b / 2, boden - 16 - r() * 8, x + b, boden); }
        else g.lineTo(x + b, boden - r() * 2);
        x += b;
      }
      g.lineTo(w, h); g.closePath(); g.fill();
    }
    strahlen(x, y, radius, f, alpha, n, seed, knister, fall) {
      const g = this.g, r = rnd(seed), dreh = r() * 6.3;
      g.strokeStyle = `rgba(${f[0]},${f[1]},${f[2]},${alpha})`; g.lineWidth = Math.max(0.6, radius / 26); g.beginPath();
      for (let i = 0; i < n; i++) { const a = dreh + (i / n) * 6.283, l = radius * (0.72 + r() * 0.34); g.moveTo(x + Math.cos(a) * l * 0.25, y + Math.sin(a) * l * 0.25 + fall * 0.2); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l + fall); }
      g.stroke();
      if (knister) { g.fillStyle = `rgba(255,255,255,${alpha})`; for (let i = 0; i < n; i++) { const a = r() * 6.283, l = radius * (0.5 + r() * 0.7); g.fillRect(x + Math.cos(a) * l, y + Math.sin(a) * l + fall, 1.3, 1.3); } }
      g.globalAlpha = alpha * 0.22; const s = g.createRadialGradient(x, y, 0, x, y, radius * 1.25);
      s.addColorStop(0, `rgb(${f[0]},${f[1]},${f[2]})`); s.addColorStop(1, `rgba(${f[0]},${f[1]},${f[2]},0)`); g.fillStyle = s; g.beginPath(); g.arc(x, y, radius * 1.25, 0, 6.3); g.fill(); g.globalAlpha = 1;
    }
    malen() { if (this.masse()) this.zeigtFilm ? this.filmBild() : this.standbild(); }
    standbild() {
      const g = this.g, { w, h } = this, boden = h - 24, rand = 12, breite = w - 2 * rand, X = t => rand + (t / Math.max(1, this.dauer)) * breite, mass = h / 260;
      this.grund(boden); g.globalCompositeOperation = "lighter";
      // je dichter die Schüsse auf der Breite liegen, desto kürzer belichtet, sonst brennt alles weiß aus
      const dichte = ZP.clamp((w / Math.max(1, this.bild.length)) * 0.13, 0.1, 0.5);
      for (const s of this.bild) {
        const x = X(s.t), y = boden - (s.h / 78) * boden * 0.9;
        if (s.art === "boden") { this.strahlen(x, boden - 4, 7 * mass + 3, FARBE.w, 0.55, 8, s.seed, false, 0); continue; }
        const v = g.createLinearGradient(0, boden, 0, y); v.addColorStop(0, "rgba(255,190,110,.05)"); v.addColorStop(1, `rgba(${s.f[0]},${s.f[1]},${s.f[2]},.5)`);
        g.strokeStyle = v; g.lineWidth = s.art === "fontaene" ? 1.6 : 0.8; g.beginPath(); g.moveTo(x, boden); g.quadraticCurveTo(x + 1, (boden + y) / 2, x + (s.zx - s.x) * 14, y); g.stroke();
        if (s.art === "bukett") this.strahlen(x + (s.zx - s.x) * 14, y, s.g * mass * 1.3 + 3, s.f, dichte, 12, s.seed, s.k, 2);
      }
      this.dorf(boden);
      g.fillStyle = "#a9add6"; g.font = "600 11px 'Instrument Sans', system-ui, sans-serif"; g.textBaseline = "middle";
      const min = this.dauer / 60, schritt = min > 24 ? 5 : min > 12 ? 2 : 1;
      if (this.dauer) for (let m = 0; m <= min; m += schritt) { const x = X(m * 60); if (x > w - 34 && m) break; if (m && x < X(0) + 42) continue; g.fillRect(x, boden, 1, 5); g.textAlign = m ? "center" : "left"; g.fillText(m + (m ? "" : " min"), x + (m ? 0 : 3), h - 9); }
    }
    filmBild() {
      const g = this.g, { w, h } = this, boden = h - 24, mass = h / 240, t = this.t, breit = Math.min(w, h * 2.4), links = (w - breit) / 2;
      this.grund(boden); g.globalCompositeOperation = "lighter";
      const pos = x => links + x * breit;
      for (const s of this.film) {
        const steig = s.art === "bukett" ? 1.1 : 0.01, leben = s.art === "boden" ? 0.35 : s.art === "fontaene" ? 1.3 : 1.7;
        if (s.t - steig > t) break;
        const a = t - s.t; if (a > leben) continue;
        const x0 = pos(s.x), x1 = pos(s.zx), y1 = boden - (s.h / 78) * boden * 0.92;
        if (s.art === "fontaene") {
          const r = rnd(s.seed), k = a / leben;
          g.strokeStyle = `rgba(${s.f[0]},${s.f[1]},${s.f[2]},${0.75 * (1 - k)})`; g.lineWidth = 1.4; g.beginPath();
          for (let i = 0; i < 16; i++) { const vx = (r() - 0.5) * 26 * mass, vy = (22 + r() * 34) * mass, q = Math.min(1, k + r() * 0.3), x = x0 + vx * q, y = boden - vy * q * (1.9 - q); g.moveTo(x, y); g.lineTo(x - vx * 0.08, y + vy * 0.1); }
          g.stroke(); continue;
        }
        if (s.art === "boden") { this.strahlen(x0, boden - 5, 26 * mass * (0.4 + a), FARBE.w, 0.9 * (1 - a / leben), 12, s.seed, false, 0); continue; }
        if (a < 0) { const q = 1 + a / steig, e = 1 - (1 - q) * (1 - q), x = x0 + (x1 - x0) * e, y = boden + (y1 - boden) * e; g.strokeStyle = `rgba(255,214,150,${0.8 - q * 0.3})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - (x1 - x0) * 0.07, y + 12 * mass); g.stroke(); continue; }
        const q = a / leben, e = 1 - Math.pow(1 - q, 3); this.strahlen(x1, y1, s.g * 2.5 * mass * (0.15 + 0.85 * e), s.f, 0.95 * (1 - q * q), 22, s.seed, s.k && q > 0.35, 14 * mass * q * q);
      }
      this.dorf(boden);
      g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(12, h - 9, w - 24, 3); g.fillStyle = "#ffc83d"; g.fillRect(12, h - 9, (w - 24) * Math.min(1, t / Math.max(1, this.dauer)), 3);
    }
    start() {
      if (!this.film || !this.film.length) return; if (this.t >= this.dauer) this.t = 0;
      this.laeuft = true; this.zeigtFilm = true; let alt = performance.now();
      const lauf = n => { if (!this.laeuft) return; if (!this.c.isConnected) { this.stop(); return; } this.t += Math.min(0.1, (n - alt) / 1000) * this.tempo; alt = n;
        if (this.t >= this.dauer + 1) { this.t = 0; this.laeuft = false; this.zeigtFilm = false; this.malen(); this.beiZeit(null); return; }
        this.malen(); this.beiZeit(this.t); this.raf = requestAnimationFrame(lauf); };
      this.raf = requestAnimationFrame(lauf);
    }
    stop() { this.laeuft = false; cancelAnimationFrame(this.raf); }
    springen(t) { this.t = ZP.clamp(t, 0, this.dauer); this.zeigtFilm = true; this.malen(); this.beiZeit(this.t); }
    ende() { this.stop(); this.t = 0; this.zeigtFilm = false; this.malen(); this.beiZeit(null); }
    weg() { this.stop(); this.ro.disconnect(); }
  }
  window.Himmel = Himmel;
})();
