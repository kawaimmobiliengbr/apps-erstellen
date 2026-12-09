// Petri – Fangbuch MV. Oberfläche und Karte.
{
  const CFG = window.ANGEL_CONFIG;
  const D = window.ANGEL_DATA;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const num = (v, d = 1) => (v == null || v === "" ? "" : Number(v).toLocaleString("de-DE", { maximumFractionDigits: d }));

  const store = window.createStore(CFG);
  let catches = [];
  let pendingPhotos = [];
  let pickLatLng = null;
  let tempMarker = null;
  let picking = false;
  let lastTab = "feed";
  const markers = L.layerGroup();

  // ---------- Hilfen ----------
  function toast(msg, ms = 4000) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    $("#toasts").appendChild(t);
    setTimeout(() => t.remove(), ms);
  }
  function localInput(d) {
    const z = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`;
  }
  function when(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const diff = (Date.now() - d) / 60000;
    if (diff < 1) return "gerade eben";
    if (diff < 60) return `vor ${Math.round(diff)} Min.`;
    if (diff < 60 * 24) return `vor ${Math.round(diff / 60)} Std.`;
    return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) + ", " + d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  }
  function dist(a, b) {
    const R = 6371, r = x => x * Math.PI / 180;
    const dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function allWaters() {
    const names = new Map(D.gewaesser.map(w => [w.name, w]));
    catches.forEach(c => {
      if (c.water && !names.has(c.water)) names.set(c.water, { name: c.water, typ: "Eigenes", lat: c.lat, lng: c.lng });
    });
    return [...names.values()];
  }
  function nearestWater(ll) {
    let best = null;
    for (const w of allWaters()) {
      if (w.lat == null) continue;
      const d = dist(ll, w);
      if (!best || d < best.d) best = { w, d };
    }
    return best && best.d < 8 ? best.w : null;
  }
  function fillLists() {
    const opt = arr => arr.map(v => `<option value="${esc(v)}">`).join("");
    $("#dlSpecies").innerHTML = opt(D.fischarten);
    $("#dlBait").innerHTML = opt(D.koeder);
    $("#dlMethods").innerHTML = opt(D.methoden);
    $("#dlWaters").innerHTML = opt(allWaters().map(w => w.name));
    const sp = [...new Set([...D.fischarten, ...catches.map(c => c.species)])].sort((a, b) => a.localeCompare(b, "de"));
    const cur = $("#speciesFilter").value;
    $("#speciesFilter").innerHTML = `<option value="">Alle Fischarten</option>` + sp.map(s => `<option>${esc(s)}</option>`).join("");
    $("#speciesFilter").value = cur;
  }

  // ---------- Navigation ----------
  function go(tab, keep) {
    if (tab !== "map" && tab !== "profile") lastTab = tab;
    $("#app").dataset.tab = tab;
    $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.go === tab));
    if (tab === "add" && !keep && !$("#catchForm").id.value && !pickLatLng && !pendingPhotos.length) resetForm();
    if (tab === "waters") renderWaters();
    if (tab === "friends") renderFriends();
    if (tab === "profile") renderProfile();
    if (tab === "feed") renderFeed();
    requestAnimationFrame(() => map.invalidateSize());
    setTimeout(() => map.invalidateSize(), 200);
    $("#panel").scrollTop = 0;
  }
  const isWide = () => window.matchMedia("(min-width:900px)").matches;

  // ---------- Karte ----------
  const map = L.map("map", { zoomControl: false, attributionControl: true }).setView(CFG.START_CENTER, CFG.START_ZOOM);
  L.control.zoom({ position: "topright" }).addTo(map);
  const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap-Mitwirkende",
  }).addTo(map);
  const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19, attribution: "Luftbild © Esri, Maxar, Earthstar Geographics",
  });
  const depth = L.tileLayer.wms(CFG.DEPTH_WMS_URL, {
    layers: CFG.DEPTH_WMS_LAYERS, format: "image/png", transparent: true, version: "1.3.0",
    opacity: 0.85, attribution: "Tiefenkarten © LUNG M-V (CC BY-SA 3.0)",
  });
  const sea = L.tileLayer("https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: "Seezeichen © OpenSeaMap",
  });
  L.control.layers(
    { "Karte": osm, "Luftbild": sat },
    { "Tiefenkarte Seen (LUNG MV)": depth, "Seezeichen Ostsee (OpenSeaMap)": sea, "Fänge": markers },
    { position: "topright", collapsed: true }
  ).addTo(map);
  markers.addTo(map);

  const pinSvg = color => `<svg viewBox="0 0 30 40"><path d="M15 0C6.7 0 0 6.6 0 14.8 0 26 15 40 15 40s15-14 15-25.2C30 6.6 23.3 0 15 0z" fill="${color}"/><circle cx="15" cy="14.5" r="6" fill="#fff"/></svg>`;
  const icon = color => L.divIcon({ className: "pin", html: pinSvg(color), iconSize: [30, 40], iconAnchor: [15, 40], popupAnchor: [0, -36] });
  const ICON_ME = icon("#ff6a2b"), ICON_FRIEND = icon("#1fa3a8"), ICON_NEW = icon("#0b3442");

  function renderMarkers() {
    markers.clearLayers();
    const f = $("#mapFilter").value, sp = $("#speciesFilter").value;
    catches.filter(c => c.lat != null && (f === "all" || (f === "mine") === !!c.mine) && (!sp || c.species === sp)).forEach(c => {
      const m = L.marker([c.lat, c.lng], { icon: c.mine ? ICON_ME : ICON_FRIEND });
      const div = document.createElement("div");
      div.innerHTML = `<b>${esc(c.species)}</b>${c.length_cm ? " · " + num(c.length_cm) + " cm" : ""}<br>${esc(c.water || "")}${c.depth_m != null && c.depth_m !== "" ? " · " + num(c.depth_m) + " m tief" : ""}<br><small>${esc(c.mine ? "Mein Fang" : c.owner_name)} · ${esc(when(c.caught_at))}</small><br>`;
      const b = document.createElement("button");
      b.className = "pop-link"; b.textContent = "Details ansehen";
      b.onclick = () => openDetail(c);
      div.appendChild(b);
      m.bindPopup(div);
      markers.addLayer(m);
    });
  }
  $("#mapFilter").onchange = renderMarkers;
  $("#speciesFilter").onchange = renderMarkers;

  function locate(cb) {
    if (!navigator.geolocation) return toast("Standort wird von diesem Gerät nicht unterstützt.");
    navigator.geolocation.getCurrentPosition(
      p => cb({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }),
      () => toast("Standort nicht verfügbar. Bitte in den Einstellungen erlauben oder auf der Karte tippen."),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }
  $("#btnLocate").onclick = () => locate(ll => map.setView([ll.lat, ll.lng], 14));

  // Fangort setzen
  function setPick(ll) {
    pickLatLng = { lat: +ll.lat.toFixed(6), lng: +ll.lng.toFixed(6) };
    if (tempMarker) tempMarker.setLatLng(ll); else tempMarker = L.marker(ll, { icon: ICON_NEW, draggable: true }).addTo(map).on("dragend", e => setPick(e.target.getLatLng()));
    $("#locText").textContent = `${pickLatLng.lat.toFixed(5)}, ${pickLatLng.lng.toFixed(5)}`;
    const w = nearestWater(pickLatLng);
    const f = $("#catchForm");
    if (w && !f.water.dataset.touched) f.water.value = w.name;
  }
  map.on("click", e => {
    const formOpen = $("#app").dataset.tab === "add";
    if (picking || (isWide() && formOpen)) setPick(e.latlng);
  });
  $("#btnPick").onclick = () => {
    if (isWide()) { toast("Klicke links auf die Karte, um den Fangort zu setzen."); return; }
    picking = true;
    $("#pickBar").hidden = false;
    go("map");
    if (pickLatLng) map.setView([pickLatLng.lat, pickLatLng.lng], 14);
  };
  const endPick = () => { picking = false; $("#pickBar").hidden = true; go("add", true); };
  $("#pickDone").onclick = () => { if (!pickLatLng) return toast("Erst auf die Karte tippen."); endPick(); };
  $("#pickCancel").onclick = endPick;
  $("#btnHere").onclick = () => locate(ll => { setPick(ll); map.setView([ll.lat, ll.lng], 14); toast(`Standort übernommen (± ${Math.round(ll.acc)} m)`); });

  // ---------- Formular ----------
  const form = $("#catchForm");
  form.querySelector("[data-go=feed]").addEventListener("click", () => resetForm());
  form.water.addEventListener("input", () => { form.water.dataset.touched = "1"; });
  function resetForm() {
    form.reset();
    form.id.value = "";
    delete form.water.dataset.touched;
    form.caught_at.value = localInput(new Date());
    pendingPhotos = [];
    $("#photoPreview").innerHTML = "";
    $("#locText").textContent = "Noch kein Ort gesetzt";
    $("#addTitle").textContent = "Neuer Fang";
    pickLatLng = null;
    if (tempMarker) { map.removeLayer(tempMarker); tempMarker = null; }
  }
  async function shrink(file) {
    const max = 1600;
    let bmp;
    try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); }
    catch (e) { bmp = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); }
    const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(res, "image/jpeg", 0.82));
  }
  form.photos.onchange = async () => {
    for (const f of form.photos.files) {
      try {
        const b = await shrink(f);
        pendingPhotos.push(b);
        const img = document.createElement("img");
        img.src = URL.createObjectURL(b);
        img.alt = "Fotovorschau";
        $("#photoPreview").appendChild(img);
      } catch (e) { toast("Ein Foto konnte nicht gelesen werden."); }
    }
    form.photos.value = "";
  };
  form.onsubmit = async e => {
    e.preventDefault();
    if (!pickLatLng) return toast("Bitte den Fangort auf der Karte setzen oder „Mein Standort“ tippen.");
    const v = n => form[n].value.trim();
    const n = x => (x === "" ? null : Number(String(x).replace(",", ".")));
    const old = form.id.value ? catches.find(c => c.id === form.id.value) : null;
    const c = {
      id: form.id.value || undefined,
      species: v("species"), length_cm: n(v("length_cm")),
      weight_g: v("weight_kg") === "" ? null : Math.round(n(v("weight_kg")) * 1000),
      water: v("water"), lat: pickLatLng.lat, lng: pickLatLng.lng,
      depth_m: n(v("depth_m")), caught_at: new Date(form.caught_at.value).toISOString(),
      bait: v("bait"), method: v("method"), rod: v("rod"), reel: v("reel"), line: v("line"),
      notes: v("notes"), released: form.released.checked,
      visibility: form.private.checked ? "private" : "friends",
      photos: old ? old.photos : [],
    };
    $("#btnSave").disabled = true;
    $("#btnSave").textContent = "Speichere …";
    try {
      await store.saveCatch(c, pendingPhotos);
      toast(old ? "Fang aktualisiert." : "Petri Heil! Fang gespeichert.");
      resetForm();
      await reload();
      go("feed");
    } catch (err) {
      console.error(err);
      toast("Speichern fehlgeschlagen: " + (err.message || err));
    } finally {
      $("#btnSave").disabled = false;
      $("#btnSave").textContent = "Fang speichern";
    }
  };
  function editCatch(c) {
    resetForm();
    form.id.value = c.id;
    form.species.value = c.species || "";
    form.length_cm.value = c.length_cm ?? "";
    form.weight_kg.value = c.weight_g != null ? c.weight_g / 1000 : "";
    form.water.value = c.water || ""; form.water.dataset.touched = "1";
    form.depth_m.value = c.depth_m ?? "";
    form.caught_at.value = localInput(new Date(c.caught_at));
    ["bait", "method", "rod", "reel", "line", "notes"].forEach(k => (form[k].value = c[k] || ""));
    form.released.checked = !!c.released;
    form.private.checked = c.visibility === "private";
    if (c.lat != null) setPick({ lat: c.lat, lng: c.lng });
    $("#addTitle").textContent = "Fang bearbeiten";
    $("#detail").close();
    go("add", true);
  }

  // ---------- Feed ----------
  const fishSvg = `<svg viewBox="0 0 48 48"><path d="M6 24c7-10 20-13 30-3l6-6v18l-6-6C26 37 13 34 6 24z"/><circle cx="33" cy="22" r="1.5"/></svg>`;
  async function cardHtml(c) {
    const urls = await store.photoUrls(c);
    const size = [c.length_cm ? num(c.length_cm) + " cm" : "", c.weight_g ? num(c.weight_g / 1000, 2) + " kg" : ""].filter(Boolean).join(" · ");
    return `<article class="card" data-id="${esc(c.id)}">
      <div class="ph">${urls[0] ? `<img src="${esc(urls[0])}" alt="Foto ${esc(c.species)}" loading="lazy">` : fishSvg}</div>
      <div class="bd">
        <div class="t">${esc(c.species)}${size ? ` <span style="font-weight:500">${esc(size)}</span>` : ""}</div>
        <div class="who"><span class="chip ${c.mine ? "me" : ""}">${esc(c.mine ? "Ich" : c.owner_name)}</span>${esc(when(c.caught_at))}</div>
        <div class="meta">${esc(c.water || "")}${c.depth_m != null ? ` · ${num(c.depth_m)} m Tiefe` : ""}</div>
        <div class="meta" style="color:var(--muted)">${esc([c.bait, c.method].filter(Boolean).join(" · "))}</div>
      </div></article>`;
  }
  async function renderFeed() {
    const mine = catches.filter(c => c.mine);
    const big = mine.reduce((a, c) => (c.length_cm > (a ? a.length_cm : 0) ? c : a), null);
    $("#feedStats").innerHTML = `
      <div class="stat"><b>${mine.length}</b><span>meine Fänge</span></div>
      <div class="stat"><b>${catches.length - mine.length}</b><span>von Freunden</span></div>
      <div class="stat"><b>${big ? num(big.length_cm) + " cm" : "–"}</b><span>${big ? esc(big.species) + " (Rekord)" : "Rekord"}</span></div>`;
    if (!catches.length) {
      $("#feedList").innerHTML = `<div class="empty"><b>Noch keine Fänge</b>Trag deinen ersten Fisch ein: Art, Ort auf der Karte, Köder, Tiefe und ein Foto.</div>`;
      return;
    }
    const html = await Promise.all(catches.map(cardHtml));
    $("#feedList").innerHTML = html.join("");
  }
  $("#feedList").addEventListener("click", e => {
    const a = e.target.closest(".card");
    if (a) openDetail(catches.find(c => c.id === a.dataset.id));
  });

  async function openDetail(c) {
    if (!c) return;
    const urls = await store.photoUrls(c);
    const row = (k, v) => (v == null || v === "" ? "" : `<dt>${k}</dt><dd>${esc(v)}</dd>`);
    $("#detailBody").innerHTML = `
      ${urls.length ? `<div class="gallery">${urls.map(u => `<img src="${esc(u)}" alt="Foto">`).join("")}</div>` : ""}
      <div class="detail-in">
        <h2>${esc(c.species)}</h2>
        <div class="who"><span class="chip ${c.mine ? "me" : ""}">${esc(c.mine ? "Mein Fang" : c.owner_name)}</span>${esc(when(c.caught_at))}${c.released ? " · zurückgesetzt" : ""}${c.visibility === "private" ? " · privat" : ""}</div>
        <dl class="kv">
          ${row("Länge", c.length_cm ? num(c.length_cm) + " cm" : "")}
          ${row("Gewicht", c.weight_g ? num(c.weight_g / 1000, 2) + " kg" : "")}
          ${row("Gewässer", c.water)}
          ${row("Tiefe", c.depth_m != null ? num(c.depth_m) + " m" : "")}
          ${row("Köder", c.bait)}
          ${row("Methode", c.method)}
          ${row("Rute", c.rod)}
          ${row("Rolle", c.reel)}
          ${row("Schnur", c.line)}
          ${row("Position", c.lat != null ? `${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}` : "")}
          ${row("Notiz", c.notes)}
        </dl>
      </div>
      <div class="detail-actions">
        <button class="btn primary" id="dMap">Auf Karte zeigen</button>
        ${c.mine ? `<button class="btn" id="dEdit">Bearbeiten</button><button class="btn danger" id="dDel">Löschen</button>` : ""}
        <button class="btn" id="dClose">Schließen</button>
      </div>`;
    const dlg = $("#detail");
    $("#dClose").onclick = () => dlg.close();
    $("#dMap").onclick = () => { dlg.close(); if (!isWide()) go("map"); map.setView([c.lat, c.lng], 15); };
    if (c.mine) {
      $("#dEdit").onclick = () => editCatch(c);
      $("#dDel").onclick = async () => {
        const b = $("#dDel");
        if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Wirklich löschen?"; return; }
        try { await store.deleteCatch(c); dlg.close(); toast("Fang gelöscht."); await reload(); }
        catch (err) { toast("Löschen fehlgeschlagen: " + (err.message || err)); }
      };
    }
    dlg.showModal();
  }
  $("#detail").addEventListener("click", e => { if (e.target.id === "detail") $("#detail").close(); });

  // ---------- Gewässer ----------
  function renderWaters() {
    const q = $("#waterSearch").value.trim().toLowerCase();
    const counts = {};
    catches.forEach(c => { counts[c.water] = (counts[c.water] || 0) + 1; });
    const ws = allWaters().filter(w => !q || w.name.toLowerCase().includes(q))
      .sort((a, b) => (counts[b.name] || 0) - (counts[a.name] || 0) || a.name.localeCompare(b.name, "de"));
    $("#waterList").innerHTML = ws.map(w => `<button class="li" data-w="${esc(w.name)}"><span>${esc(w.name)}<small>${esc(w.typ)}</small></span><span class="n">${counts[w.name] || 0} Fänge</span></button>`).join("");
  }
  $("#waterSearch").oninput = renderWaters;
  $("#waterList").addEventListener("click", e => {
    const b = e.target.closest(".li");
    if (b) showWater(b.dataset.w);
  });
  function top(arr) {
    const m = {};
    arr.filter(Boolean).forEach(x => (m[x] = (m[x] || 0) + 1));
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${k} (${n})`).join(", ");
  }
  function showWater(name) {
    const w = allWaters().find(x => x.name === name);
    const cs = catches.filter(c => c.water === name);
    const depths = cs.map(c => c.depth_m).filter(d => d != null);
    const avg = depths.length ? depths.reduce((a, b) => a + b, 0) / depths.length : null;
    $("#waterDetail").innerHTML = `<div class="box">
      <h2 style="margin-top:0">${esc(name)}</h2>
      <dl class="kv">
        <dt>Fänge</dt><dd>${cs.length}</dd>
        ${cs.length ? `<dt>Fischarten</dt><dd>${esc(top(cs.map(c => c.species)))}</dd>
        <dt>Beste Köder</dt><dd>${esc(top(cs.map(c => c.bait)) || "–")}</dd>
        <dt>Mittlere Tiefe</dt><dd>${avg != null ? num(avg) + " m" : "–"}</dd>` : ""}
      </dl>
      <p class="hint" style="margin-top:10px">Tiefenlinien kommen vom Landesamt (LUNG MV) und werden erst beim Hineinzoomen sichtbar.</p>
      <button class="btn primary" id="wGo">Mit Tiefenkarte zeigen</button>
    </div>`;
    $("#wGo").onclick = () => {
      if (!map.hasLayer(depth)) depth.addTo(map);
      if (!isWide()) go("map");
      const pts = cs.filter(c => c.lat != null).map(c => [c.lat, c.lng]);
      if (pts.length > 1) map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
      else if (w && w.lat != null) map.setView([w.lat, w.lng], 13);
    };
    $("#waterDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- Freunde ----------
  async function renderFriends() {
    const el = $("#friendsBody");
    if (store.mode === "local") {
      el.innerHTML = `<div class="box"><p><b>Freunde brauchen die Cloud.</b></p>
        <p>Im Moment speichert die App alles nur auf diesem Gerät. Sobald die Cloud-Datenbank eingerichtet ist (siehe README), meldest du dich an, bekommst einen Freundes-Code und siehst die Fänge deiner Kumpels live auf Karte und im Feed, inklusive Mitteilung, wenn jemand etwas fängt.</p></div>`;
      return;
    }
    const me = store.me();
    el.innerHTML = `<div class="box"><p>Dein Freundes-Code. Gib ihn deinen Kumpels:</p><span class="code">${esc(me.code)}</span>
        <div class="row" style="margin-top:10px"><button class="btn" id="fCopy">Code kopieren</button></div></div>
      <form class="box form" id="fAdd"><label>Code eines Freundes<input name="code" required maxlength="8" placeholder="z. B. K7Q2MX" autocapitalize="characters"></label><button class="btn primary">Anfrage senden</button></form>
      <div id="fList" class="list"><div class="hint">Lade …</div></div>`;
    $("#fCopy").onclick = async () => { try { await navigator.clipboard.writeText(me.code); toast("Code kopiert."); } catch (e) { toast("Kopieren nicht möglich. Code: " + me.code); } };
    $("#fAdd").onsubmit = async e => {
      e.preventDefault();
      try { await store.addFriend(e.target.code.value); toast("Anfrage gesendet."); renderFriends(); }
      catch (err) { toast(err.message || "Code nicht gefunden."); }
    };
    try {
      const fs = await store.friends();
      $("#fList").innerHTML = fs.length ? "" : `<div class="empty"><b>Noch keine Freunde</b>Tausche Codes mit deinen Angelkumpels.</div>`;
      fs.forEach(f => {
        const d = document.createElement("div");
        d.className = "li";
        const s = document.createElement("span");
        s.innerHTML = `${esc(f.name)}<small>${f.status === "accepted" ? "Freund" : f.incoming ? "möchte dein Freund sein" : "Anfrage gesendet"}</small>`;
        d.appendChild(s);
        const box = document.createElement("span");
        if (f.status === "pending" && f.incoming) {
          const ok = document.createElement("button"); ok.className = "btn primary"; ok.textContent = "Annehmen";
          ok.onclick = async () => { await store.acceptFriend(f.id); await reload(); renderFriends(); };
          box.appendChild(ok);
        }
        const rm = document.createElement("button"); rm.className = "btn"; rm.textContent = f.status === "accepted" ? "Entfernen" : "Ablehnen";
        rm.onclick = async () => { await store.removeFriend(f.id); await reload(); renderFriends(); };
        box.appendChild(rm);
        d.appendChild(box);
        $("#fList").appendChild(d);
      });
    } catch (err) { $("#fList").innerHTML = `<div class="hint">Freunde konnten nicht geladen werden.</div>`; }
  }

  // ---------- Profil / Login ----------
  async function renderProfile() {
    const el = $("#profileBody");
    if (store.mode === "cloud" && !store.me()) {
      el.innerHTML = loginHtml();
      bindLogin();
      return;
    }
    const me = store.me();
    el.innerHTML = `<form class="box form" id="pName"><label>Dein Name (sehen deine Freunde)<input name="n" value="${esc(me.name)}" required></label><button class="btn primary">Speichern</button></form>
      <div class="box"><p><b>Mitteilungen</b></p><p class="hint">Bekomme Bescheid, wenn ein Freund etwas fängt. Auf iPhone und iPad zuerst „Zum Home-Bildschirm“ hinzufügen.</p><button class="btn" id="pNotify">Mitteilungen erlauben</button></div>
      ${store.mode === "local" ? `<div class="box"><p><b>Daten sichern</b></p><p class="hint">Alles liegt nur auf diesem Gerät. Sichere deine Fänge als Datei (ohne Fotos).</p>
        <div class="row"><button class="btn" id="pExport">Als Text kopieren</button><button class="btn" id="pImport">Aus Text einfügen</button></div>
        <textarea id="pIO" rows="4" class="search" style="margin-top:10px" placeholder="Hier erscheint bzw. hierhin kommt der Sicherungstext"></textarea></div>`
      : `<div class="box"><button class="btn" id="pOut">Abmelden</button></div>`}
      <p class="hint">Petri, Version 0.1. Tiefenkarten © LUNG M-V (CC BY-SA 3.0), Karte © OpenStreetMap.</p>`;
    $("#pName").onsubmit = async e => { e.preventDefault(); await store.setName(e.target.n.value.trim()); toast("Name gespeichert."); await reload(); };
    $("#pNotify").onclick = enableNotifications;
    if (store.mode === "local") {
      $("#pExport").onclick = async () => {
        const t = JSON.stringify(await store.exportAll());
        $("#pIO").value = t;
        try { await navigator.clipboard.writeText(t); toast("Sicherung in die Zwischenablage kopiert."); } catch (e) { toast("Text markieren und kopieren."); }
      };
      $("#pImport").onclick = async () => {
        try { const n = await store.importAll(JSON.parse($("#pIO").value)); toast(`${n} Fänge eingelesen.`); await reload(); }
        catch (e) { toast("Text ist keine gültige Sicherung."); }
      };
    } else {
      $("#pOut").onclick = async () => { await store.signOut(); location.reload(); };
    }
  }
  function loginHtml() {
    return `<div class="box"><p><b>Anmelden</b></p><p class="hint">Damit deine Fänge in der Cloud liegen und Freunde sie sehen.</p>
      <form class="form" id="lForm">
        <label>E-Mail<input name="email" type="email" required autocomplete="email"></label>
        <label>Passwort<input name="pw" type="password" required minlength="6" autocomplete="current-password"></label>
        <label>Name (nur bei Registrierung)<input name="name" autocomplete="nickname"></label>
        <div class="row"><button class="btn primary" name="act" value="in">Anmelden</button><button class="btn" name="act" value="up">Registrieren</button></div>
      </form></div>`;
  }
  function bindLogin() {
    const f = $("#lForm");
    let act = "in";
    f.querySelectorAll("button").forEach(b => (b.onclick = () => (act = b.value)));
    f.onsubmit = async e => {
      e.preventDefault();
      try {
        if (act === "up") {
          const ok = await store.signUp(f.email.value, f.pw.value, f.name.value || f.email.value.split("@")[0]);
          if (!ok) return toast("Bitte bestätige deine E-Mail und melde dich dann an.", 7000);
        } else await store.signIn(f.email.value, f.pw.value);
        await afterLogin();
        go("feed");
      } catch (err) { toast(err.message || "Anmeldung fehlgeschlagen."); }
    };
  }

  // ---------- Mitteilungen ----------
  async function enableNotifications(silent) {
    if (!("Notification" in window)) return toast("Dieses Gerät unterstützt hier keine Mitteilungen. Auf iPhone/iPad: App zum Home-Bildschirm hinzufügen und von dort öffnen.", 8000);
    const p = silent === true ? Notification.permission : await Notification.requestPermission();
    if (p !== "granted") return toast("Mitteilungen wurden nicht erlaubt.");
    if (silent !== true) toast("Mitteilungen sind an.");
    if (store.mode === "cloud" && "serviceWorker" in navigator && "PushManager" in window) {
      try {
        const reg = await navigator.serviceWorker.ready;
        const pub = await store.vapidKey();
        const key = Uint8Array.from(atob(pub.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((pub.length + 3) % 4)), ch => ch.charCodeAt(0));
        const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }));
        await store.savePushSubscription(sub);
      } catch (e) { console.warn(e); toast("Push bei geschlossener App konnte nicht eingerichtet werden."); }
    }
  }
  async function notifyFriendCatch(c) {
    const text = `${c.owner_name} hat einen ${c.species}${c.length_cm ? " (" + num(c.length_cm) + " cm)" : ""} gefangen${c.water ? " am " + c.water : ""}!`;
    toast(text, 7000);
    try {
      if ("Notification" in window && Notification.permission === "granted" && document.hidden) {
        const reg = await navigator.serviceWorker?.ready;
        if (reg) reg.showNotification("Petri Heil!", { body: text, icon: "icons/icon-192.png", tag: c.id });
      }
    } catch (e) {}
    await reload();
  }

  // ---------- Laden ----------
  async function reload() {
    try { catches = await store.listCatches(); }
    catch (e) { console.error(e); toast("Fänge konnten nicht geladen werden."); catches = []; }
    catches.sort((a, b) => new Date(b.caught_at) - new Date(a.caught_at));
    fillLists();
    renderMarkers();
    const t = $("#app").dataset.tab;
    if (t === "feed" || t === "map") renderFeed();
    if (t === "waters") renderWaters();
  }
  async function afterLogin() {
    $("#modeBadge").textContent = "Cloud";
    $("#modeBadge").classList.add("online");
    store.onNewCatch(notifyFriendCatch);
    await reload();
    // Push-Abo still erneuern, wenn Mitteilungen schon erlaubt sind
    try { if ("Notification" in window && Notification.permission === "granted") enableNotifications(true); } catch (e) {}
  }

  $$("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
  $("#btnProfile").onclick = () => go("profile");

  (async () => {
    resetForm();
    fillLists();
    let ok = false;
    try { ok = await store.init(); } catch (e) { console.error(e); toast("Speicher konnte nicht geöffnet werden."); }
    if (store.mode === "cloud") {
      $("#modeBadge").textContent = ok ? "Cloud" : "Abgemeldet";
      if (ok) await afterLogin(); else { go("profile"); return; }
    } else {
      await reload();
    }
    go(isWide() ? "feed" : "feed");
  })();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
}
