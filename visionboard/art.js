// Bereiche und gezeichnete Platzhalter-Bilder (bis eigene Fotos drin sind)
const CATS = [
  { id: "immobilien", name: "Immobilien",           icon: "🏘️", c: ["#1c2a3a", "#6f8fb3", "#d6e2ef"] },
  { id: "gesundheit", name: "Gesundheit & Fitness", icon: "💪", c: ["#1f4d3f", "#67b5a3", "#c8ece3"] },
  { id: "finanzen",   name: "Finanzen",             icon: "💶", c: ["#4a3410", "#e2a73c", "#f6dcaa"] },
  { id: "beruf",      name: "Beruf & KAWA",         icon: "🏢", c: ["#22262c", "#8d7a52", "#e2a73c"] },
  { id: "familie",    name: "Familie & Freunde",    icon: "❤️", c: ["#4a1f2a", "#d9707f", "#f7cdd3"] },
  { id: "reisen",     name: "Reisen & Erlebnisse",  icon: "✈️", c: ["#163a5c", "#5aa7d8", "#cfe8f7"] },
  { id: "hobby",      name: "Hobbys & Angeln",      icon: "🎣", c: ["#0f3a40", "#3f9aa0", "#bfe6e4"] },
  { id: "lifestyle",  name: "Lifestyle & Belohnungen", icon: "✨", c: ["#2b2118", "#b8925a", "#efe0c4"] },
  { id: "zuhause",    name: "Zuhause",              icon: "🏡", c: ["#3d2a1d", "#c08a5b", "#f0d9c2"] },
  { id: "ich",        name: "Persönlich wachsen",   icon: "🌱", c: ["#2d2545", "#9a87d6", "#ddd5f5"] },
];
const catById = id => CATS.find(c => c.id === id) || CATS[CATS.length - 1];

function hash(s) { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; }

// Kleine Landschaft je Bereich: Himmel, Sonne, Hügel/Wellen, großes Symbol
function artFor(catId, seed, emoji) {
  const cat = catById(catId);
  const [d, m, l] = cat.c;
  const r = hash(seed + catId);
  const sx = 60 + (r % 280), sy = 50 + ((r >> 8) % 60), h1 = 170 + ((r >> 4) % 40), h2 = 205 + ((r >> 12) % 30);
  const water = catId === "hobby" || catId === "reisen";
  const ground = water
    ? `<path d="M0 ${h1} q50 -12 100 0 t100 0 t100 0 t100 0 V300 H0z" fill="${m}" opacity=".55"/>
       <path d="M0 ${h2} q50 -10 100 0 t100 0 t100 0 t100 0 V300 H0z" fill="${d}" opacity=".9"/>`
    : `<path d="M0 ${h1} C90 ${h1 - 50} 160 ${h1 + 10} 240 ${h1 - 25} S360 ${h1 - 40} 400 ${h1 - 10} V300 H0z" fill="${m}" opacity=".55"/>
       <path d="M0 ${h2} C110 ${h2 - 35} 220 ${h2 + 15} 400 ${h2 - 30} V300 H0z" fill="${d}" opacity=".9"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${l}"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#g)"/>
    <circle cx="${sx}" cy="${sy}" r="34" fill="#fff3d6" opacity=".85"/>
    <circle cx="${sx}" cy="${sy}" r="58" fill="#fff3d6" opacity=".15"/>
    ${ground}
    <text x="200" y="${water ? 105 : 100}" font-size="80" text-anchor="middle" dominant-baseline="middle">${emoji || cat.icon}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
