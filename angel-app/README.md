# Petri – Fangbuch MV (Angel-App)

Web-App (PWA) für Angler in Mecklenburg-Vorpommern. Läuft im Browser auf iPhone, Android,
iPad und Mac und lässt sich wie eine App auf den Home-Bildschirm legen.

**Online:** https://kawaimmobiliengbr.github.io/apps-erstellen/angel-app/

## Was die App kann (Version 0.1)

- **Fang eintragen:** Fischart, Länge, Gewicht, Gewässer, Fangtiefe, Datum/Uhrzeit, Köder,
  Methode, Ausrüstung (Rute, Rolle, Schnur), Notiz, zurückgesetzt ja/nein, privat ja/nein.
- **Fotos:** mehrere pro Fang, werden auf dem Gerät auf max. 1600 px verkleinert.
- **Fangort auf der Karte:** per Tippen auf die Karte (Stecknadel, verschiebbar) oder per
  GPS „Mein Standort“. Das nächstgelegene Gewässer wird automatisch vorgeschlagen.
- **Karte:** OpenStreetMap oder Luftbild, dazu einblendbar die **Tiefenkarte der Seen** vom
  Landesamt (LUNG MV) und Seezeichen der Ostsee (OpenSeaMap). Filter nach Fischart und
  meine/Freunde.
- **Gewässer-Seite:** ca. 50 Seen, Flüsse, Bodden und Küstenabschnitte in MV, je Gewässer
  Anzahl Fänge, häufigste Fischarten, beste Köder, mittlere Fangtiefe.
- **Feed:** alle Fänge (eigene und von Freunden) mit Foto, neueste zuerst.
- **Freunde und Mitteilungen** (Cloud-Modus): Freundes-Code tauschen, Fänge der Freunde
  live sehen, Mitteilung, wenn ein Freund etwas fängt.
- **Offline:** App-Oberfläche und schon angesehene Kartenausschnitte funktionieren ohne Netz.

## Zwei Modi

| | Lokal-Modus (Standard) | Cloud-Modus (Supabase) |
|---|---|---|
| Speicherort | nur dieses Gerät | Supabase-Datenbank (EU) |
| Login | nein | E-Mail + Passwort |
| Freunde, gemeinsamer Feed | nein | ja |
| Mitteilungen | – | in der App sofort; bei geschlossener App per Web-Push |

Der Modus ergibt sich aus `config.js`: Sind `SUPABASE_URL` und `SUPABASE_ANON_KEY`
eingetragen, läuft die App im Cloud-Modus.

## Cloud einrichten (einmalig, ca. 15 Minuten)

1. Kostenloses Konto auf https://supabase.com anlegen, neues Projekt erstellen,
   Region **Frankfurt (eu-central-1)**.
2. Im Projekt: **SQL Editor** → Inhalt von [`supabase/schema.sql`](supabase/schema.sql)
   einfügen → *Run*.
3. **Project Settings → API**: `Project URL` und `anon public` Key in `config.js` eintragen.
   (Der anon-Key ist für den Browser gedacht und darf öffentlich sein; geschützt wird über
   die Zugriffsregeln in der Datenbank.)
4. **Authentication → URL Configuration**: Site URL auf die Online-Adresse der App setzen.
   Optional unter *Providers → Email* „Confirm email“ ausschalten, dann entfällt die
   Bestätigungsmail.

### Push-Mitteilungen bei geschlossener App (optional)

1. VAPID-Schlüssel erzeugen: `npx web-push generate-vapid-keys`
2. Öffentlichen Schlüssel in `config.js` als `VAPID_PUBLIC_KEY` eintragen.
3. Edge Function anlegen: `supabase functions deploy notify-friends` (Code in
   `supabase/functions/notify-friends/`), Secrets setzen:
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT=mailto:deine@adresse`.
4. **Database → Webhooks**: neuer Webhook auf Tabelle `catches`, Ereignis *Insert*,
   Ziel: Edge Function `notify-friends`.

Auf **iPhone/iPad** funktionieren Push-Mitteilungen nur, wenn die App über
*Teilen → Zum Home-Bildschirm* installiert und von dort geöffnet wurde (iOS 16.4+).

## Tiefenkarten

Quelle: Landesamt für Umwelt, Naturschutz und Geologie M-V (LUNG), WMS
`https://umweltkarten.lung-mv.de/dienste/wg_gewaesser`, Layer `sg_mv` (Standgewässer mit
Tiefenlinien), Lizenz CC BY-SA 3.0. Laut Land sind rund 900 Seen vermessen (ca. 95 % der
Seefläche). Für die Ostsee/Bodden gibt es dort keine Tiefenlinien; als Ersatz ist
OpenSeaMap eingebunden. Layer-Name und Adresse lassen sich in `config.js` ändern.

## Aufbau

```
angel-app/
  index.html, styles.css   Oberfläche
  app.js                   Karte, Formulare, Feed, Freunde
  store.js                 Datenspeicher: LocalStore (IndexedDB) / SupabaseStore
  data.js                  Fischarten, Köder, Methoden, Gewässer MV
  config.js                Einstellungen (Supabase, Tiefenkarte)
  sw.js, manifest.webmanifest, icons/   PWA (installierbar, offline)
  vendor/                  Leaflet 1.9.4, supabase-js 2
  supabase/                Datenbankschema und Push-Funktion
```

Kein Build-Schritt: Dateien sind direkt lauffähig. Lokal testen z. B. mit
`npx http-server angel-app`.
