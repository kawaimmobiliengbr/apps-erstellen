// Konfiguration der Angel-App.
// Solange SUPABASE_URL leer ist, läuft die App im LOKAL-MODUS:
// Alle Fänge und Fotos werden nur auf diesem Gerät gespeichert (IndexedDB).
// Sobald hier ein Supabase-Projekt eingetragen ist, gibt es Login, Freunde,
// gemeinsamen Feed und Benachrichtigungen. Anleitung: README.md
window.ANGEL_CONFIG = {
  SUPABASE_URL: "https://uwzlmdkgjptfvbkneftj.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_oaiPxrE00BIGwiaVJJw7Sg_PejL-dKH", // Publishable Key (öffentlich, geschützt durch RLS)
  VAPID_PUBLIC_KEY: "",      // für Push-Mitteilungen bei geschlossener App (siehe README)

  // Tiefenkarten: WMS des Landesamts für Umwelt, Naturschutz und Geologie MV (LUNG),
  // Lizenz CC BY-SA 3.0. Layer-Namen bei Bedarf hier anpassen.
  DEPTH_WMS_URL: "https://umweltkarten.lung-mv.de/dienste/wg_gewaesser",
  DEPTH_WMS_LAYERS: "sg_mv",

  // Startansicht: Mecklenburg-Vorpommern
  START_CENTER: [53.75, 12.6],
  START_ZOOM: 8,
};
