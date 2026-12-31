# Zündplan

Web-App (PWA, kein Build) für das Feuerwerk um 0 Uhr: Bestand eintragen, Reihenfolge vorschlagen
lassen, bearbeiten und in der Silvesternacht live abarbeiten. Gemeint ist das Anzünden von Hand,
keine elektrische Zündung.

| Datei | Inhalt |
|-------|--------|
| `katalog.js` | Artikel mit Schusszahl, Brenndauer, Kaliber, Preis und Bildadresse. Quellen stehen im Kopf der Datei. |
| `videos.js` | YouTube-Kennungen zu den Artikeln. |
| `neu.js` | Artikel und ein fertiger Zündplan (`plan`), die die App beim nächsten Öffnen zum Übernehmen anbietet. |
| `plan.js` | Rechnet Dauer, Wucht und Zeiten aus und baut den Vorschlag. Kommt ohne Browser aus. |
| `himmel.js` | Zeichnet das Himmelsbild und die Vorschau. |
| `app.js` | Oberfläche, Speichern, Übertragen. |
| `sw.js` | Hält die App offline bereit. Um Mitternacht ist das Mobilnetz oft überlastet. |

## Gut zu wissen

- Daten liegen nur im Browser (`localStorage`, Schlüssel `zuendplan-v1`). Auf ein anderes Gerät
  kommen sie über den Link (`#d=…`) oder die Datei unter „Daten und Übertragen“.
- Fehlende Angaben schätzt `plan.js`. Die App zeigt solche Werte mit „≈“.
- Produktbilder werden direkt beim Hersteller oder Händler geladen und nicht kopiert. Fehlt ein
  Bild oder das Netz, erscheint ein gezeichnetes Symbol. Eigene Fotos bleiben auf dem Gerät.
- Der Plan ist eine flache Liste. `mit: true` heißt: zündet gleichzeitig mit dem letzten Eintrag davor ohne `mit`.
  Umgestellt wird immer über `ZP.umsetzen` in `plan.js`, damit Gruppen und Abschnitte zusammenpassen.
- Neue Artikel: eine Zeile in `katalog.js` ergänzen, Spalten siehe Kommentar über `ROH`.
- Bei jeder Änderung die Version in `sw.js` und die gleiche Zahl bei `FASSUNG` in `app.js` erhöhen und neue Dateien dort eintragen. Offene Apps laden sich
  dann von selbst neu, aber nie während der Show oder bei offenem Fenster.
