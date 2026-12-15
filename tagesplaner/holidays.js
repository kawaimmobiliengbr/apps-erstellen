// Feiertage in Deutschland, berechnet für jedes Jahr.
// mv: true  = gesetzlicher Feiertag in Mecklenburg-Vorpommern (arbeitsfrei)
// kind: "bund" (bundesweit), "mv" (nur Landesrecht, gilt in MV),
//       "land" (nur in anderen Bundesländern, in MV normaler Arbeitstag),
//       "kein" (kein gesetzlicher Feiertag, aber besonderer Tag)
(function () {
  function easter(y) {
    // Gaußsche Osterformel (Meeus/Jones/Butcher)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, month - 1, day);
  }
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  const cache = {};
  function forYear(y) {
    if (cache[y]) return cache[y];
    const E = easter(y);
    const list = [];
    const put = (date, name, kind, where) => list.push({ date: iso(date), name, kind, mv: kind === "bund" || kind === "mv", where });
    put(new Date(y, 0, 1), "Neujahr", "bund", "bundesweit");
    put(new Date(y, 0, 6), "Heilige Drei Könige", "land", "BW, BY, ST");
    if (y >= 2023) put(new Date(y, 2, 8), "Internationaler Frauentag", "mv", "MV und Berlin");
    else if (y >= 2019) put(new Date(y, 2, 8), "Internationaler Frauentag", "land", "Berlin");
    put(add(E, -2), "Karfreitag", "bund", "bundesweit");
    put(E, "Ostersonntag", "land", "nur Brandenburg (Sonntag)");
    put(add(E, 1), "Ostermontag", "bund", "bundesweit");
    put(new Date(y, 4, 1), "Tag der Arbeit", "bund", "bundesweit");
    put(add(E, 39), "Christi Himmelfahrt", "bund", "bundesweit");
    put(add(E, 49), "Pfingstsonntag", "land", "nur Brandenburg (Sonntag)");
    put(add(E, 50), "Pfingstmontag", "bund", "bundesweit");
    put(add(E, 60), "Fronleichnam", "land", "BW, BY, HE, NW, RP, SL, teils SN/TH");
    put(new Date(y, 7, 15), "Mariä Himmelfahrt", "land", "SL, teils BY");
    if (y >= 2019) put(new Date(y, 8, 20), "Weltkindertag", "land", "Thüringen");
    put(new Date(y, 9, 3), "Tag der Deutschen Einheit", "bund", "bundesweit");
    put(new Date(y, 9, 31), "Reformationstag", "mv", "MV, BB, HB, HH, NI, SN, ST, SH, TH");
    put(new Date(y, 10, 1), "Allerheiligen", "land", "BW, BY, NW, RP, SL");
    // Buß- und Bettag: Mittwoch vor dem 23. November
    const n23 = new Date(y, 10, 23);
    const back = ((n23.getDay() - 3 + 7) % 7) || 7;
    put(add(n23, -back), "Buß- und Bettag", "land", "Sachsen");
    put(new Date(y, 11, 24), "Heiligabend", "kein", "kein Feiertag, oft halber Tag");
    put(new Date(y, 11, 25), "1. Weihnachtstag", "bund", "bundesweit");
    put(new Date(y, 11, 26), "2. Weihnachtstag", "bund", "bundesweit");
    put(new Date(y, 11, 31), "Silvester", "kein", "kein Feiertag, oft halber Tag");
    const map = {};
    for (const h of list) (map[h.date] = map[h.date] || []).push(h);
    return (cache[y] = map);
  }
  window.Holidays = {
    on(dateStr) { return forYear(+dateStr.slice(0, 4))[dateStr] || []; },
  };
})();
