# Zeitspur

Musik-Brettspiel für zwei Seiten an einem Tablet. Das Original stammt von [ItzIven](https://github.com/ItzIven/zeitspur)
(Stand 23.12.2026). Diese Fassung ergänzt das Handy als verdeckten Player.

## So läuft es

1. `index.html` läuft auf dem iPad, das flach zwischen beiden Seiten liegt.
2. Der QR-Code öffnet auf dem Handy `handy.html`. Dort spielt der Song, Titel und Interpret bleiben verdeckt: mit Spotify Premium in voller Länge, sonst als Hörprobe von 30 Sekunden.
3. Nach dem ersten Scan bleibt das Handy verbunden. Neue Songs kommen von selbst, nach dem Aufdecken zeigt es Jahr, Titel, Interpret und den Link zum ganzen Song in Spotify.
4. Ohne Verbindung geht es auch: Dann wird jeder Song einzeln gescannt.

In den Einstellungen lässt sich auf „In Spotify, Titel sichtbar“ umstellen, das ist das Verhalten des Originals.

## Dateien

- `songs.js`: Songliste aus dem Original, unverändert
- `hoerproben.js`: Deezer-Nummern zu den Songs, erzeugt mit `node werkzeug/hoerproben.mjs`
- `hoerprobe.js`: findet die Hörprobe (feste Nummer, sonst Suche bei Deezer, dann iTunes)
- `spotify.js`: Anmeldung (PKCE) und Player für ganze Songs. Braucht `SPOTIFY_CLIENT_ID` in `config.js`; ist sie leer, gibt es nur Hörproben.
- `verbindung.js`, `config.js`: Verbindung zwischen Tablet und Handy über Supabase Realtime. Es wird nichts gespeichert.
- `vendor/`: qrcode-generator (MIT), supabase-js (MIT)

## Spotify einrichten

Im [Dashboard](https://developer.spotify.com/dashboard) eine App anlegen (Web API und Web Playback SDK), Redirect URI
`https://kawaimmobiliengbr.github.io/apps-erstellen/zeitspur/handy.html`. Höchstens fünf Konten, alle mit Premium, einzutragen unter User Management.
Spotifys Entwicklerregeln schließen Spiele aus, der Zugang kann also gesperrt werden. Dann bleiben die Hörproben.

Schriften Bowlby One und Figtree: SIL Open Font License 1.1. Kein Bezug zu Spotify, Deezer oder Apple.
