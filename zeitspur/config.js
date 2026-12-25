// Verbindung zwischen Tablet und Handy: Supabase Realtime (nur kurzlebige Nachrichten, es wird nichts gespeichert).
// Der Publishable Key ist öffentlich. Ist die Adresse leer, läuft das Spiel ohne Verbindung:
// Dann wird jeder Song einzeln gescannt.
window.ZEITSPUR_CONFIG = {
  SUPABASE_URL: 'https://uwzlmdkgjptfvbkneftj.supabase.co',
  SUPABASE_KEY: 'sb_publishable_oaiPxrE00BIGwiaVJJw7Sg_PejL-dKH',
  // Client ID der Spotify-App "Zeitspur" (öffentlich, kein Geheimnis). Leer = nur Hörproben.
  SPOTIFY_CLIENT_ID: '159e319224664a2f8f6fb88c20ae4c67',
};
