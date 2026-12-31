// Produktliste. Quellen (abgerufen am 23.12.2026): Herstellerseiten weco.de, comet-feuerwerk.de, nico-europe.com,
// Produktseiten von aldi-sued.de und lidl.de, Angebotsseite kaufland.de, Prospekt-Übersichten auf drohnen.de,
// thomas-philipps.de, kaufda.de, talfeuerwerk.de, nord-feuerwerk.de, neumann-feuerwerk-mv.de, feuerwerksvitrine.de,
// pyro-depot.de und feuerwerk-outlet.de, seit 26.12. auch jorge.pl, shop.ahlers-pyrotechnik.de und pyrotechnik-brunner.de, seit 29.12. funke-store.com, tmccraft.com discounterfeuerwerk.de, neumann-feuerwerk.de, shop.roeder-feuerwerk.de, modernart-fireworks.at, pyrodealer.de, startrade-pyro.de, pyrondo.de und srpyro.de. Leere Felder waren dort nicht angegeben; die App schätzt sie und kennzeichnet das mit „≈“.
// Bilder werden nicht kopiert, sondern direkt beim Hersteller oder Händler geladen.
"use strict";
(() => {
  const BILD = {
    W: "https://weco.de/wp-content/uploads/", C: "https://www.comet-feuerwerk.de/wp-content/uploads/",
    T: "https://talfeuerwerk.de/wp-content/uploads/", D: "https://www.nord-feuerwerk.de/media/",
    V: "https://www.feuerwerksvitrine.de/imagetypes/shop-sm-xp/", N: "https://enno.nico-europe.com/media/", L: "https://www.lidl.de/assets/",
    A: "https://dm.emea.cms.aldi.cx/is/image/aldiprodeu/product/jpg/scaleWidth/500/",
    J: "https://jorge.pl/content/product/", P: "https://pyrotechnik-brunner.de/files/merconisfiles/themes/theme10/productImages/",
    F: "https://funke-store.com/wp-content/uploads/", B: "https://discounterfeuerwerk.de/api/products/",
    O: "https://modernart-fireworks.at/wp-content/uploads/", Y: "https://pyrodealer.de/media/", R: "https://shop.roeder-feuerwerk.de/media/", S: "https://www.startrade-pyro.de/cdn/shop/files/", M: "https://neumann-feuerwerk.de/images/product_images/info_images/", Q: "https://www.srpyro.de/obchod_homedir/data/",
  };
  const TYP = { ba: "batterie", ve: "verbund", ra: "rakete", si: "singleshot", bo: "boeller", fo: "fontaene", ro: "roemisch", so: "sortiment", sn: "sonstiges" };
  // Name | Marke | Typ | Stück je Packung | Schuss je Stück | Brenndauer s je Stück | Kaliber mm | Höhe m | NEM g je Packung | Preis € | Händler | Farben | Bild | Zusatz (rN = N Raketen enthalten)
  // Farben: r rot, g grün, b blau, o gold, w weiß/silber, v violett, k = Knistern
  const ROH = `
Hot Rock|WECO|ba|1|16|20|14|25|200|1.99|Aldi Süd, Aldi Nord|rgk|A0e928d8f-8c45-4174-b045-fc349aa1b97f/Batterie%20Hot%20Rock
Beast|WECO|ba|1|16|20|14|35|200|2.99|Aldi Süd|rgok|Afb164f3f-dd32-4cab-a049-f5ecccb03bc9/Batterie%20Beast
Poison|WECO|ba|1|16|35|19|30|200|3.99|Aldi Süd, Aldi Nord|rg|A707c5f79-fd8e-44a8-ae73-ef6c0b9cd2c2/Batterie%20Poison
Double Power|WECO|si|10|1|||||3.99|Aldi Süd, Aldi Nord|rgwok|A85aa1de5-3f64-4c00-920d-ec20ceb78e13/SingleShots%20Double%20Power
Hornito|WECO|fo|1||50||5||3.99|Aldi Süd, Aldi Nord|rgk|Ae35f46bf-1ab2-4138-b3c4-cbe847f63231/FontnenBatterie%20Hornito
Colour Beast|WECO|fo|1||80||||3.99|Aldi Süd||
Maxi Star Riesen-Wunderkerzen|WECO|sn|5||||||2.99|Aldi Süd|o|
Magma Monster / Spucki (Vulkan)|WECO|fo|1||||||6.99|Aldi Süd||
Tristan|WECO|ba|1|19|||||7.99|Aldi Süd, Aldi Nord||
Cyborg|WECO|ba|1|46|30|14|30|200|8.99|Aldi Süd|rbgk|A873c38a7-ea5b-4c28-9fa7-9260b2d7d554/Batterie%20Cyborg
Parzival|WECO|ba|1|72|60|13|30|200|9.99|Aldi Süd|rgwk|Aed8b3cf9-4e77-4ed3-add8-4954ed800d11/Batterie%20Parzival
Skyblaze|WECO|ba|1|85|35|15|30|250|12.99|Aldi Süd|obrgk|A055806b7-8147-4865-861d-8f752a41b524/Batterie%20Skyblaze
Plasma Pulse|WECO|ba|1|100|||||12.99|Aldi Süd, Aldi Nord||
Rainbow Fantasy|WECO|so|160||||||12.99|Aldi Süd, Aldi Nord||Aa0d898f1-919b-4ec7-b5fb-fb11e5b3e2c9/FamilienSortiment%20Rainbow%20Fantasy|r6
Ivanhoe / Viel Glück|WECO|ra|8||||||12.99|Aldi Süd||A031b7319-823b-43ce-b96b-cadba50ad935/Raketensortiment%20Ivanhoe%20und%20Viel%20Gluck
Wonderland (89 Schuss)|WECO|ba|1|89|||||16.99|Aldi Süd||
Heavy Metal Reloaded|WECO|ba|1|19|30|30|50|355|18.99|Aldi Süd|orgb|A028dcad0-fd86-4cda-9699-01feb465870c/Batterie%20Heavy%20Metal%20Reloaded
Golden Phoenix|WECO|ba|1|21|40|30|70|498|19.99|Aldi Süd|ok|
Hyperion|WECO|ba|1|31|30|30|50|466|19.99|Aldi Süd, Aldi Nord||Ab64d514a-0abb-423d-967a-5a77d53fb205/Batterie%20Hyperion
Nighthawk|WECO|ra|15||||||19.99|Aldi Süd|grok|Ac81204dd-aec2-40ca-9ead-5a4d00dd5fb1/RaketenSortiment%20Nighthawk
Camelot|WECO|so|56||||||19.99|Aldi Süd, Aldi Nord||Abf138b80-e0f7-487e-ba88-6778a1402f5c/FamilienSortiment%20Camelot|r10
Midnight Hunter|WECO|ve|1|108|||||19.99|Aldi Süd, Aldi Nord||
Power Circus|WECO|ba|1|80|||||21.99|Aldi Süd, Aldi Nord||
Rowdy|WECO|ba|1|53|50|25|45|495|27.99|Aldi Süd, Aldi Nord|rbok|A48e0e79a-3e7f-4727-95aa-ef51f5cf8c9e/Batterie%20Rowdy
Valhalla|WECO|ve|1|131|110|19|45|362|29.99|Aldi Süd, Aldi Nord|rbgwk|A64c04ae5-4a7e-4249-984c-2af483c72b95/SystemFeuerwerk%20Valhalla
Time Machine|WECO|ve|1|158|80||40|560|39.99|Aldi Süd, Aldi Nord||Ac56c0509-ff4c-4635-b4a2-96cbcb8d622a/SystemFeuerwerk%20Time%20Machine
Sky of Diamonds|WECO|ve|1|152|130|25|90|1648|79.99|Aldi Süd, Aldi Nord|owbk|A3bb6463d-132a-405b-8626-5809718f714a/SystemFeuerwerk%20Sky%20of%20Diamonds
Euphorica|WECO|ve|1|139|70|48|80|1766|129|Aldi Süd|orwk|Ae681e135-73b0-4f80-9d86-71c7a622667d/Systemfeuerwerk%20Euphorica
Schatzinsel (Jugendfeuerwerk)|WECO|so|180||||||4.99|Aldi Süd||
3 Zombies|Nico|si|3|1|||||3.99|Aldi Nord||
Funkenzauber|Nico|so|11||||||4.99|Aldi Nord|||r5
Kaboomer|Nico|ba|1|54|||||7.99|Aldi Nord||
Glitzerkiste|Nico|ba|1|81|||||8.99|Aldi Nord||
Rock & Howl|Nico|ra|8||||||9.99|Aldi Nord||
Golden Stardust|Nico|ra|5||||||9.99|Aldi Nord|o|
Big Boombastic|WECO|ba|1|20|||||12.99|Aldi Nord||
Kopernikus|WECO|ba|1|86|||||12.99|Aldi Nord||
Boss Monster|Nico|ba|1|30|||||16.99|Aldi Nord||
Starburst Symphony|Nico|ra|21||||||16.99|Aldi Nord||
Art of Light|WECO|so|17||||||17.99|Aldi Nord||
Thunderbolt|Nico|ba|1|47|||||19.99|Aldi Nord||
Trickster|Nico|ba|1|45|||||24.99|Aldi Nord||
Dragon's Breath|Nico|ve|1|160|||||49.99|Aldi Nord||
High Performance|WECO|ve|1|107|||||54.99|Aldi Nord||
Big Bang|WECO|ba|1|16|||||1.99|Lidl|k|
Discovery|WECO|ba|1|16|||||2.99|Lidl||
Flash Bang (Knallbombetten)|WECO|si|10|1|||||3.99|Lidl|w|
Double Crusher|Nico|si|10|1|||||3.99|Lidl||
Beast Shots|Nico|si|4|1|||||3.99|Lidl||
Laser (Brillant-Fontänen)|WECO|fo|1||70||||3.99|Lidl||
Snap & Sparkle|Nico|so|90||||||4.99|Lidl||
Kracherinferno|WECO|bo|150||||||4.99|Lidl||
Yin / Yang (Fontänen)|WECO|fo|1||45||||4.99|Lidl|rgb|
Gold Dust|WECO|ba|1|16|20|18|40|200|5.55|Lidl|o|B1337/gold-dust/image?size=1080
Flashback|WECO|ba|1|100|||||5.99|Lidl|k|
Premium-Vulkan (Silberberg, Einhornpups u. a.)|WECO|fo|1||50||6||6.99|Lidl|wo|W2023/05/4258-2.png
Leuchtspektakel|WECO|so|9||||||6.99|Lidl||
Double Feature (Fontänen)|WECO|fo|4||||||7.99|Lidl||
Matrix|WECO|ba|1|54|30|15|30|200|7.99|Lidl||
Super Sonic|WECO|so|200||||||8.88|Lidl||
Pink Pirate|Albert|ba|1|12|||||9.99|Lidl|v|
Magic Box|WECO|so|50||||||9.99|Lidl||
Gold-Vulkan XXL|WECO|fo|1||55||||9.99|Lidl|o|
Jokers Inferno|Nico|ba|1|25|||||9.99|Lidl||
Black Moon Burn|Nico|ba|1|66|||||11.99|Lidl||
Stormy Flash|WECO|ba|1|13|||||12.99|Lidl||
Phantoms and Ghosts|Nico|ra|11||||||13.99|Lidl||
The New Beastmaster|WECO|ba|1|18|||||17.99|Lidl||
Fire & Ice|WECO|ba|1|48|||||17.99|Lidl|rw|
Daredevil|WECO|ba|1|31|35|25|40|500|17.99|Lidl|k|
Argento Ballerino|Albert|ba|1|18|||||18.99|Lidl|w|
Deamon Drums|WECO|ba|1|42|||||19.99|Lidl||
Horizon Shaker|Nico|ba|1|110|||||19.99|Lidl||
Rainbow Sky|WECO|ba|1|30|||||19.99|Lidl|rgbvo|
Game Show|WECO|ve|1|148|||||19.99|Lidl||
World Champion|WECO|so|20||||||19.99|Lidl||
Neon City|Albert|ba|1|25|44|30|30|500|24.99|Lidl||
Essence of Fire|WECO|ba|1|52|||||24.99|Lidl||
Al Dorado|Albert|ba|1|24|33|30|30|500|27.99|Lidl|o|
Heroes of Fire|Nico|ra|27||||||27.99|Lidl||
Magic Dance|WECO|ve|1|82|||||29.99|Lidl||
Rising Colours|WECO|ve|1|93|||||54.99|Lidl||
Neon Knight|Albert|ve|1|86|||||89.99|Lidl||
Pure Impact|Nico|ve|1|187|110|25|40|1183|79.99|Lidl (online)|wgok|Lgcpcbbeb450f3d5425d8a9d037af0b76461.jpg
Dragon Fury|Nico|ve|1|180|70|20|40||89.99|Lidl (online)|ob|Lgcp31af03047fd744a8914786eca5de5673.jpg
Golden Empire|Nico|ve|1|80|130|30|50||89.99|Lidl (online)|obwk|Lgcp073fbf52132f44a780824e486e152827.jpg
Armageddon|Nico|ve|1|120|110|25|50||99.99|Lidl (online)|owk|Lgcp4fabcd2a978247d0a2ab7adf775174aa.jpg
Seven Kings|Nico|ve|1|91|140|30|50||134.99|Lidl (online)|ow|Lgcpa3cd19e19b514b3bad78db529a41ab63.jpg
Mosaik|WECO|ba|1|16|||||1.99|Kaufland||
Vision|WECO|ba|1|48|||||3.99|Kaufland||
Quicksilver|Comet|ba|1|15|||||4.44|Kaufland|w|
Speedlights|WECO|ba|1|175|||||6.66|Kaufland||
Snake Bite|WECO|ba|1|25|||||7.99|Kaufland||
Falling Down|Comet|ba|1|19|||||9.99|Kaufland||
Medusa|WECO|ba|1|23|||||11.11|Kaufland||W2026/01/310041_2026.png
Dimension|WECO|ra|10||||||12.99|Kaufland||
Wild Throat|Comet|ba|1|20|||||14.99|Kaufland||
Mythos|WECO|ba|1|25|34|25|45||15.99|Kaufland|rgbw|
Power Buster|WECO|ba|1|13|||||15.99|Kaufland||W2026/01/350003_2026.png
Lumo|Comet|ba|1|18|||||17.99|Kaufland||
Starliner|Comet|ra|20||||||19.99|Kaufland||
Stronghold|WECO|ve|1|108|||||19.99|Kaufland||
Superzündi|WECO|ba|1|256|110|15|30||19.99|Kaufland||W2023/05/350019.png
Cyberpunk|Comet|ba|1|600|||||19.99|Kaufland||
Joker Face|WECO|ba|1|42|||||19.99|Kaufland||W2026/01/350161_2026.png
Red Dragon / Black Tiger|WECO|ba|1|100|||||22.22|Kaufland||
High Speed|WECO|ra|15||||||22.22|Kaufland||
Superflare|WECO|ba|1|20|||||24.99|Kaufland|k|
Skarabäus|WECO|ba|1|50|||||24.99|Kaufland||
Luchador|WECO|ba|1|30|||||24.99|Kaufland||W2026/01/350017_2026.png
Iron Burst|Comet|ba|1|36|||||24.99|Kaufland||
Great Honor|Comet|ba|1|53|||||25.99|Kaufland||
Chimera|WECO|ba|1|60|||||29.99|Kaufland||W2026/01/350162_2026.png
Power Deluxe (8 Batterien)|Comet|ba|8||||||29.99|Kaufland||
Space Commander|Comet|ve|1|195|||||29.99|Kaufland||
Rocket Super Stars|Comet|ra|30||||||34.99|Kaufland||
Crazy & Wild|Comet|ba|1|49|||||35.99|Kaufland||
Hyper Biest|WECO|ve|1|120|||||49.99|Kaufland||W2026/01/201013_2026.png
Zenith|WECO|ve|1|93|||||54.99|Kaufland||
Chrono Nova|Comet|ve|1|104|115|30|40|1137|88.88|Kaufland||C2026/12/CO_1501000_ChronoNova_Hintergrund.jpg
Epic Blast|Comet|ve|1|156|95|25|40|1750|99.99|Kaufland||C2025/06/CO_1395900_EpicBlast.png
Out of Control|WECO|ve|1|222|||||119.99|Kaufland||W2026/01/201017_2026-1.png
Diwali|WECO|ve|1|114|||||129.99|Kaufland||
Goldrush Rockets|Comet|ra|6||||||9.99|Kaufland|o|
Rocket Wishes (Wunschraketen)|Comet|ra|2||||||6.99|Kaufland||
Flashing Thunder (Salut-Bombenrohr)|WECO|si|10|1|||||3.99|Kaufland|w|
Zombie Invasion|WECO|si|4|1|||||3.99|Kaufland||
Kubische Kanonenschläge|WECO|bo|15||||||12.99|Kaufland||W2023/05/8515.png
China-Böller D|Comet|bo|80||||||9.99|Kaufland||
Hazard (China-Knall-Sortiment)|WECO|bo|||||||9.99|Kaufland||
Power Balls XL|Comet|bo|3|||||44|4.44|Kaufland||C2025/06/CO_1406900_PowerBalls.png
Magical Shots (Römische Lichter)|WECO|ro|5||||||7.99|Kaufland||W2023/05/3632.png
Funkenschmiede (Fontänen)|WECO|fo|4||||||7.99|Kaufland||
Vulkan Fuji XXL Gold|WECO|fo|1||||||9.99|Kaufland|o|
Schweizer Vulkan|WECO|fo|1||||||6.99|Kaufland||
Magma Master Neon-Vulkan|Comet|fo|1||||||19.99|Kaufland|rgbv|
Sonnenvogel|WECO|sn|4||||||2.99|Kaufland||W2023/05/463210.png
Fire Friends|Comet|so|162||||||8.88|Kaufland||
Ballermann Beach-Böller|Pyroland|bo|10||||||0.99|Kaufland||
Hüftgold|Pyroland|ba|1||||||17.77|Kaufland|o|
Proudandloud|Pyroland|ba|1||||||24.99|Kaufland||
Nikoglitzerin|Pyroland|ra|6||||||9.99|Kaufland||
Lametta Luder (Römisches Lichterbündel)|Pyroland|ro|1||||||14.99|Kaufland||
Cyber World A|Riakeo|ba|1||||||29.99|Kaufland||
Krawallig|Riakeo|ve|1||||||129.99|Kaufland||
Roter Korsar – Der Megapirat|Fireevent|bo|10||||||7.99|Kaufland||
Night Mission|Comet|ba|1|15|||||3.99|Edeka||
Family Star|Comet|so|205||||||8.88|Edeka|||r6
MechX|Comet|ba|1|21|25|20|30|200|9.99|Edeka||C2026/11/CO_1397100_MechX_Hero.png
Gold & Silver Rockets|Comet|ra|6||||||11.11|Edeka|ow|
Skyfall|Comet|ra|8||||||12.99|Edeka||
Speed Revolution|Comet|ba|1|49|||||12.99|Edeka||
King of Stars|Comet|so|195||||||14.99|Edeka|||r8
Burning Energy|Black Cat|ba|1|12|||||14.99|Edeka||
Intergalactic|Comet|ba|1|152|||||19.99|Edeka||
Race 4 Blast (4er-Pack, 40 Schuss)|Comet|ba|4|10|||||19.99|Edeka||
Power Volcano|Black Cat|fo|1||||||19.99|Edeka||
Rocket Universe|Comet|ra|22||||||24.99|Edeka||
Light Engine|Comet|ba|1|195|||||29.99|Edeka||
Luxia (Doppelfontäne)|Comet|fo|1||||||3.99|Edeka||
Wunschrakete|WECO|ra|1||||||3.99|Penny||W2023/05/2585.png
Retro Vibes|WECO|ve|1||||||69.99|Penny||
Noxx|Comet|ba|1|65|30|13|20|200||||C2025/06/CO_1393000_Noxx.png
Gamer|Comet|ba|1|19|30|13.5|10|200|8.99|Thomas Philipps||C2025/06/CO_1393900_Gamer.png
Sparx|Comet|ba|1|12|20|20|30|200||||C2025/06/CO_1393800_Sparx.png
High|Comet|ba|1|50|25|8|15|200||||C2025/06/CO_1392700_High.png
Shimanzu|Comet|ba|1|225|95|11|20|200|5.99|Thomas Philipps||C2025/06/CO_1393100_Shimanzu.png
Full Speed|Comet|ba|1|100|45|11|20|200||||C2025/06/CO_1393200_FullSpeed.png
Pyronaut|Comet|ba|1|600|35|11|20|200||||C2025/06/CO_1393500_Pyronaut.png
Big Bull|Comet|ba|1|61|65|25|30|486||||C2025/06/CO_1393600_BigBull.png
Warrior|Comet|ba|1|36|30|25|30|495||||C2025/07/CO_1392800_Warrior_Mockup-scaled.png
Final Five (5 Batterien)|Comet|ba|5|28|30|29|45|1050||||C2025/07/CO_1393400_FinalFive_Mockup_Schatten.png
Jungle Beast|Comet|ba|1|36|50|25|35|396||||C2025/06/CO_1392900_JungleBeast.png
Fire King|Comet|ba|1|42|50|30|40|615||||C2025/06/CO_1393300_FireKing.png
Star Flash|Comet|ba|1|34|40|25|30|408||||C2025/06/CO_1393700_Starflash.png
Cosmic Clash|Comet|ve|1|116|130|30|40|962||||C2025/06/CO_1395500_CosmicClash.png
Star Commander|Comet|ra|40|||||630||||C2025/06/CO_1224300_StarCommander.png
Skyclaw|Comet|ra|13|||||208||||C2025/06/CO_1224400_Skyclaw.png
Midnight Master|Comet|so|329|||||641||||C2025/06/CO_1125500_MidnightMaster.png
Römische Lichter|Comet|ro|5||40||15|26||||C2025/06/CO_1714200_RoemischeLichter.png
Fantastic Fountains|Comet|fo|4|||||100||||C2025/06/CO_1714300_FantasticFountains.png
Thorfyr|Comet|ba|1|42|55|25|35|495||||C2026/11/CO_1396200_Thorfyr_Hero.png
Fast Drift|Comet|ba|1|26|40|30|40|490||||C2026/11/CO_1396300_FastDrift.png
Auriel|Comet|ba|1|53|55|25|45|494||||C2026/11/CO_1396400_Auriel.png
Varis|Comet|ba|1|28|40|23|35|215||||C2026/11/CO_1397300_Varis.png
Player|Comet|ba|1|12|30|30|30|234||||C2026/11/CO_1397400_Player_Hero.png
Eryndor|Comet|ba|1|36|30|20|30|239||||C2026/11/CO_1397500_Eryndor_Hero.png
Golden Atrax|Comet|ba|1|81|50|15|25|253|||o|C2026/11/CO_1397700_GoldenAtrax_Hero.png
Skasar|Comet|ba|1|28|45|25|35|350||||C2026/11/CO_1397800_Skasar_Hero.png
Bolt XXL|Comet|ba|1|54|50|20|30|378||||C2026/11/CO_1397900_BoltXXL.png
Infero|Comet|ba|1|30|30|25|35|380||||C2026/11/CO_1398100_Infero.png
Sky Raptor|Comet|ba|1|52|45|23|35|397||||C2026/11/CO_1398000_SkyRaptor.png
Ancora|Comet|ba|1|62|55|20|35|450||||C2026/11/CO_1398200_Ancora.png
Elysion|Comet|ba|1|48|45|20|30|324||||C2026/11/CO_1398600_Elysion_Hero.png
Ion Alpha|Comet|ba|1|10|25|30|55|200||||C2026/11/CO_1398800_IonAlpha.png
Moon Beat|Comet|ba|1|10|20|20|30|200||||C2026/11/CO_1396800_MoonBeat.png
Mystor|Comet|ba|1|10|20|20|30|200||||C2026/11/CO_1396900_Mystor.png
Pyron|Comet|ba|1|25|30|20|30|200||||C2026/11/CO_1397000_Pyron.png
Emberoc|Comet|ba|1|66|45|16|30|200||||C2026/11/CO_4970-26_Neuheiten-2026_1397600_Emberoc_Packshot_1500px-768x768.png
Sail Storm|Comet|ba|1|512|40|8|20|200||||C2026/11/CO_1398400_SailStorm.png
Earth Spark|Comet|ba|1|432|50|8|20|200||||C2026/11/CO_1398500_EarthSpark_Hero.png
Blood Count|Comet|ve|1|130|90|18|50|716|||r|C2026/12/CO_1399300_BloodCount_Hintergrund.jpg
Mega Pulse|Comet|ba|1|25|45|29.5|40|495||||C2026/11/CO_1398900_MegaPulse.png
Flashing Green|Comet|ba|1|12|30|30|40|239|||g|C2026/11/CO_1399000_FlashingGreen.png
Thunder Blaze|Comet|ve|1|209|95|25|35|1850||||C2026/11/CO_1398300_ThunderBlaze_Hero.png
Titan Thunder|Comet|ve|1|199|80|25|35|1980||||C2026/11/CO_1398700_TitanThunder_Hero.png
Scor (Fontänen-Batterie)|Comet|fo|1||95|24|4|200||||C2026/11/CO_1714600_Scor.png
Horoskop Rockets|Comet|ra|12|||||214||||C2026/11/CO_1224700_HoroskopRockets.png
Five for Live|Comet|ra|5|||||90||||C2026/11/CO_1224800_FiveforLive.png
Power Rockets|Comet|ra|6|||||120||||C2026/11/CO_1224900_PowerRockets.png
Dynasty of Wonders|WECO|ve|1|228||||||||W2026/01/201143_2026.png
Magnifica|WECO|ve|1|130||||||||W2026/01/201142_2026-1.png
Fable of Fire|WECO|ve|1|120||||||||W2026/01/201014_2026-1.png
California Dreams|WECO|ve|1|74||||||||W2026/01/201012_2026.png
Magic Hour|WECO|ve|1|167|85|15||||||W2023/05/201103_1.png
Wonderland (163 Schuss, leise)|WECO|ve|1|163|65|30||||||W2023/05/201109_1.png
Overpressure|WECO|ve|1|176|60|||||||W2023/07/201113-1.png
Flagship|WECO|ve|1|180|70|||||||W2023/07/201115-1.png
Pyro Concept 631|WECO|ve|1|631|290|30|45|||||W2023/05/379554_einzeln1.png
Hard Rock Overture|WECO|ve|1|240|100|||||||W2023/07/201117-1.png
Beast in me|WECO|ba|1|20||||||||W2026/01/350163_2026.png
Fogosa|WECO|ba|1|59||||||||W2026/01/350024_2026.png
Abracadabra|WECO|ba|1|72||||||||W2026/01/350010_2026.png
Hydra|WECO|ba|1|56||||||||W2026/01/350008_2026.png
Sparkburst|WECO|ba|1|74||||||||W2026/01/350005_2026.png
Magic Runes|WECO|ba|1|432||||||||W2026/01/350004_2026.png
Cerberus|WECO|ba|1|24||||||||W2026/01/310042_2026.png
Minotaur|WECO|ba|1|25||||||||W2026/01/310039_2026.png
Trippy Lights|WECO|ba|1|33||||||||W2026/01/310028_2026.png
Bumblebees|WECO|ba|1|19|35|30|55|||||W2023/05/350078.png
Fuego|WECO|ba|1|36|25|25|50|||||W2023/05/350087.png
Fiesta Mexicana|WECO|ba|1|31|30|30|50||27.99|Thomas Philipps||W2023/05/350095.png
Jump for Joy|WECO|ba|1|78|41|20|40|||||
Smasher|WECO|ba|1|66|30|20|40||34.99|Thomas Philipps||W2023/05/350146.png
Clockwork|WECO|ba|1|48|25|15|30|||||W2023/05/310022.png
Blaster|WECO|ba|1|88|35|11|60|||||W2023/05/310005.png
Robotron|WECO|ba|1|64|35|15|40|||||W2023/05/310006.png
Fahrenheit|WECO|ba|1|50|26|18|50|||||
25 Carat|WECO|ba|1|25|30|18|40|||||W2023/05/310030.png
Bloody Mary|WECO|ba|1|12|25|20|40||||r|W2023/05/3363.png
Powerflash|WECO|ba|1|161|40||30||6.66|Thomas Philipps||W2023/05/323620.png
Irrlichter|WECO|ba|1|83|40|14|35|||||W2023/05/3245.png
Crazy King Kolibri|WECO|fo|1|||||||||W2026/01/4454_2026.png
CubeX|WECO|fo|1|||||||||W2026/01/4453_2026.png
Mr. Electric|WECO|fo|1|||||||||W2026/01/4382_2026.png
Toxic Lights|WECO|fo|1|||||||||W2026/01/4381_2026.png
Trinity Lights|WECO|fo|3|||||||||W2026/01/4394_2026-1-scaled.png
King Size Vulkan|WECO|fo|1||160||6|||||W2023/05/342450.png
Kistenteufel|WECO|fo|3||16||2|||||W2023/05/4990.png
Goldrausch|WECO|ra|6||||||||o|W2023/05/203010.png
Flower Power|WECO|ra|30|||||||||W2023/05/293550.png
Chronos (Kugelbomben und Raketen)|WECO|ra|12|||||||||W2023/05/2956.png
Flash Point|WECO|ra|16|||||||||
Sky Bombs|WECO|si|5|1||||||||W2023/05/2914.png
Tropic Thunder|Albert|ba|1|32|46|30|35|495|33.33|Thomas Philipps|obvwk|F2026/12/ACM32-1-Tropic-Thunder-scaled.jpg
Double Thunder|WECO|si|10|1|||||5.99|Thomas Philipps|w|W2023/05/1938_einzeln.png
Corsair (Kracher)|WECO|bo|100|||||||||W2023/05/1313.png
Böller Pack (Kanonenschläge)|WECO|bo|8|||||||||W2023/07/1527-1.png
Knallkette 300|WECO|bo|1|||||||||W2023/05/8575.png
Riesen China Böller D|WECO|bo|4|||||||||W2023/05/893400.png
Nitro Böller|WECO|bo|155|||||||||
Brummer Armada|WECO|sn|15|||||||||W2023/05/4229-1.png
Blizzard|WECO|so|85|||||||||W2023/05/296111.png|r5
Skydiver|WECO|so|75|||||||||W2023/05/297120.png|r15
Fantastico|WECO|so|170||||||14.99|Thomas Philipps||W2023/05/298450.png|r6
Runes of Magic|WECO|so|30|||||||||W2023/05/298750.png|r11
Para World|WECO|so|40|||||||||W2023/05/299250.png|r10
Magellan|WECO|so|40||||||24.99|Thomas Philipps||W2023/05/299911.png|r6
Meteorschlag|Nico|bo|20|||||62||||Ne9/d2/04/1783428615/01123.webp
Pfiffikus|Nico|ra|10|||||||||Ndb/09/88/1781779891/02314.webp
Single Shot ONE.TWO|Nico|si|4|1|||45|||||N77/d1/14/1768912481/03325.webp
Screaming Strobecrackler|Nico|fo|4||20||5|70|||wk|N5e/79/7a/1781784371/03344.webp
Fire and Ice Cream|Nico|fo|2||20||3|50||||N6b/fe/88/1781778723/03355.webp
XXL Gold & Silber Vulkan|Nico|fo|2||60||5|180|||ow|Nfb/89/07/1728817608/04587.webp
Pixel Panic|Nico|ba|1|13|20|30|50|278||||N91/09/24/1768913448/05072.webp
Zündikat|Nico|ve|1|48|65||35|391||||N2e/3c/86/1781781761/05123.webp
Feihu – Fliegender Tiger|Nico|ve|1|156|65||35|620||||Nbe/5a/34/1781781646/05126.webp
Geheimcode Z-98|Nico|ve|1|98|60||35|588||||Nf2/ca/c2/1768912508/05131.webp
Sanctum Flames|Nico|ve|1|176|60||40|1318||||N7e/d9/3c/1781778886/05134.webp
Stars & Stripes|Nico|ba|1|25|25||20|60|||rwb|N8b/f0/c1/1781779928/05163.webp
Raptor Box (Heuler)|Nico|ba|1|100|25||30|||||N9e/5f/a2/1768918831/05166.webp
Viking Buzz|Nico|ba|1|36|40||40|254||||Nb7/c7/dc/1781778785/05217.webp
Flammen Panther|Nico|ba|1|80|40||35|400||||Ne7/7d/f3/1781778007/05736.webp
Wukong King|Nico|ba|1|26|30||40|230||||N46/14/9b/1768919508/05748.webp
Highscore|Nico|ba|1|25|35||50|483||||N58/e4/09/1781782692/05753.webp
Mr. Glowyboo|Nico|fo|1||70||4|125||||N64/a8/a4/1781779856/50284.webp
Light of Love|Nico|fo|1||120||2.5|91||||Ne0/f2/d5/1781774577/53574.webp
My Explosion Era|Nico|ve|1|180|70||40|1208||||N85/e9/5a/1781777320/52080.webp
Wunschrakete Make a Wish|Nico|ra|2|||||||||Nf8/9e/b4/1781776186/54066.webp
Gold Raketen|Nico|ra|5|||||94|||o|N80/23/e7/1781775280/54084.webp
Delta Fire B25-490|Nico|ba|1|25|15||50|490||||N0a/d6/fe/1768916984/82012.webp
God Song Single Shots|Riakeo|si|4|1|5|30||100|16.50|Fachhandel||
Signature Range Single Shot 30 mm|Klasek|si|4|1|3|30||24|10.50|Fachhandel||
Signature Range Single Shot 25 mm|Klasek|si|6|1|3|25|||9.50|Fachhandel||
Signature Range Single Shot 20 mm|Klasek|si|10|1|3|20|||9.50|Fachhandel||
Dumbum Single Shot 20 mm|Klasek|si|10|1|3|20|||9.50|Fachhandel|w|
Dumbum Triple Single Shot 20 mm|Klasek|si|5|1|3|20||24|12.50|Fachhandel|w|
Dumbum Triple Single Shot 30 mm|Klasek|si|3|1|5|30|||6.66|Fachhandel|w|
Scream Single Shots 25 mm|Klasek|si|6|1|3|25||11|6.66|Fachhandel||
Parranda Golpe Aereo|El Gato|si|10|1|1|18||30|9.50|Fachhandel|w|
Carcasa Bombenrohre 30 mm|Pyrocentury|si|4|1||30|||11.50|Fachhandel||
Mix Single Shots 1.2"|SRPyro|si|3|1|3|30||60|6.75|Fachhandel||
Devil Shot 30 mm|SRPyro|si|3|1||30|||7.50|Fachhandel||
Skull Single Shots 20 mm|SRPyro|si|6|1||20|||5.55|Fachhandel||
Big Boom Single Shots|SRPyro|si|5|1|5|30||23|6.75|Fachhandel||
Glamour Shots|Albert|si|10|1||20|||8.25|Fachhandel|rgbv|
Neon Clouds|Albert|si|10|1|||||9.50|Fachhandel|rgv|
Vortex Bombettenrohr 19 mm|Funke|si|10|1|3|19||6|12.50|Fachhandel||
Scream Shots 19 mm|Funke|si|10|1|3|19|||12.50|Fachhandel||
Sputniks Bombenrohre|Lesli|si|4|1|||||6.50|Fachhandel||
Gatlinga 570 Gold-Chrys|Iskra|ro|1|570|60|10||399|25.25|Fachhandel|o|
Crackling Willow Fan|Zena|ba|1|30|15|30||471|49.50|Fachhandel|ok|
Zorro #WATT Fan|VOLT!|ba|1|26|30|30||500|44.50|Fachhandel||
Nitro|Pro Xplosion|ba|1|25|35|30||500|37.50|Fachhandel||
Dynamite|Pro Xplosion|ba|1|26|30|30||500|39.50|Fachhandel||
Holy Moly|J-Fireworks|ba|1|36|30|25||485|45|Fachhandel||
Argento Kaskade (leise)|Argento|ba|1|13|21|30||253|19.50|Fachhandel|w|
Total Thriller|Wolff|ba|1|50|||||27.50|Fachhandel||
Autumn|El Gato|ba|1|50|||||26.50|Fachhandel|or|
Wolf Z Fan|Riakeo|ba|1|25||||500|49.50|Fachhandel|w|
Ignite|Pyrocentury|ba|1|9|16|20|||5.95|Fachhandel|w|
Blaze|Pyrocentury|ba|1|9|16|20|||5.95|Fachhandel|ok|
Phantom|Pyrocentury|ba|1|9|16|20|||5.95|Fachhandel|br|
Nova|Pyrocentury|ba|1|9|16|20||59|5.95|Fachhandel|o|
Asoka|Albert|ba|1|7|10|20||56|3.99|Fachhandel||
Sky Candy|Wolff|ba|1|96|30|9||44|3.50|Fachhandel|rgb|
Brutal 400|Wolff|ve|1|400|150|30||1981|249.50|Fachhandel||
Max Wild Widow|Startrade|ve|1|74|58|30||992|99.50|Fachhandel|k|
Max Red Ram|Startrade|ve|1|131|90|30|||159.50|Fachhandel|r|
Harpoon|GBV WECO|ve|1|91||30|||199|Fachhandel||
Bomb Squad|Riakeo|ve|1|83|70|30||1281|139.50|Fachhandel||
Hanabi|Riakeo|ve|1|88|40|30||1920|169.50|Fachhandel||
El Criminal|Pyrocentury|ve|1|131|90|30||1720|166.66|Fachhandel||
Gold Blauer Himmel|Pyrocentury|ve|1|126|60|25||2000|166.66|Fachhandel|ob|
Knisternder Funkenhimmel|Pyrocentury|ve|1|126|60|25||2000|166.66|Fachhandel|kw|
Goldbomber Flowerbed|Funke|ve|1|144|51|24||1833|149|Fachhandel|ow|
Fermata 100-A|Funke|ve|1|100|45|30||2200|166.66|Fachhandel||
Snowstorm 30 mm|Evolution|ve|1|60|55|30||1300|133.33|Fachhandel|wk|
Fiesta Grande Especiale|El Gato|ve|1|100|80|30||2000|256.50|Fachhandel||
Only the Brave|Pyro Specials|ve|1|180|110|30||3971|289.50|Fachhandel|w|
Harmonia|Iskra|ve|1|74|58|30||992|66.66|Fachhandel|w|
Superior Gold|Katan|ve|1|100|100|30||2200|139|Fachhandel|o|
Mach One|Riakeo|ra|10||||||27.50|Fachhandel||
Nachtblende|Lesli|ra|10||||||17.50|Fachhandel||
Glitter and Glamour|Lesli|ra|12|||||132|9.95|Fachhandel|ow|
Volador de Trueno|El Gato|ra|6|||||99|19.50|Fachhandel|w|
Bad Smiley Kugelraketen|Blackboxx|ra|6|||||85|22.22|Fachhandel|o|
Styria 2|PGE|ra|12||||||9.95|Fachhandel||
China-Böller D|Funke|bo|4|||||18|3.50|Fachhandel||
Bella Bomba (Leucht-Knaller)|Blackboxx|bo|10||||||4.50|Fachhandel||
Over the Top|Albert|ve|1|120|49||45|1957|129|Thomas Philipps||
Danger Zone|Albert|ve|1|110|||||66.66|Thomas Philipps||
Purple Haze|Albert|ve|1|100||20|||44.44|Thomas Philipps|v|
Nice Rider|Albert|ve|1||||||59|Thomas Philipps||
Hattrick (Bombenrohre 25 mm)|Albert|si|6|1||25|||6.99|Thomas Philipps|rgv|
Cobra Cannon (Single Shots 30 mm)|Albert|si|4|1||30|||6.99|Thomas Philipps|rgv|
Knallbert|Albert|bo|20||||||3.99|Thomas Philipps||
Inter Galactic|Albert|ba|1|13|||||16.16|Thomas Philipps||
Tiger King|Albert|ba|1|16|||||4.44|Thomas Philipps||
Barbie's Boy|Albert|ba|1|48||24|||24.24|Thomas Philipps|v|
Sharknado|Albert|ba|1|24|||||11.11|Thomas Philipps||
Golden Crane|Albert|ba|1||||||11.11|Thomas Philipps|o|
Neon Fiction|Albert|ba|1|25||30||500|33.33|Thomas Philipps|rgv|
McFly|Albert|ba|1||||||8.99|Thomas Philipps||
Rockstar|Albert|ba|1||||||24.99|Thomas Philipps||
Neon Hummeln|Albert|sn|8||||||1.11|Thomas Philipps|wv|
Neon Zwerge|Albert|sn|6||||||4.44|Thomas Philipps||
Blitzdings|Albert|sn|1||||||2.49|Thomas Philipps|w|
Knister Kometen|Albert|sn|1||||||1.99|Thomas Philipps|k|
Home Run|Nico|ve|1|337|||||29.99|Thomas Philipps||
Lords of Midnight|WECO|ve|1|82|||||33.33|Thomas Philipps||
Neverdark|WECO|ve|1||||||39.99|Thomas Philipps||
Planet of Colours|WECO|ve|1|149|||||79.99|Thomas Philipps||
Witchmaster|WECO|ve|1|153|||||44.44|Thomas Philipps||
Exotic Place|WECO|ve|1|158|||||59.99|Thomas Philipps||
The Pyrocode|Comet|ve|1|111|||||69.99|Thomas Philipps||
Celtic Nights|WECO|ba|1|19|||||11.11|Thomas Philipps||
Figaro|WECO|ba|1||||||9.99|Thomas Philipps||
Firestarter|WECO|ba|1||||||16.99|Thomas Philipps||
Gold Stars|WECO|ba|1|19|||||2.99|Thomas Philipps|o|
Heartbeat|WECO|ba|1|104|||||14.99|Thomas Philipps||
Hexenjagd|WECO|ba|1||||||14.99|Thomas Philipps||
Höllenblitz|WECO|ba|1|10|||||16.99|Thomas Philipps||
Killer Bees|Nico|ba|1||||||4.99|Thomas Philipps||
Lumino|WECO|ba|1|16|||||3.99|Thomas Philipps||
Polarstern|WECO|ba|1|100|||||9.99|Thomas Philipps|w|
Infinity Fire|WECO|ba|1|36|||||11.99|Thomas Philipps||
Mix Master|WECO|ba|1|78|||||14.99|Thomas Philipps||
Big Hero|WECO|ba|1|72|||||29.99|Thomas Philipps||
Powder Ranger 4|Thomas Philipps|ba|1||||||4.44|Thomas Philipps||
Knight's Legend|Comet|ba|1|100|||||6.99|Thomas Philipps||
Lost in Space|Comet|ba|1|152|||||22.22|Thomas Philipps||
Orin|Comet|ba|1|65|||||4.99|Thomas Philipps||
Night Battle|Comet|ba|1|15|||||6.99|Thomas Philipps||
Nightliner|Keller|ba|1|24|||||11.99|Thomas Philipps||
Cabaret|WECO|ra|10||||||11.11|Thomas Philipps||
Goldraketen|WECO|ra|6||||||11.11|Thomas Philipps|o|
New Spectrum|WECO|ra|8||||||9.99|Thomas Philipps||
Open Space|WECO|ra|30||||||20.26|Thomas Philipps||
Light Speed|Nico|ra|21||||||24.99|Thomas Philipps||
Funky Diamonds|Nico|ra|40||||||39.99|Thomas Philipps||
Ring Bomben|Nico|ra|3||||||5.55|Thomas Philipps||
Hero of the Night|Comet|so|145||||||17.99|Thomas Philipps||
Wüstenflamme (Goldvulkan)|Nico|fo|1||||||4.99|Thomas Philipps|o|
Color Engine|WECO|fo|1||||||4.44|Thomas Philipps||
Funky Monkey|Nico|fo|1||||||7.99|Thomas Philipps||
Infinity Paradox|Nico|fo|1||||||7.99|Thomas Philipps||
Pina Colada|WECO|fo|1||||||12.99|Thomas Philipps||
Crackling Vulkan|Nico|fo|1||||||2.99|Thomas Philipps|k|
Roman Candles|WECO|ro|5||||||1.99|Thomas Philipps||
Super Böller II|Comet|bo|80||||||14.99|Thomas Philipps||
Riesen Kanonenschläge|Comet|bo|6||||||2.99|Thomas Philipps||
Mega Knallkuben|Thomas Philipps|bo|||||||1.99|Thomas Philipps||
Acryl|Argento|ba|1|13|21|30||325|16.99|Fachhandel|ow|
Agathia|Argento|ba|1|10|20|25||138|9.99|Fachhandel|bo|
Akira|Argento|ba|1|13|21|30||325|16|Fachhandel|rb|D9e/72/50/1729238369/AC30-13-10%20Argento%20Akira.png
Amazona|Argento|ba|1||20|25||130|9|Fachhandel||
Ammandra|Argento|ba|1|13|25|30||260|16|Fachhandel||
Aurora|Argento|ba|1|16|32|30||354|19.99|Fachhandel||
Avalanche|Argento|ba|1|36|15|25|||55|Fachhandel|kw|
Azzurro|Argento|ba|1|36|41|25||497|27.99|Fachhandel|ob|Dd1/8b/3a/1723732408/AC25-36-4%20Argento%20Azzuro.png
Acido|Argento|ba|1|10||20|||6.49|Fachhandel|ogb|De7/2d/c3/1733817450/AC20-10-1%20Argento%20Acido.png
Blue Thunder|Argento|ba|1|7||20|||3.99|Fachhandel|bw|
Red Thunder|Argento|ba|1|16|||||11.99|Fachhandel|rw|Vimg_9124_2.jpg
Blütenstaub|Argento|ba|1|25|41|30||500|29.99|Fachhandel|rbgvo|D28/43/f2/1797017909/Argento%20Bl%C3%BCtenstaub.jpg
Blutmond|Argento|ba|1|25||20|||11.99|Fachhandel|rok|Df1/15/c0/1734890976/Argento%20Blutmond.png
Blutschnee|Argento|ba|1|10||25|||11.50|Fachhandel|rw|
Capri|Argento|ba|1|13|22|30||325|19.50|Fachhandel|wbg|
Carolus|Argento|ba|1|16|32|30||320|30|Fachhandel||
Celestia|Argento|ba|1|36|27|25|||34.99|Fachhandel|orgw|Dcb/ca/e4/1793012148/Argento%20Celestia.jpg
Cobalt|Argento|ba|1|40||25||500|30.99|Fachhandel|b|Vimg_7349_1.jpg
Demonio|Argento|ba|1|13||30|||16.99|Fachhandel|r|
Edaha|Argento|ba|1|36|25|25|35|497|27.99|Fachhandel||
Eisblume|Argento|ba|1|13||30|||16.99|Fachhandel|wb|
Exotica|Argento|ba|1|16|||||19.99|Fachhandel|w|Vimg_8766.jpg
Expression|Argento|ba|1|13||||288|17.99|Fachhandel||Vimg_2316_3.jpg
Fiori|Argento|ba|1|36|40|25||496|27.99|Fachhandel|orgbw|Ddf/19/25/1723731112/AC30-13-21%20Argento%20Fiori.png
Firlefanz|Argento|ba|1|16||20|||9.99|Fachhandel||
Frostbrand|Argento|ba|1|16||20|||9.99|Fachhandel|brk|D56/36/92/1747752469/Argento%20Frostbrand%20Batteriefeuerwerk.png
Giftzwerg|Argento|ba|1|16|20|20|||9.99|Fachhandel|gob|
Goldmarie|Argento|ba|1|25|||||15.99|Fachhandel|o|Vimg_8745_1.jpg
Impression|Argento|ba|1|13||30|||16.49|Fachhandel|wv|D8a/cf/07/1776435950/Argento%20Impression-1100x1100.png
Iris|Argento|ba|1|36||||500|32.99|Fachhandel||Vimg_5565_1.jpg
Jadedrache|Argento|ba|1|25||20|||10.99|Fachhandel|gvbo|Dd7/82/3a/1736944243/AC20-25-7%20Argento%20Jadedrache.png
Leuchtnebel|Argento|ba|1|25||30||500|31.99|Fachhandel|orw|Def/dc/4f/1776436020/Argento%20Leuchtnebel-1100x1100.png
Medusa|Argento|ba|1|13|21|30||287|19.50|Fachhandel||
Nobile|Argento|ba|1|10||20|||8.15|Fachhandel|ow|Vimg_7404.jpg
Orchid|Argento|ba|1|13|21|30||260|19.50|Fachhandel|ov|
Primavera|Argento|ba|1|13|25|30||260|17.99|Fachhandel|r|Vimg_5611_2.jpg
Scorpio|Argento|ba|1|13|21|30|||19.50|Fachhandel|wk|
Seta|Argento|ba|1|10|||||7.99|Fachhandel|or|Vimg_6699_1.jpg
Splendor|Argento|ba|1|36|43|25|35|497|29.95|Fachhandel|bvrogw|P1431_splendor-feuerwerksbatterie-funke-argento-feuerwerk-ac25-36-3.jpg
Thalia|Argento|ba|1|25|16|30||500|31.99|Fachhandel|obgr|D33/82/0f/1776435434/Argento%20Thaila%20-1100x1100.png
Tropica|Argento|ba|1|25||30||500|34.99|Fachhandel||Vimg_8749_1.jpg
Urania|Argento|ba|1|13|21|30||287|19.50|Fachhandel||
Valentin|Argento|ba|1|25||||500|36.99|Fachhandel|r|Vimg_1534.jpg
Veronica|Argento|ba|1|13|21|30||325|16|Fachhandel|vo|
Wintersun|Argento|ba|1|16||20|||7.99|Fachhandel|brk|D08/bf/97/1736928603/AC20-16-2%20Argento%20Wintersun.png
GaTeLing Blue|Argento|ro|1|175|25|10||123|9.95|Fachhandel|b|T2025/03/Argento-GaTeLing-Blue.jpg
GaTeLing Blue-Red|Argento|ro|1|175|25|10||123|9.95|Fachhandel|br|T2025/03/Argento-GaTeLing-Blue-Red.jpg
GaTeLing Brocade|Argento|ro|1|175|25|10||123|9.95|Fachhandel|o|T2025/07/Argento-GaTeLing-Brocade.jpg
GaTeLing Brocade-Strobe|Argento|ro|1|175|25|10||123|9.95|Fachhandel|ow|T2025/09/Argento-GaTeLing-Brocade-Strobe.jpg
GaTeLing Corolla|Argento|ro|1|175|25|10||123|9.95|Fachhandel|o|T2025/03/Argento-GaTeLing-Corolla.jpg
GaTeLing Corolla-Color|Argento|ro|1|175|25|10||123|9.95|Fachhandel|orgb|T2025/03/Argento-GaTeLing-Corolla-Color.jpg
GaTeLing Gold|Argento|ro|1|175|25|10||123|9.95|Fachhandel|o|T2025/03/Argento-GaTeLing-Gold.jpg
GaTeLing Gold-Blue|Argento|ro|1|175|25|10||123|9.95|Fachhandel|ob|T2025/03/Argento-GaTeLing-Gold-Blue.jpg
GaTeLing Green|Argento|ro|1|175|25|10||123|9.95|Fachhandel|g|T2025/03/Argento-GaTeLing-Green.jpg
GaTeLing Multicolor|Argento|ro|1|175|25|10||123|9.95|Fachhandel|rgbo|T2025/03/Argento-GaTeLing-Multicolor.jpg
GaTeLing Purple|Argento|ro|1|175|25|10||123|9.95|Fachhandel|v|T2025/03/Argento-GaTeLing-Purple.jpg
GaTeLing Red|Argento|ro|1|175|25|10||123|9.95|Fachhandel|r|T2025/03/Argento-GaTeLing-Red.jpg
GaTeLing Yellow|Argento|ro|1|175|25|10||123|9.95|Fachhandel|o|T2025/03/Argento-GaTeLing-Yellow.jpg
Chakra|Argento|ve|1|100|61|24||1678|94.95|Fachhandel|w|T2025/10/Argento-Chakra.jpg
Coconut Grove|Argento|ve|1|144|76|25||1987|139.95|Fachhandel|wrgb|T2026/08/Argento-Coconut-Grove.jpg
Herbstgold|Argento|ve|1|84|32|25||952|89.95|Fachhandel|o|T2024/10/Argento-Herbstgold.jpg
Leviathan|Argento|ve|1|100|52|30||2000|134.99|Fachhandel|bow|T2023/08/Argento-Leviathan-Batch-2022.jpg
Pyroshow 1000-A Palermo|Argento|ve|1|96|72|25||1000|79.95|Fachhandel||T2025/11/Argento-Pyroshow-Palermo-Batch-2025.jpg
Pyroshow 1000-C Cimelia|Argento|ve|1|69|41|25||986|69.99|Fachhandel|ow|T2023/10/Argento-Pyroshow-1000-C-Cimelia-2023.jpg
Pyroshow 2000-B Sacramentum|Argento|ve|1|100|90|30||2000|144.95|Fachhandel||T2025/10/Argento-Pyroshow-2000-B-Sacramentum-Batch-2025.jpg
Talos|Argento|ve|1||65|||1100|59.95|Fachhandel||T2024/10/Argento-Talos.jpg
Flop 10 Kugelraketen|Argento|ra|10|||38||200|25.95|Fachhandel||T2026/04/Argento-Flop-10.jpg
Shellrockets 34 mm|Argento|ra|6|||34||108|16.95|Fachhandel||T2023/03/Argento-Shellrockets-Cal-34-mm-2023.jpg
Shellrockets 38 mm|Argento|ra|6|||38||120|18.95|Fachhandel||T2026/04/Argento-Shellrockets-Cal-38-mm-2025.jpg
Laserballs|Argento|sn|6||||||1.49|Fachhandel|g|Vimg_9060.jpg
Aeon|Albert|ba|1|7||20|||3.99|Fachhandel||
Albert's Einstein|Albert|ve|1|50|37|30||1000|79.99|Fachhandel||T2026/12/Albert-Alberts-Einstein.jpg
Big in Japan|Albert|ve|1|76|49|25||988|79.99|Fachhandel||T2024/10/Albert-Big-in-Japan.jpg
Candy Mountain|Albert|ve|1|100|35|25||1600|94.95|Fachhandel||T2025/07/Albert-Candy-Mountain-2024.jpg
King of Bling|Albert|ve|1|100|43|25||1258|89.95|Fachhandel|ow|T2020/12/Albert-King-of-Bling-Batch-2025.jpg
Push it to the Limit|Albert|ve|1|100|30|25||1420|104.95|Fachhandel||T2025/07/Albert-Push-it-to-the-Limit-2024.jpg
Rebel Yell|Albert|ve|1|55|64|30||885|69.95|Fachhandel||T2025/05/Albert-Rebel-Yell.jpg
Tonic Twister|Albert|ve|1|90|60|25||1278|67.95|Fachhandel|wo|T2025/03/Albert-Tonic-Twister.jpg
Techno Viking|Albert|ve|1|59|||||69.99|Fachhandel||
Raptor Princess|Albert|ve|1|100|43|25|||79.99|Fachhandel|b|
Pretty in Pink|Albert|ba|1|36||25|||35.99|Fachhandel|v|
Robocop|Albert|ba|1||||||15.99|Fachhandel||
Blütenregen|Funke|ve|1|100|65|30||2500|174.99|Fachhandel||T2025/07/Funke-Bluetenregen-2024.jpg
Elegant Night|Funke|ve|1|100|36|30||2500|229.95|Fachhandel||T2024/10/Funke-Elegant-Night-Batch-2024.jpg
Scala 100A|Funke|ve|1|100|28|30||2500|199.95|Fachhandel||T2025/05/Funke-Scala-100A-Batch-2024.jpg
Screaming Gold 100|Funke|ve|1|100|43|20||990|94.95|Fachhandel|o|T2026/10/Funke-Screaming-Gold-100.jpg
Snowblind|Funke|ve|1|100|50|30||2000|194.95|Fachhandel|w|T2019/01/Funke-Snowblind.jpg
Sulphur Crown|Funke|ve|1|100|31|20||1099|84.95|Fachhandel|o|T2025/07/Funke-Sulphur-Crown-F2.jpg
Whistling Palms|Funke|ve|1|100|30|21||1000|84.95|Fachhandel|ow|T2022/12/Funke-Whistling-Palms.jpg
Yggdrasil|Funke|ve|1|100|40|30||2000|189.95|Fachhandel||T2019/01/Funke-Yggdrasil.jpg
Fireball|Funke|ve|1|200|180|30||||Fachhandel||
Colorful Python|Funke|ba|1|25|30|30||500||Fachhandel|rgb|
Whistling Waterfalls|Funke|ba|1|25||25||500||Fachhandel|o|
Aethra Z-1|Funke|ba|1|63|||||47.98|Fachhandel|o|
Austrum Z-1|Funke|ba|1|63|22|20||500|47.98|Fachhandel||
Feuerwand Brokat-Rotblinker|Funke|ba|1|5||30|||24.99|Fachhandel|or|
Feuerwand Gold-Blau|Funke|ba|1|||||||Fachhandel|ob|
Blättertanz Raketen|Funke|ra|10|||30||200|35|Fachhandel||T2020/08/Funke-Blaettertanz.jpg
Silberblitz Raketen|Funke|ra|10|||13.5||60|9.50|Fachhandel|w|T2024/02/Funke-Silberblitz-Raketen-2022.jpg
Himmelsstürmer Raketen|Funke|ra|13|||30||260|33.50|Fachhandel||
Crackerschweif Raketen|Funke|ra|6||||||21|Fachhandel|k|
Baby-Raketen Titansalut|Funke|ra|50||||||7.50|Fachhandel|w|
Mini-Raketen mit Knall|Funke|ra|10||||||2.99|Fachhandel||
Brokatregen Fontänen|Funke|fo|5||100|30||80|17.50|Fachhandel|o|
Blumenfontänen|Funke|fo|4||20|16||15|4.50|Fachhandel||
Römisches Licht 20 Schuss|Funke|ro|10|20||10||120|9.95|Fachhandel|rgb|T2019/10/Funke-Roemisches-Licht-20.jpg
Römisches Licht Kal. C Bunt|Funke|ro|5|8|25|16||353|25.95|Fachhandel|rgbo|T2024/09/Funke-Roemisches-Licht-Kal-C-Bunt.jpg
China-Böller A|Funke|bo|6||||||1.79|Fachhandel||
China-Böller C Schinken|Funke|bo|100||||||49.75|Fachhandel||
Super-Böller 2 Schinken|Funke|bo|80||||||72.50|Fachhandel||
Blauer Berber|Funke|bo|20||||||5.50|Fachhandel||
Chameleon|SRPyro|ve|1|72|48|25||972|79.95|Fachhandel||T2026/06/SRPyro-Chameleon.jpg
Chaos Reign|SRPyro|ve|1|48|28|30||984|109.95|Fachhandel||T2025/02/SRPYRO-Chaos-Reign.jpg
Dragon Rage|SRPyro|ve|1|136|62|30||1989|149.99|Fachhandel||T2026/07/SRPyro-Dragon-Rage.jpg
Lizard|SRPyro|ve|1|50|42|30||1000|69.95|Fachhandel||T2025/02/SRPYRO-Lizard.jpg
Quantum Quasar|SRPyro|ve|1|108|55|30||1970|164.95|Fachhandel||T2025/02/SRPYRO-Quantum-Quasar.jpg
Virtual World|SRPyro|ve|1|129|70|30||1980|179.95|Fachhandel||T2026/07/SRPyro-Virtual-World.jpg
Willow Box|SRPyro|ve|1|104|60|30||1990|149.95|Fachhandel|o|T2025/08/SRPYRO-Willow-Box.jpg
Römische Lichter 22 Schuss|SRPyro|ro|12|22||||53|7.95|Fachhandel||T2025/12/SRPYRO-Roemsiche-Lichter-22-Schuss.jpg
Bombaland|SRPyro|ve|1|144|60|30||1980|149.50|Fachhandel||
Armageddon|SRPyro|ve|1|144|80|25||1987|119.99|Fachhandel||
Experimento|SRPyro|ve|1|240|100|25||1972|166.66|Fachhandel||
Thunder Howl|SRPyro|ve|1|150|80|25||1414|129.50|Fachhandel||
Cyber King|SRPyro|ve|1|104|||||134.99|Fachhandel||D86/02/26/1767868489/SR%20Pyro%20Cyber%20King%20CLE4711.webp
Neon Box|SRPyro|ve|1|100|||||124.99|Fachhandel|rgv|Db1/b3/d3/1720357685/SRPyro%20Neon%20Box.png
Bandero|SRPyro|ve|1|108|||||134.99|Fachhandel||
Kung-Fu Master|SRPyro|ve|1|180||30|||299.99|Fachhandel||
Amigo|SRPyro|ba|1|25|20|30|||33.33|Fachhandel||D8f/2c/79/1764012206/amigo-removebg-preview.png
Eso|SRPyro|ba|1|21|25|25||231|17.99|Fachhandel||
Freak Out|SRPyro|ba|1|36|||||29.99|Fachhandel|o|D6a/d8/2c/1758976487/SR%20Pyro%20Freak%20Out%20CLE4247.webp
Soldier|SRPyro|ba|1|32|||||24.99|Fachhandel|bwr|Da8/e4/d0/1755255404/SR%20Pyro%20Soldier%20Batteriefeuerwerk.png
Thunder Titan (Salutbatterie)|SRPyro|ba|1||20|20|||||w|
Thunder Titan 16 Schuss|SRPyro|ba|1|16|||||4.99|Fachhandel|w|D7b/ca/d3/1795444567/SR%20Pyro%20Thunder%20Titan%2016%20Schuss%20Batteriefeuerwerk.webp
Thunder Titan 25 Schuss|SRPyro|ba|1|25|||||29.99|Fachhandel|w|D6a/7b/39/1795445041/SR%20Pyro%20Thunder%20Titan%2025%20Schuss%20CLE4207_%281%29.webp
Thunder Titan Single Shots|SRPyro|si|50|1|||||24.95|Fachhandel|w|Dfb/2e/bc/1795445496/SR%20Pyro%20Thunder%20Titan%20Single%20Shot%20Bulkpack.webp
Pyrojack|SRPyro|ba|1|36||25|||34.99|Fachhandel||
Alert!|SRPyro|ba|1|30|||||31.99|Fachhandel||
Fire Fighter|SRPyro|ba|1|25||30|||29.99|Fachhandel|r|
Gold Edition 35|SRPyro|ba|1|35||25|||32.99|Fachhandel|o|
Good Boy|SRPyro|ba|1|49||20|||29.99|Fachhandel||
Insomnia|SRPyro|ba|1|35||||500|39.99|Fachhandel||
Big Win|SRPyro|ba|1|49||20|||14.99|Fachhandel||
Dinosaur|SRPyro|ba|1|15||20|||8.75|Fachhandel||
Bloody Storm|SRPyro|ba|1|19|||||9.75|Fachhandel|r|
Monkey|SRPyro|ba|1|16|20|20|||5.55|Fachhandel||
Hooligans|SRPyro|ba|1|16||20|||2.99|Fachhandel|obw|
Gold Crown Single Shots 30 mm|SRPyro|si|3|1||30|||6.99|Fachhandel|o|
XL Gold Crackling Single Shots 30 mm|SRPyro|si|3|1|3|30||60|9.50|Fachhandel|ok|
Deluxe|Riakeo|ve|1|92|45|30||1711|179.95|Fachhandel||T2024/02/Riakeo-Deluxe.jpg
Dragonboat Festival|Riakeo|ve|1|136|60|30||2698|254.99|Fachhandel||T2026/02/Riakeo-Dragonboat-Festival.jpg
Dubai|Riakeo|ve|1|84|55|30||1990|189.95|Fachhandel||T2023/10/Riakeo-Dubai.jpg
La Belle|Riakeo|ve|1|148|45|30||1875|199.95|Fachhandel||T2024/02/Riakeo-La-Belle.jpg
Lumora|Riakeo|ve|1|108|60|25||1425|114.95|Fachhandel||T2026/12/Riakeo-Lumora.jpg
The Blue Danube|Riakeo|ve|1|84|35|30||1946|184.95|Fachhandel|b|T2025/06/Riakeo-The-Blue-Danube.jpg
The Great Wall|Riakeo|ve|1|180|100|30||3746|339.95|Fachhandel||T2025/08/Riakeo-The-Great-Wall.jpg
The Terracotta Army|Riakeo|ve|1|188|80|30||3476|377.77|Fachhandel||
Shameless|Riakeo|ve|1|101|80|30||1980||Fachhandel||
Shockwave|Riakeo|ve|1|111||30|||219.99|Fachhandel||
Tsunami|Riakeo|ve|1|180|120|30|||299.99|Fachhandel||
Florence|Riakeo|ve|1|208||30|||399.99|Fachhandel||
Titan|Riakeo|ve|1|156||30|||289.99|Fachhandel||
Peking Opera 100|Riakeo|ve|1|100||30|||165.99|Fachhandel||
Peking Opera 3|Riakeo|ve|1|243|||||309.99|Fachhandel||
Shaolin 1|Riakeo|ve|1|144||25|||219.99|Fachhandel||
Shaolin 4|Riakeo|ve|1|98||30|||199.99|Fachhandel||
Shaolin 5|Riakeo|ve|1|104||30|||209.99|Fachhandel||
Shaolin 6|Riakeo|ve|1|45|55|30||1000|99.99|Fachhandel||
Cyttorak|Riakeo|ve|1|142|||||224.99|Fachhandel||
Cyber World C|Riakeo|ba|1|20||30|||35.99|Fachhandel||
Dragon|Riakeo|ba|1|20|||||29.99|Fachhandel|rvgo|
Ghost Thunder|Riakeo|ba|1|49|||||32.99|Fachhandel|w|
Lucky|Riakeo|ba|1|21||30|||39.99|Fachhandel|o|
Thunderbolt 2|Riakeo|ba|1|24||30||500||Fachhandel||
Vortex 3|Riakeo|ba|1|25||30||||Fachhandel|bro|
Vortex 4|Riakeo|ba|1|25||||||Fachhandel|obg|
Vortex 5|Riakeo|ba|1|21||30||420||Fachhandel||
Majestic Sparks|Riakeo|fo|1|||||||Fachhandel|o|
Legends of China 2|Jorge|ba|1|25|40|30||378|32.99|Fachhandel|orgb|JJW510_Legend_of_China_2_symulacja_26.png
Knister Fister|Feuerwerk Depot Nord|ba|1|36|25|25||500|29.99|Fachhandel|k|Dea/3e/ac/1719481802/kinsterfister-removebg-preview.png
Napad|Iskra|ve|1|56|34|25||990|72.95|Fachhandel||T2024/02/Iskra-Napad.jpg
Imperio|Riakeo|ba|1|20|30|30||420|30.95|Fachhandel|or|T2026/10/Riakeo-Imperio.jpg
Velion|Riakeo|ve|1|100|60|25|40|1336|104.95|Fachhandel|o|T2026/10/Riakeo-Velion.jpg
Qi Lin|Riakeo|ba|1|20|35|36|50|760|47.95|Fachhandel|orw|T2026/02/Riakeo-Qi-Lin.jpg
Zhu Que|Riakeo|ba|1|20|35|36|50|760|49.95|Fachhandel|orgv|O2026/08/Zhu-Que_RK25200-2-510x510.png
Kun Peng|Riakeo|ba|1|20|35|36||760|47.95|Fachhandel|o|T2026/02/Riakeo-Kun-Peng.jpg
Qing Long|Riakeo|ba|1|20|35|36||800|53.00|Fachhandel|wk|O2026/08/Qing-Long_RK25203-2-510x510.png
Danger Hobby Nitro|SRPyro|ba|1|19|40|38|55|756|52.95|Fachhandel||Y08/74/a5/1742152359/CLE4419.webp
Energy|SRPyro|ba|1|9|20|38||358|29.95|Fachhandel||T2025/02/SRPYRO-Energy.jpg
Aniol|Iskra|ve|1|103|41|20|40|988|74.95|Fachhandel|ovw|T2025/11/Iskra-Aniol.jpg
Skarb|Iskra|ve|1|100|38|18||767|47.99|Fachhandel|obrw|Vimg_5768.jpg
Alfa One|Startrade|ba|1|25|53|45|40|1000|89.90|Fachhandel|o|S0302384.jpg?v=1774872790&width=600
Charlie One|Startrade|ba|1|25|53|45|65|1000|109.99|Fachhandel|o|S0302388.jpg?v=1774873240&width=600
Bazooka D|Piromax|ra|1|1|10|75|90|168|17.50|Fachhandel|ogr|R6b/2d/d1/1792748003/piromax-feuerwerk-bazooka-d_1.jpg
Gold Crown 75 mm|SRPyro|ra|1|1|15|75|50|176|20.00|Fachhandel|o|Q4186/obrazky/CLE2597-3-3D.png
V1 Raketenset|Lonestar|ra|6|1|||60|300|34.95|Fachhandel|orgwb|R27/ec/cd/1773842938/v1-raketenset-lonestar.webp
Bomben-Raketen FR50-Mix|Funke|ra|6|1|||70|320|34.95|Fachhandel|ogrbvwk|R51/60/18/1792747888/funke-fireworks-bombenraketen-fr50-mix_1.jpg
Zirkonia|Argento|ba|1|10|20|25||138|10.95|Fachhandel|ow|T2024/11/Argento-Zirkonia-Batch-2024.jpg
Snowblind 25S|Funke|ba|1|25|20|20|30|250|16.95|Fachhandel|wk|R2b/fb/6a/1773836136/funke-snowblind-s-fc20-25-3-1.webp
Hysteria|Argento|ba|1|13|21|30|40|287|21.05|Fachhandel|owk|
Flora|Argento|ba|1|25|41|30||500||Fachhandel|orbgv|Margento-flora.jpg
Hydra|Argento|ba|1|38|30|25|35|500|35.95|Fachhandel|owgr|P1264_hydra-feuerwerksbatterie-funke.jpg
Schwarze Witwe|Blackboxx|ba|1|10|20|25|35|132|13.95|Fachhandel|ob|P1041_bb-schwarze-witwe.jpg
Ladykiller|Blackboxx|ba|1|35|35|30|60|495|49.95|Fachhandel|owr|P1025_bb-ladykiller.jpg
Fluffy Willow|Gaoo|ba|1|13|20|25|40|139|14.95|Fachhandel|o|R48/39/c8/1773842692/gaoo-fluffy-willow-feuerwerkskoerper-1.webp
Brokat-Pastell|Funke|ba|1|25|20|25||475|34.95|Fachhandel|ovrg|
Kickboxer|SRPyro|ba|1|25|45|50||1000||Fachhandel|ok|Msrpyro_kickboxer.jpg
`;
  const num = s => (s === undefined || s === "" ? null : Number(s));
  const slug = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const liste = ROH.trim().split("\n").map(z => {
    const f = z.split("|");
    const extra = f[13] || "";
    return {
      id: slug(f[1] + "-" + f[0]), name: f[0], marke: f[1], typ: TYP[f[2]],
      teile: num(f[3]) || 1, schuss: num(f[4]), dauer: num(f[5]), kaliber: num(f[6]), hoehe: num(f[7]), nem: num(f[8]), preis: num(f[9]),
      haendler: f[10] || "", farben: f[11] || "", bild: f[12] ? BILD[f[12][0]] + f[12].slice(1) : "",
      raketen: /^r\d+$/.test(extra) ? Number(extra.slice(1)) : 0,
    };
  });
  const root = typeof window !== "undefined" ? window : globalThis;
  root.KATALOG = liste;
})();
