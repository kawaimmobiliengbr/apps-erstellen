# Tagesplan

Tagesstruktur statt Terminkalender: Zeitblöcke (Arbeit, Gym, Termine, Freizeit) und Aufgaben, mit Tag-, Wochen-, Monats- und Jahresansicht.

- **Privat / Arbeit** umschalten (oder Alle). Überschneidungen werden immer geprüft und orange markiert.
- **Feiertage**: bundesweite und MV-Feiertage (Frauentag 8.3., Reformationstag 31.10.) rot = frei in MV. Feiertage anderer Bundesländer gelb = in MV normaler Arbeitstag. Heiligabend/Silvester grau (kein Feiertag). Wird für jedes Jahr berechnet (Osterformel).
- **Wiederholungen**: täglich, bestimmte Wochentage (z. B. Mo–Fr, alle 2 Wochen), monatlich, jährlich; optional „nicht an Feiertagen in MV“. Einzelne Tage lassen sich ändern oder löschen.
- **Handy**: Tagesraster, Woche als Liste untereinander, Wischen zum Blättern, + unten rechts. Als App auf den Home-Bildschirm legbar.
- **Mac**: Seitenleiste mit Mini-Kalender und Aufgaben, Woche als Raster. Tasten: ←/→ blättern, T heute, D/W/M/J Ansicht, N neu.
- **Daten** liegen im Browser und werden über Supabase zwischen Geräten abgeglichen (Anmeldung in den Einstellungen). Export/Import als Sicherung.
- **Erinnerungen**: Push-Mitteilung standardmäßig 15 Minuten vor jedem Eintrag mit Uhrzeit, pro Eintrag änderbar oder aus. Einschalten in den Einstellungen (iPhone: App vom Home-Bildschirm öffnen). Server: Edge Function `tp-remind` + `supabase/reminders.sql` (pg_cron jede Minute).
- **Google Kalender**: täglicher Abgleich über Edge Function `gcal-sync` + `supabase/gcal-sync.sql`.

Reines HTML/CSS/JS ohne Build. Läuft über GitHub Pages unter `/apps-erstellen/tagesplaner/`.
