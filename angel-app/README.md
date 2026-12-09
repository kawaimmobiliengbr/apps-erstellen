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

## Cloud (eingerichtet)

- Supabase-Projekt **petri-angel-app**, Region Frankfurt (eu-central-1).
- Datenbank: [`supabase/schema.sql`](supabase/schema.sql) (Tabellen, Zugriffsregeln, Fotospeicher)
  und [`supabase/push.sql`](supabase/push.sql) (Push-Schlüssel, Trigger).
- Edge Function `notify-friends` (Code in `supabase/functions/notify-friends/`), JWT-Prüfung aus;
  sie liest jeden Fang selbst aus der Datenbank und benachrichtigt pro Fang nur einmal.
- Die VAPID-Schlüssel für Web-Push erzeugt die Funktion beim ersten Aufruf selbst und legt sie
  im nicht öffentlichen Schema `private` ab.
- Nach jedem neuen Fang ruft ein Datenbank-Trigger (`catches_notify`, über pg_net) die Funktion auf.
- Auth: E-Mail + Passwort, Bestätigungsmail ist an; Site URL = Online-Adresse der App.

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
