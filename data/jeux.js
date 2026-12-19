// Musiques de jeux vidéo — une entrée par année (1980 → 2026), 8 morceaux chacune.
// Champs : titre (le jeu), morceau, auteur, yt (facultatif : lien YouTube collé tel quel,
// ex. "https://www.youtube.com/watch?v=XXXXXXXXXXX" ou "https://youtu.be/XXXXXXXXXXX?t=30"
// pour démarrer à 30 s, avec un fondu d'ouverture ; sans yt, le bouton ouvre une recherche YouTube).
// Champ facultatif plateformes : machines de sortie d'origine (affichées dans la tuile).
// Champ facultatif jaquette : image locale, ex. "jaquettes/jeux/super-mario-bros-3.jpg"
// (rempli automatiquement par jaquettes.ps1 à partir de jaquettes.txt).
// Champ facultatif sortie : année de sortie réelle, quand elle diffère de l'année de la liste
// (ex. un jeu de 1981 rangé dans « 1983 et avant »). Elle s'affiche pendant le tournoi,
// et aussi pendant le choix pour les années regroupées (voir libelles).
// Les marques ⚠ dans morceau = reprise d'une musique existant avant le jeu (classique, film…).
// Années 1983 à 2026 : listes validées.
window.THEME_JEUX = {
  id: "jeux",
  nom: "Musiques de jeux vidéo",
  // Nom affiché à la place de l'année, quand on regroupe plusieurs années
  libelles: { 1983: "1983 et avant" },
  annees: {
    1983: [
      { sortie: 1982, titre: "Moon Patrol", jaquette: "jaquettes/jeux/moon-patrol.jpg", plateformes: "Arcade, Atari 2600", morceau: "Opening", auteur: "Irem", yt: "https://youtu.be/jeI0hexrZ0c?si=FvLx9piZXAGN7hZQ" },
      { sortie: 1983, titre: "Mario Bros.", jaquette: "jaquettes/jeux/mario-bros.png", plateformes: "Arcade, NES", morceau: "Thème principal", auteur: "Nintendo", yt: "https://youtu.be/Scj14xODcSc?si=mimiVE9ED90s8gQn" },
      { sortie: 1981, titre: "Donkey Kong", jaquette: "jaquettes/jeux/donkey-kong.jpg", plateformes: "Arcade, ColecoVision, NES", morceau: "Thème principal", auteur: "Yukio Kaneoka", yt: "https://youtu.be/_Ksj6lAY_0E?si=tycLcB1oV-_fkCDR" },
      { sortie: 1982, titre: "Ms. Pac-Man", jaquette: "jaquettes/jeux/ms-pac-man.jpg", plateformes: "Arcade, Atari 2600", morceau: "Thème de départ", auteur: "Midway / GCC", yt: "https://youtu.be/njUD4hUzkpM?si=BERXjeR3AQSWRB4d" },
      { sortie: 1981, titre: "Frogger", jaquette: "jaquettes/jeux/frogger.jpg", plateformes: "Arcade, Atari 2600", morceau: "Thème principal (⚠ Inu no Omawari-san)", auteur: "Konami", yt: "https://youtu.be/dzTRQmCWxV8?si=djk6VDmddAurolzy" },
      { sortie: 1982, titre: "Dig Dug", jaquette: "jaquettes/jeux/dig-dug.jpg", plateformes: "Arcade, Atari 2600", morceau: "Thème de marche", auteur: "Yuriko Keino", yt: "https://youtu.be/tgIBxq7g7e0?si=seDWeGKj2fwSFaCz" },
      { sortie: 1980, titre: "Pac-Man", jaquette: "jaquettes/jeux/pac-man.jpg", plateformes: "Arcade, Atari 2600", morceau: "Thème de départ", auteur: "Toshio Kai", yt: "https://youtu.be/rnf0q1zOTXs?si=QkXpqkbwJlOgKhzm" },
      { sortie: 1983, titre: "Spy Hunter", jaquette: "jaquettes/jeux/spy-hunter.jpg", plateformes: "Arcade, C64, NES", morceau: "⚠ Peter Gunn", auteur: "Henry Mancini", yt: "https://youtu.be/dbpHrD8wXWo?si=euHcc18oG8P1r5xE" }
    ],
    1984: [
      { titre: "The Tower of Druaga", jaquette: "jaquettes/jeux/the-tower-of-druaga.jpg", plateformes: "Arcade, NES", morceau: "Thème principal", auteur: "Junko Ozawa", yt: "https://youtu.be/Fq3UCugpUUI?si=XKYo_bz3BM2IatgU" },
      { titre: "Kung-Fu Master (Spartan X)", jaquette: "jaquettes/jeux/kung-fu-master.jpg", plateformes: "Arcade, NES", morceau: "Thème principal", auteur: "Irem", yt: "https://youtu.be/2VgPADYFFAc?si=5E005zOZSReyntcB&t=5" },
      { titre: "Duck Hunt", jaquette: "jaquettes/jeux/duck-hunt.jpg", plateformes: "NES", morceau: "Thème Game Start", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/LhuP6RaQDzM?si=GPSnkfRLTvJwnbm8" },
      { titre: "Marble Madness", jaquette: "jaquettes/jeux/marble-madness.jpg", plateformes: "Arcade, Amiga, NES", morceau: "Thème du niveau 1", auteur: "Brad Fuller, Hal Canon", yt: "https://youtu.be/B1Ua2nC8afY?si=VauoceGUyo8ZnqB-" },
      { titre: "Pac-Land", jaquette: "jaquettes/jeux/pac-land.jpg", plateformes: "Arcade, NES", morceau: "Thème principal", auteur: "Namco", yt: "https://youtu.be/4qfut9g0KBI?si=5TpRcT6BwJ831ExJ&t=6" },
      { titre: "Bomb Jack", jaquette: "jaquettes/jeux/bomb-jack.png", plateformes: "Arcade, ZX Spectrum, C64", morceau: "Thème principal", auteur: "Tehkan", yt: "https://youtu.be/xpHE-RIv4FQ?si=rIDWZjH1WQtiniFG" },
      { titre: "Lode Runner (Famicom)", jaquette: "jaquettes/jeux/lode-runner-famicom.jpg", plateformes: "NES", morceau: "Thème principal", auteur: "Hudson Soft", yt: "https://youtu.be/dSjEg9UayKA?si=idPwlG7mRa-I1GPu" },
      { titre: "Devil World", jaquette: "jaquettes/jeux/devil-world.jpg", plateformes: "NES", morceau: "Thème principal", auteur: "Nintendo", yt: "https://youtu.be/ba4hW64SWsU?si=lL6uJgyFj1ucqoPA" },
    ],
    1985: [
      { titre: "Space Harrier", jaquette: "jaquettes/jeux/space-harrier.jpg", plateformes: "Arcade, Master System", morceau: "Main Theme", auteur: "Hiroshi Kawaguchi", yt: "https://youtu.be/-_Tam9lv1KQ?si=nVwehovZQxpTbZyR" },
      { titre: "Hang-On", jaquette: "jaquettes/jeux/hang-on.png", plateformes: "Arcade, Master System", morceau: "Theme", auteur: "Hiroshi Kawaguchi", yt: "https://youtu.be/R36J_pKDlGs?si=KA3WsuNLGVenfLp9" },
      { titre: "Commando", jaquette: "jaquettes/jeux/commando.jpg", plateformes: "Arcade, NES, C64", morceau: "Thème principal", auteur: "Tamayo Kawamoto (arcade)", yt: "https://youtu.be/aaOlmpACcCs?si=wxGSS0Lo8TQ4Ina5" },
      { titre: "Bomberman", jaquette: "jaquettes/jeux/bomberman.jpg", plateformes: "NES", morceau: "Thème principal", auteur: "Jun Chikuma", yt: "https://youtu.be/eNB8V1NPYc0?si=pdi2e8AywauDHeua" },
      { titre: "TwinBee", jaquette: "jaquettes/jeux/twinbee.jpg", plateformes: "Arcade, NES", morceau: "Thème principal", auteur: "Konami", yt: "https://youtu.be/s0V1Y-lKQNU?si=U02MRITLdVyLqnW4" },
      { titre: "Ice Climber", jaquette: "jaquettes/jeux/ice-climber.jpg", plateformes: "NES", morceau: "Thème principal", auteur: "Nintendo", yt: "https://youtu.be/r8y2p0d8ZRw?si=eE6fvhEjymbZ7AqK" },
      { titre: "Super Mario Bros.", jaquette: "jaquettes/jeux/super-mario-bros.jpg", plateformes: "NES", morceau: "Overworld Theme", auteur: "Koji Kondo", yt: "https://youtu.be/iy3qq7zc4EY?si=dB_3mmdW3OyJfUrv" },
      { titre: "Yie Ar Kung-Fu", jaquette: "jaquettes/jeux/yie-ar-kung-fu.jpg", plateformes: "Arcade, MSX, NES", morceau: "Thème principal", auteur: "Konami", yt: "https://youtu.be/28irBIgHNPg?si=wS0yOq0VLCZCEdO0" }
    ],
    1986: [
      { titre: "Metroid", jaquette: "jaquettes/jeux/metroid.jpg", plateformes: "NES", morceau: "Brinstar", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/N_fIohQ4H6k?si=cYbh3SCDJ2G0oZMS&t=22" },
      { titre: "Dragon Quest", jaquette: "jaquettes/jeux/dragon-quest.jpg", plateformes: "NES", morceau: "Overture", auteur: "Koichi Sugiyama", yt: "https://youtu.be/SRegC1FB5gs?si=11WKWd93P1ZzHhPr&t=9" },
      { titre: "Castlevania", jaquette: "jaquettes/jeux/castlevania.jpg", plateformes: "NES", morceau: "Vampire Killer", auteur: "Kinuyo Yamashita", yt: "https://youtu.be/btgi3TPL3AE?si=aXctm0R4K6TbqbI9" },
      { titre: "Bubble Bobble", jaquette: "jaquettes/jeux/bubble-bobble.jpg", plateformes: "Arcade, NES, Amiga", morceau: "Thème principal", auteur: "Tadashi Kimijima", yt: "https://youtu.be/MxzMwS4yQzo?si=VdHHiXxthBjcbH1Q&t=8" },
      { titre: "Kid Icarus", jaquette: "jaquettes/jeux/kid-icarus.jpg", plateformes: "NES", morceau: "Underworld", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/kWsMn_mp_jM?si=IdJEn-AkSTYfC44m" },
      { titre: "The Legend of Zelda", jaquette: "jaquettes/jeux/the-legend-of-zelda.jpg", plateformes: "NES", morceau: "Overworld Theme", auteur: "Koji Kondo", yt: "https://youtu.be/uyMKWJ5e1kg?si=YKC4wEj9ZJQSZqCC&t=15" },
      { titre: "Fantasy Zone", jaquette: "jaquettes/jeux/fantasy-zone.jpg", plateformes: "Arcade, Master System", morceau: "Opa-Opa!", auteur: "Hiroshi Kawaguchi", yt: "https://youtu.be/3vW3x0zGo7Y?si=0CTa38ugw0C0CyqU" },
      { titre: "Alex Kidd in Miracle World", jaquette: "jaquettes/jeux/alex-kidd-in-miracle-world.jpg", plateformes: "Master System", morceau: "Thème principal", auteur: "Tokuhiko Uwabo", yt: "https://youtu.be/rEpscUX6GyU?si=YnqlcZyURFayjOwP" }
    ],
    1987: [
      { titre: "Final Fantasy", jaquette: "jaquettes/jeux/final-fantasy.jpg", plateformes: "NES", morceau: "Prelude", auteur: "Nobuo Uematsu", yt: "https://youtu.be/sGjR9KGZmjQ?si=oS7Pu-TjJNBNQQTi" },
      { titre: "Mega Man", jaquette: "jaquettes/jeux/mega-man.jpg", plateformes: "NES", morceau: "Dr. Wily Stage", auteur: "Manami Matsumae", yt: "https://youtu.be/gg97ZlbUJXY?si=KCFub-vrSR7yn5CF" },
      { titre: "Castlevania II: Simon's Quest", jaquette: "jaquettes/jeux/castlevania-ii-simon-s-quest.jpg", plateformes: "NES", morceau: "Bloody Tears", auteur: "Kenichi Matsubara", yt: "https://youtu.be/e2oZtvjg5oA?si=kThGHuJAhq0fzLXv" },
      { titre: "Zelda II: The Adventure of Link", jaquette: "jaquettes/jeux/zelda-ii-the-adventure-of-link.jpg", plateformes: "NES", morceau: "Dungeon Theme", auteur: "Akito Nakatsuka", yt: "https://youtu.be/W-VUVvvlQK8?si=BCmG7VgK4s5vPN3U" },
      { titre: "Double Dragon", jaquette: "jaquettes/jeux/double-dragon.jpg", plateformes: "Arcade, NES, Master System", morceau: "Thème titre", auteur: "Kazunaka Yamane", yt: "https://youtu.be/DoJ7YFUotTA?si=yoW9xMZUfPAdRb6f" },
      { titre: "Final Fantasy", jaquette: "jaquettes/jeux/final-fantasy.jpg", plateformes: "NES", morceau: "Opening Theme", auteur: "Nobuo Uematsu", yt: "https://youtu.be/heqf_SNFLkk?si=lO_5_j0aMPbOn1IO" },
      { titre: "Punch-Out!!", jaquette: "jaquettes/jeux/punch-out.jpg", plateformes: "NES", morceau: "Fight Theme", auteur: "Nintendo", yt: "https://youtu.be/VE8vKLEK6A8?si=AEU3osOqrACP9D-p" },
      { titre: "Super Hang-On", jaquette: "jaquettes/jeux/super-hang-on.png", plateformes: "Arcade, Mega Drive, Amiga", morceau: "Outride a Crisis", auteur: "Hiroshi Kawaguchi", yt: "https://youtu.be/DXAfKHEBWd4?si=RxEUW2p3-2k14dhZ&t=382" }
    ],
    1988: [
      { titre: "Contra", jaquette: "jaquettes/jeux/contra.jpg", plateformes: "Arcade, NES", morceau: "Jungle", auteur: "Hidenori Maezawa, Kiyohiro Sada", yt: "https://youtu.be/O04bPRzqEEk?si=rEMWAISfPTa2Ud-x" },
      { titre: "Super Mario Bros. 3", jaquette: "jaquettes/jeux/super-mario-bros-3.jpg", plateformes: "NES", morceau: "Overworld Theme", auteur: "Koji Kondo", yt: "https://youtu.be/Q_saM7I20pY?si=y3xzrcKs6Nd0atit" },
      { titre: "Mega Man 2", jaquette: "jaquettes/jeux/mega-man-2.jpg", plateformes: "NES", morceau: "Dr. Wily Stage 1", auteur: "Takashi Tateishi", yt: "https://youtu.be/WJRoRt155mA?si=xRE6Jiiz24TbNlsB" },
      { titre: "Ninja Gaiden", jaquette: "jaquettes/jeux/ninja-gaiden.jpg", plateformes: "NES", morceau: "Unbreakable Determination", auteur: "Keiji Yamagishi", yt: "https://youtu.be/qv0TSofXC1w?si=tsik2QFtkEJwt1IO" },
      { titre: "Dragon Quest III", jaquette: "jaquettes/jeux/dragon-quest-iii.jpg", plateformes: "NES", morceau: "Adventure", auteur: "Koichi Sugiyama", yt: "https://youtu.be/QdGs1MeviM8?si=iaJL8ZKCVlaupf5o" },
      { titre: "Super Mario Bros. 2 (version US)",jaquette: "jaquettes/jeux/super-mario-bros-2.jpg", plateformes: "NES", morceau: "Overworld Theme", auteur: "Koji Kondo", yt: "https://youtu.be/yBISfv-6hfo?si=MTp57fZytpmYZYvw" },
      { titre: "Final Fantasy II", jaquette: "jaquettes/jeux/final-fantasy-ii.jpg", plateformes: "NES", morceau: "Rebel Army Theme", auteur: "Nobuo Uematsu", yt: "https://youtu.be/fPaqiLZ7mlg?si=oro7WDdIYM0grPu3" },
      { titre: "Altered Beast", jaquette: "jaquettes/jeux/altered-beast.jpg", plateformes: "Arcade, Mega Drive", morceau: "Stage 1", auteur: "Sega", yt: "https://youtu.be/mvXzsqTzeh0?si=ZrNlbkywAPX6YQHe" }
    ],
    1989: [
      { titre: "Super Mario Land", jaquette: "jaquettes/jeux/super-mario-land.jpg", plateformes: "Game Boy", morceau: "Birabuto Kingdom", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/Nf9v5MGGj7E?si=gBBksaK11Xld_Pnz" },
      { titre: "Castlevania III", jaquette: "jaquettes/jeux/castlevania-iii.jpg", plateformes: "NES", morceau: "Beginning", auteur: "Konami", yt: "https://youtu.be/78706bv98S8?si=wnvdmar-dHWXYFgm" },
      { titre: "Golden Axe", jaquette: "jaquettes/jeux/golden-axe.jpg", plateformes: "Arcade, Mega Drive", morceau: "Wilderness", auteur: "Sega", yt: "https://youtu.be/oplzMrgPA4I?si=dGi5rvv6JKlzjf_l" },
      { titre: "The Revenge of Shinobi", jaquette: "jaquettes/jeux/the-revenge-of-shinobi.jpg", plateformes: "Mega Drive", morceau: "The Shinobi", auteur: "Yuzo Koshiro", yt: "https://youtu.be/4PdvVd-t1Vo?si=ACvLtJf-OAq17KbW" },
      { titre: "Tetris (Game Boy)", jaquette: "jaquettes/jeux/tetris-game-boy.jpg", plateformes: "Game Boy", morceau: "Type A (⚠ Korobeiniki)", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/NmCCQxVBfyM?si=pkCgFyb9Z2vNwPWA" },
      { titre: "Ys III", jaquette: "jaquettes/jeux/ys-iii.jpg", plateformes: "PC-88, PC Engine, Super Nintendo, Mega Drive", morceau: "Valestein Castle", auteur: "Mieko Ishikawa", yt: "https://youtu.be/NgeVBdEk08Y?si=-Y8hj9cMcmp6xuoI" },
      { titre: "Prince of Persia", jaquette: "jaquettes/jeux/prince-of-persia.jpg", plateformes: "Apple II, PC, Amiga", morceau: "Thème d'intro", auteur: "Francis Mechner", yt: "https://youtu.be/pwcxAvC6Jz0?si=Us3TtW0eIp6inUVK&t=2" },
      { titre: "Teenage Mutant Ninja Turtles (NES)", jaquette: "jaquettes/jeux/teenage-mutant-ninja-turtles-nes.jpg", plateformes: "NES", morceau: "Overworld", auteur: "Konami", yt: "https://youtu.be/OGIIo1vPvGc?si=T6NhO0zHsk_ZGNwF" }
    ],
    1990: [
      { titre: "F-Zero", jaquette: "jaquettes/jeux/f-zero.jpg", plateformes: "Super Nintendo", morceau: "Mute City", auteur: "Yumiko Kanki, Naoto Ishida", yt: "https://youtu.be/QxU0eHnQjo8?si=NIrHJ_j5cvAIdno1" },
      { titre: "The Secret of Monkey Island", jaquette: "jaquettes/jeux/the-secret-of-monkey-island.jpg", plateformes: "PC, Amiga", morceau: "Thème principal", auteur: "Michael Land", yt: "https://youtu.be/1IOL4q5tDDQ?si=OZzycQ8czxs4jEL4" },
      { titre: "Final Fantasy III", jaquette: "jaquettes/jeux/final-fantasy-iii.jpg", plateformes: "NES", morceau: "Eternal Wind", auteur: "Nobuo Uematsu", yt: "https://youtu.be/79iWS0reUGA?si=_uFe0Ok358hoe0qR" },
      { titre: "Dr. Mario", jaquette: "jaquettes/jeux/dr-mario.jpg", plateformes: "NES, Game Boy", morceau: "Fever", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/WcNsISEz97E?si=1AoVI-wuLBB7ajUa" },
      { titre: "Fire Emblem", jaquette: "jaquettes/jeux/fire-emblem.jpg", plateformes: "NES", morceau: "Fire Emblem Theme", auteur: "Yuka Tsujiyoko", yt: "https://youtu.be/pHGOlVRH7_8?si=s6s9sTBl6K4ovXR6" },
      { titre: "Mega Man 3", jaquette: "jaquettes/jeux/mega-man-3.jpg", plateformes: "NES", morceau: "Thème titre", auteur: "Yasuaki Fujita", yt: "https://youtu.be/U2kTeh7FNl0?si=kvI2FzOeeuzc6MXD" },
      { titre: "Thunder Force III", jaquette: "jaquettes/jeux/thunder-force-iii.jpg", plateformes: "Mega Drive", morceau: "Back to the Fire", auteur: "Technosoft", yt: "https://youtu.be/N-JHzIu-Xfk?si=S1EgWMMrbX3Z8m7d" },
      { titre: "Super Mario World", jaquette: "jaquettes/jeux/super-mario-world.jpg", plateformes: "Super Nintendo", morceau: "Overworld Theme", auteur: "Koji Kondo", yt: "https://youtu.be/tAaGKo4XVvM?si=UpPa8cxwxkQie3iN" }
    ],
    1991: [
      { titre: "The Legend of Zelda: A Link to the Past", jaquette: "jaquettes/jeux/the-legend-of-zelda-a-link-to-the-past.jpg", plateformes: "Super Nintendo", morceau: "Dark World", auteur: "Koji Kondo", yt: "https://youtu.be/sslj06K-Nlw?si=_qfT5cHDXf5vym7i" },
      { titre: "Sonic the Hedgehog", jaquette: "jaquettes/jeux/sonic-the-hedgehog.jpg", plateformes: "Mega Drive", morceau: "Green Hill Zone", auteur: "Masato Nakamura", yt: "https://youtu.be/G-i8HYi1QH0?si=Sp2QLdDdEQSOBkex" },
      { titre: "Final Fantasy IV", jaquette: "jaquettes/jeux/final-fantasy-iv.jpg", plateformes: "Super Nintendo", morceau: "Battle with the Four Fiends", auteur: "Nobuo Uematsu", yt: "https://youtu.be/9fBOQdbWcRY?si=1VQikMhZbTLQ3Qwx&t=22" },
      { titre: "Streets of Rage", jaquette: "jaquettes/jeux/streets-of-rage.jpg", plateformes: "Mega Drive", morceau: "Fighting in the Street", auteur: "Yuzo Koshiro", yt: "https://youtu.be/yln1vew2mFs?si=5hq7XLryfbDIkxAN" },
      { titre: "Mega Man 4", jaquette: "jaquettes/jeux/mega-man-4.jpg", plateformes: "NES", morceau: "Dive Man", auteur: "Capcom", yt: "https://youtu.be/6bXE8ldC2DA?si=uPqkSnza3at6mbNq" },
      { titre: "SimCity", jaquette: "jaquettes/jeux/simcity.jpg", plateformes: "Super Nintendo", morceau: "Village", auteur: "Soyo Oka", yt: "https://youtu.be/dVKg8KdMT1c?si=ol_mP6A3JNpVy3Tv" },
      { titre: "Street Fighter II", jaquette: "jaquettes/jeux/street-fighter-ii.jpg", plateformes: "Arcade, Super Nintendo", morceau: "Guile's Theme", auteur: "Yoko Shimomura, Isao Abe", yt: "https://youtu.be/FEdbR0jnfvQ?si=uAzydbNRTkT18avw" },
      { titre: "Fatal Fury", jaquette: "jaquettes/jeux/fatal-fury.jpg", plateformes: "Arcade (Neo Geo), Super Nintendo", morceau: "Thème titre", auteur: "SNK", yt: "https://youtu.be/xwBTJTR7Z_g?si=vcLBTIrmfQbeQqqt" }
    ],
    1992: [
      { titre: "Super Mario Kart", jaquette: "jaquettes/jeux/super-mario-kart.jpg", plateformes: "Super Nintendo", morceau: "Mario Circuit", auteur: "Soyo Oka", yt: "https://youtu.be/0cWb4DN44WU?si=l0L5SvRHdAV2t1zK" },
      { titre: "Final Fantasy V", jaquette: "jaquettes/jeux/final-fantasy-v.jpg", plateformes: "Super Nintendo", morceau: "Clash on the Big Bridge", auteur: "Nobuo Uematsu", yt: "https://youtu.be/jH-Pddk-_4w?si=tNLtPL4eoqkKGjG5&t=27" },
      { titre: "Streets of Rage 2", jaquette: "jaquettes/jeux/streets-of-rage-2.jpg", plateformes: "Mega Drive", morceau: "Go Straight", auteur: "Yuzo Koshiro", yt: "https://youtu.be/KC-B3Q0cRrY?si=iVxtlQ5plIe_zbdl" },
      { titre: "Sonic the Hedgehog 2", jaquette: "jaquettes/jeux/sonic-the-hedgehog-2.jpg", plateformes: "Mega Drive", morceau: "Emerald Hill Zone", auteur: "Masato Nakamura", yt: "https://youtu.be/LWdhufzxQRA?si=B-EWYOc7FW4GyF4o" },
      { titre: "Super Mario Land 2: 6 Golden Coins", jaquette: "jaquettes/jeux/super-mario-land-2-6-golden-coins.jpg", plateformes: "Game Boy", morceau: "Overworld Theme", auteur: "Kazumi Totaka", yt: "https://youtu.be/IbB3gOdxNFs?si=QRwDcYCBfr_iC_PB" },
      { titre: "Dune", jaquette: "jaquettes/jeux/dune.jpg", plateformes: "PC, Amiga", morceau: "Introduction", auteur: "Stéphane Picq", yt: "https://youtu.be/Ydc5gq5dhwQ?si=zzIFx2TgNF-QxbCe" },
      { titre: "Contra III: The Alien Wars", jaquette: "jaquettes/jeux/contra-iii-the-alien-wars.jpg", plateformes: "Super Nintendo", morceau: "The Streets of Neo City (Stage 1)", auteur: "Konami", yt: "https://youtu.be/ylQJ_B-CEsg?si=PGEBpx4_xrNo5S0v" },
      { titre: "Mario Paint", jaquette: "jaquettes/jeux/mario-paint.jpg", plateformes: "Super Nintendo", morceau: "Thème principal", auteur: "Hirokazu Tanaka", yt: "https://youtu.be/0GdapZ1FZhI?si=rHVlzTj4dYjTQX1m" }
    ],
    1993: [
      { titre: "Secret of Mana", jaquette: "jaquettes/jeux/secret-of-mana.jpg", plateformes: "Super Nintendo", morceau: "Into the Thick of It", auteur: "Hiroki Kikuta", yt: "https://youtu.be/s43WBG8mQCg?si=FLHHuUeMkgbzRV-_" },
      { titre: "Link's Awakening", jaquette: "jaquettes/jeux/link-s-awakening.jpg", plateformes: "Game Boy", morceau: "Tal Tal Heights", auteur: "Minako Hamano, Kozue Ishikawa", yt: "https://youtu.be/0o0MR9ZsCtQ?si=sFoXPo9634voJz0h" },
      { titre: "Doom", jaquette: "jaquettes/jeux/doom.jpg", plateformes: "PC", morceau: "At Doom's Gate", auteur: "Bobby Prince", yt: "https://youtu.be/BSsfjHCFosw?si=sqcFioMw6Yur-6TS" },
      { titre: "Star Fox", jaquette: "jaquettes/jeux/star-fox.jpg", plateformes: "Super Nintendo", morceau: "Corneria", auteur: "Hajime Hirasawa", yt: "https://youtu.be/HMvkkqxs8m0?si=59lDEUxVX8EXXYyQ" },
      { titre: "Mega Man X", jaquette: "jaquettes/jeux/mega-man-x.jpg", plateformes: "Super Nintendo", morceau: "Central Highway (Opening Stage)", auteur: "Capcom", yt: "https://youtu.be/8F2jf0NRl2Y?si=avLCtN5xVYOtNM5F" },
      { titre: "Ridge Racer", jaquette: "jaquettes/jeux/ridge-racer.jpg", plateformes: "Arcade, PlayStation", morceau: "Ridge Racer", auteur: "Shinji Hosoe", yt: "https://youtu.be/kMTPYVWnTTU?si=ljnl_yIi7YTaq-WW" },
      { titre: "Super Bomberman", jaquette: "jaquettes/jeux/super-bomberman.jpg", plateformes: "Super Nintendo", morceau: "World 1", auteur: "Jun Chikuma", yt: "https://youtu.be/lrtGrjqLZ2o?si=Rpa9mcgC6hkZEO3X" },
      { titre: "Myst", jaquette: "jaquettes/jeux/myst.jpg", plateformes: "Mac, PC", morceau: "Thème principal", auteur: "Robyn Miller", yt: "https://youtu.be/hS3HVYHOSis?si=sQ6fMFhP44Nq0Pi0" }
    ],
    1994: [
      { titre: "Final Fantasy VI", jaquette: "jaquettes/jeux/final-fantasy-vi.jpg", plateformes: "Super Nintendo", morceau: "Dancing Mad", auteur: "Nobuo Uematsu", yt: "https://youtu.be/g6UgxJtHIVY?si=hAOAGEmCeOgigYnA&t=730" },
      { titre: "Sonic & Knuckles", jaquette: "jaquettes/jeux/sonic-knuckles.jpg", plateformes: "Mega Drive", morceau: "Mushroom Hill Zone", auteur: "Sega", yt: "https://youtu.be/YF99oeiaznk?si=gYhcZJ232AKy9qNG" },
      { titre: "Doom II", jaquette: "jaquettes/jeux/doom-ii.jpg", plateformes: "PC", morceau: "Running from Evil", auteur: "Bobby Prince", yt: "https://youtu.be/wie-mumpbaA?si=waER5AYPHB4vHCNs&t=14" },
      { titre: "Final Fantasy VI", jaquette: "jaquettes/jeux/final-fantasy-vi.jpg", plateformes: "Super Nintendo", morceau: "Terra's Theme", auteur: "Nobuo Uematsu", yt: "https://youtu.be/ObccgHQdos0?si=6Z6Z0pL_UyuL9gYd&t=6" },
      { titre: "Earthworm Jim", jaquette: "jaquettes/jeux/earthworm-jim.jpg", plateformes: "Mega Drive, Super Nintendo", morceau: "New Junk City", auteur: "Tommy Tallarico", yt: "https://youtu.be/KAnqzb9RSh8?si=iWHdo_An1WgF62Wj&t=70" },
      { titre: "Killer Instinct", jaquette: "jaquettes/jeux/killer-instinct.jpg", plateformes: "Arcade, Super Nintendo", morceau: "The Instinct", auteur: "Robin Beanland, Graeme Norgate", yt: "https://youtu.be/80sEbTBKTs4?si=Kcuqh5EMe1RVKieI&t=16" },
      { titre: "Final Fantasy VI", jaquette: "jaquettes/jeux/final-fantasy-vi.jpg", plateformes: "Super Nintendo", morceau: "Overture", auteur: "Nobuo Uematsu", yt: "https://youtu.be/hfwJQoVj5Dc?si=yPG-3u7qbaSCJ1r7" },
      { titre: "The King of Fighters '94", jaquette: "jaquettes/jeux/the-king-of-fighters-94.jpg", plateformes: "Arcade (Neo Geo)", morceau: "Esaka", auteur: "SNK", yt: "https://youtu.be/sHyQnGsRouM?si=sQxNs86ApWXMT78B&t=12" }
    ],
    1995: [
      { titre: "Chrono Trigger", jaquette: "jaquettes/jeux/chrono-trigger.jpg", plateformes: "Super Nintendo", morceau: "Chrono Trigger (thème principal)", auteur: "Yasunori Mitsuda", yt: "https://youtu.be/-1LDIPBWjtU?si=qor_JTJZ-SjMOk5I" },
      { titre: "Donkey Kong Country 2", jaquette: "jaquettes/jeux/donkey-kong-country-2.jpg", plateformes: "Super Nintendo", morceau: "Snakey Chantey", auteur: "David Wise", yt: "https://youtu.be/Mr2cFY_3PT0?si=zGSs64VlTSplFPZV" },
      { titre: "Yoshi's Island", jaquette: "jaquettes/jeux/yoshi-s-island.jpg", plateformes: "Super Nintendo", morceau: "Overworld", auteur: "Koji Kondo", yt: "https://youtu.be/T43D0M8kHFw?si=cEcygVK5tK_52iBw" },
      { titre: "Command & Conquer", jaquette: "jaquettes/jeux/command-conquer.jpg", plateformes: "PC", morceau: "Mechanical Man", auteur: "Frank Klepacki", yt: "https://youtu.be/iGuuOdD6iY4?si=14fHiXI9f4HNp51D" },
      { titre: "Wipeout", jaquette: "jaquettes/jeux/wipeout.jpg", plateformes: "PlayStation", morceau: "Cairodrome", auteur: "CoLD SToRAGE", yt: "https://youtu.be/dUQxO8ZFU9g?si=Jy5WQ2yelvoiSs5Z" },
      { titre: "Warcraft II: Tides of Darkness", jaquette: "jaquettes/jeux/warcraft-ii-tides-of-darkness.jpg", plateformes: "PC", morceau: "Human Battle", auteur: "Glenn Stafford", yt: "https://youtu.be/-l4vKHgK2rY?si=sybERHclKfXFCcYY&t=9" },
      { titre: "Comix Zone", jaquette: "jaquettes/jeux/comix-zone.jpg", plateformes: "Mega Drive", morceau: "Episode 1, Page 1", auteur: "Howard Drossin", yt: "https://youtu.be/L1R1o_ygwuU?si=KgdApw4NO47QCoVN" },
      { titre: "Full Throttle", jaquette: "jaquettes/jeux/full-throttle.jpg", plateformes: "PC", morceau: "⚠ Legacy", auteur: "The Gone Jackals", yt: "https://youtu.be/doP8gF2rais?si=Lq2MNFGXKVrlMZxu" }
    ],
    1996: [
      { titre: "Super Mario 64", jaquette: "jaquettes/jeux/super-mario-64.jpg", plateformes: "Nintendo 64", morceau: "Bob-omb Battlefield", auteur: "Koji Kondo", yt: "https://youtu.be/bmP3UHXYi28?si=Msd_bC6IsPHT_xSk" },
      { titre: "Pokémon Rouge / Bleu", jaquette: "jaquettes/jeux/pokemon-rouge-bleu.webp", plateformes: "Game Boy", morceau: "Opening", auteur: "Junichi Masuda", yt: "https://youtu.be/NdJQopRuH1E?si=TKr06sEUpEcI2MVZ&t=13" },
      { titre: "Crash Bandicoot", jaquette: "jaquettes/jeux/crash-bandicoot.jpg", plateformes: "PlayStation", morceau: "N. Sanity Beach", auteur: "Josh Mancell", yt: "https://youtu.be/QkDTozO19-U?si=8xn4uWIG2xUER1fd&t=10" },
      { titre: "Tomb Raider", jaquette: "jaquettes/jeux/tomb-raider.jpg", plateformes: "PlayStation, Saturn, PC", morceau: "Thème principal", auteur: "Nathan McCree", yt: "https://youtu.be/kyCk2mifktI?si=_htqH6eonlaTI9D9" },
      { titre: "Super Mario RPG", jaquette: "jaquettes/jeux/super-mario-rpg.jpg", plateformes: "Super Nintendo", morceau: "Beware the Forest's Mushrooms", auteur: "Yoko Shimomura", yt: "https://youtu.be/vkailb3xcTI?si=-kthPq8tJdl-dzsC" },
      { titre: "Command & Conquer: Red Alert", jaquette: "jaquettes/jeux/command-conquer-red-alert.jpg", plateformes: "PC, PlayStation", morceau: "Hell March", auteur: "Frank Klepacki", yt: "https://youtu.be/e3YzmjmAGoI?si=K7Os1L71pNQ0Jqay" },
      { titre: "Duke Nukem 3D", jaquette: "jaquettes/jeux/duke-nukem-3d.jpg", plateformes: "PC", morceau: "Grabbag", auteur: "Lee Jackson", yt: "https://youtu.be/uQHYL-PAjP4?si=ibU_TiKTQxUnCSTB" },
      { titre: "Star Ocean", jaquette: "jaquettes/jeux/star-ocean.jpg", plateformes: "Super Nintendo", morceau: "For Achieve", auteur: "Motoi Sakuraba", yt: "https://youtu.be/uzO0EzqFKb8?si=xX9PYigU93Nn_UWE" }
    ],
    1997: [
      { titre: "Final Fantasy VII", jaquette: "jaquettes/jeux/final-fantasy-vii.jpg", plateformes: "PlayStation, PC", morceau: "One-Winged Angel", auteur: "Nobuo Uematsu", yt: "https://youtu.be/IYMTzLxGv3M?si=UUvELEyucLmJKaeO" },
      { titre: "Final Fantasy VII", jaquette: "jaquettes/jeux/final-fantasy-vii.jpg", plateformes: "PlayStation, PC", morceau: "Let the Battles Begin! (Fighting)", auteur: "Nobuo Uematsu", yt: "https://youtu.be/DEXGm8IcC8g?si=qctGVaTxr3YO2kty" },
      { titre: "Final Fantasy VII", jaquette: "jaquettes/jeux/final-fantasy-vii.jpg", plateformes: "PlayStation, PC", morceau: "Still More Fighting", auteur: "Nobuo Uematsu", yt: "https://youtu.be/hDlemKL8QLY?si=3A9iod9OJmgtmcXe" },
      { titre: "Tekken 3", jaquette: "jaquettes/jeux/tekken-3.jpg", plateformes: "Arcade, PlayStation", morceau: "Opening", auteur: "Namco", yt: "https://youtu.be/Dpf_rm9fpzE?si=1YF3WYZjHsDTSbTG&t=26" },
      { titre: "Total Annihilation", jaquette: "jaquettes/jeux/total-annihilation.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Jeremy Soule", yt: "https://youtu.be/C_TX3JiInRU?si=DTRlX0U_bL9rQ6km" },
      { titre: "Quake II", jaquette: "jaquettes/jeux/quake-ii.jpg", plateformes: "PC", morceau: "Operation Overlord", auteur: "Sonic Mayhem", yt: "https://youtu.be/3_ao-N_Fcl4?si=ddo3DaebRv0UdPDa" },
      { titre: "Final Fantasy VII", jaquette: "jaquettes/jeux/final-fantasy-vii.jpg", plateformes: "PlayStation, PC", morceau: "Main Theme of Final Fantasy VII", auteur: "Nobuo Uematsu", yt: "https://youtu.be/kcnmFqdrFuc?si=1QzPpHFNPbxTYi02" },
      { titre: "Final Fantasy VII", jaquette: "jaquettes/jeux/final-fantasy-vii.jpg", plateformes: "PlayStation, PC", morceau: "Aerith's Theme", auteur: "Nobuo Uematsu", yt: "https://youtu.be/tvxOd2W2xCI?si=RNdxauld-eGVjgPU" }
    ],
    1998: [
      { titre: "The Legend of Zelda: Ocarina of Time", jaquette: "jaquettes/jeux/the-legend-of-zelda-ocarina-of-time.jpg", plateformes: "Nintendo 64", morceau: "Lost Woods", auteur: "Koji Kondo", yt: "https://youtu.be/V9so9y-8Dgk?si=KSoSyf2NVsSEXzQO" },
      { titre: "Metal Gear Solid", jaquette: "jaquettes/jeux/metal-gear-solid.jpg", plateformes: "PlayStation", morceau: "Main Theme", auteur: "TAPPY", yt: "https://youtu.be/EzzJ9Z2sF5Y?si=h1rkSUqmPnLQgEme" },
      { titre: "StarCraft", jaquette: "jaquettes/jeux/starcraft.jpg", plateformes: "PC", morceau: "Terran Theme 1", auteur: "Glenn Stafford, Derek Duke, Jason Hayes", yt: "https://youtu.be/mD4GbGmvNRc?si=qi2qAA1so1HlvPsx&t=35" },
      { titre: "Grim Fandango", jaquette: "jaquettes/jeux/grim-fandango.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Peter McConnell", yt: "https://youtu.be/-LcUFq47Kmk?si=L-mD9tFjjRRQqkeP" },
      { titre: "Parasite Eve", jaquette: "jaquettes/jeux/parasite-eve.jpg", plateformes: "PlayStation", morceau: "Primal Eyes", auteur: "Yoko Shimomura", yt: "https://youtu.be/Y9_azx0wqVw?si=zNzEQdBkkF9dpAPO&t=9" },
      { titre: "F-Zero X", jaquette: "jaquettes/jeux/f-zero-x.jpg", plateformes: "Nintendo 64", morceau: "Dream Chaser", auteur: "Taro Bando, Hajime Wakai", yt: "https://youtu.be/3L5EpdtE9Ys" },
      { titre: "Half-Life", jaquette: "jaquettes/jeux/half-life.jpg", plateformes: "PC", morceau: "Nuclear Mission Jam", auteur: "Kelly Bailey", yt: "https://youtu.be/0iXfWWrwrlQ?si=OKq3iE4gM_Y1T0H5" },
      { titre: "Baldur's Gate", jaquette: "jaquettes/jeux/baldur-s-gate.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Michael Hoenig", yt: "https://youtu.be/3lkvGzSU-Uc?si=5z6ZINxJ0uBStYRh" }
    ],
    1999: [
      { titre: "Final Fantasy VIII", jaquette: "jaquettes/jeux/final-fantasy-viii.jpg", plateformes: "PlayStation, PC", morceau: "The Man with the Machine Gun", auteur: "Nobuo Uematsu", yt: "https://youtu.be/KMm7kayDeTU?si=ujPgKmqrjs-1L_0K" },
      { titre: "Chrono Cross", jaquette: "jaquettes/jeux/chrono-cross.jpg", plateformes: "PlayStation", morceau: "Scars of Time", auteur: "Yasunori Mitsuda", yt: "https://youtu.be/180sjeAMKPE?si=MYsGLIQi2ohdpnD5" },
      { titre: "Super Smash Bros.", jaquette: "jaquettes/jeux/super-smash-bros.jpg", plateformes: "Nintendo 64", morceau: "Intro", auteur: "Hirokazu Ando", yt: "https://youtu.be/5jZovQ9wTko?si=6OUpUcnQExGM-PEo&t=20" },
      { titre: "Unreal Tournament", jaquette: "jaquettes/jeux/unreal-tournament.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Alexander Brandon, Michiel van den Bos", yt: "https://youtu.be/bX5CpBfTg4o?si=eOOscHc6KAqSLLRV" },
      { titre: "Medal of Honor", jaquette: "jaquettes/jeux/medal-of-honor.jpg", plateformes: "PlayStation", morceau: "Thème principal", auteur: "Michael Giacchino", yt: "https://youtu.be/9NoXcbXCNKM?si=-TJzPqu1yWhfMpKf&t=47" },
      { titre: "Rayman 2: The Great Escape", jaquette: "jaquettes/jeux/rayman-2-the-great-escape.jpg", plateformes: "Nintendo 64, PC, Dreamcast, PlayStation", morceau: "The Woods of Light", auteur: "Éric Chevalier", yt: "https://youtu.be/9-jGmCHsOgU?si=o-Vc2Kkffn7xMUKA&t=29" },
      { titre: "Driver", jaquette: "jaquettes/jeux/driver.jpg", plateformes: "PlayStation, PC", morceau: "Thème principal", auteur: "Allister Brimble", yt: "https://youtu.be/pE1gTYd9EDc?si=yDS3IK8f0_FOqTix" },
      { titre: "Age of Empires II", jaquette: "jaquettes/jeux/age-of-empires-ii.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Stephen Rippy", yt: "https://youtu.be/OSuba0LSkwQ?si=b4fc8FDyXLQGF612" }
    ],
    2000: [
      { titre: "Final Fantasy IX", jaquette: "jaquettes/jeux/final-fantasy-ix.jpg", plateformes: "PlayStation", morceau: "Vamo' alla Flamenco", auteur: "Nobuo Uematsu", yt: "https://youtu.be/RAxmjZVb_HQ?si=lgIbb8msb-s5t7LD&t=15" },
      { titre: "Deus Ex", jaquette: "jaquettes/jeux/deus-ex.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Alexander Brandon", yt: "https://youtu.be/Rm9PJNF3sE0?si=ZGUw3tc5BRXUuCI9&t=25" },
      { titre: "Final Fantasy IX", jaquette: "jaquettes/jeux/final-fantasy-ix.jpg", plateformes: "PlayStation", morceau: "A Place to Call Home", auteur: "Nobuo Uematsu", yt: "https://youtu.be/-l5lsmIsxFI?si=nOb-fS7LwTRSmsPN" },
      { titre: "Final Fantasy IX", jaquette: "jaquettes/jeux/final-fantasy-ix.jpg", plateformes: "PlayStation", morceau: "Festival of the Hunt", auteur: "Nobuo Uematsu", yt: "https://youtu.be/TnmbGIt1cw8?si=7cEhkiO0gUAbUGMB" },
      { titre: "Les Sims", jaquette: "jaquettes/jeux/les-sims.jpg", plateformes: "PC", morceau: "Buy Mode 1", auteur: "Jerry Martin", yt: "https://youtu.be/399YneFTwh0?si=UijNsOWAUbf5Afx0&t=12" },
      { titre: "Final Fantasy IX", jaquette: "jaquettes/jeux/final-fantasy-ix.jpg", plateformes: "PlayStation", morceau: "Not Alone", auteur: "Nobuo Uematsu", yt: "https://youtu.be/5Gw5NClKztU?si=3-o4zJhTcCccURw2&t=14" },
      { titre: "Hitman: Codename 47", jaquette: "jaquettes/jeux/hitman-codename-47.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Jesper Kyd", yt: "https://youtu.be/BwfDOxBrLIQ?si=iWf5JneCo-BHn3QI&t=74" },
      { titre: "Final Fantasy IX", jaquette: "jaquettes/jeux/final-fantasy-ix.jpg", plateformes: "PlayStation", morceau: "Something to Protect", auteur: "Nobuo Uematsu", yt: "https://youtu.be/M2bCKPkw3k0?si=P7DgzSdHM-7tYnNJ&t=5" }
    ],
    2001: [
      { titre: "Super Smash Bros. Melee", jaquette: "jaquettes/jeux/super-smash-bros-melee.jpg", plateformes: "GameCube", morceau: "Menu 1", auteur: "Hirokazu Ando", yt: "https://youtu.be/ifa_OexXEAk?si=zQ-4u1dP--yf8DgP" },
      { titre: "Final Fantasy X", jaquette: "jaquettes/jeux/final-fantasy-x.jpg", plateformes: "PlayStation 2", morceau: "Battle Theme", auteur: "Nobuo Uematsu", yt: "https://youtu.be/0yuV3H-LPQw?si=6AR9JV4sfkvubeLn" },
      { titre: "Grand Theft Auto III", jaquette: "jaquettes/jeux/grand-theft-auto-iii.jpg", plateformes: "PlayStation 2", morceau: "Thème principal", auteur: "Craig Conner", yt: "https://youtu.be/h1ydtIHxHfM?si=wxuIybONJvvW8-Uq&t=20" },
      { titre: "Final Fantasy X", jaquette: "jaquettes/jeux/final-fantasy-x.jpg", plateformes: "PlayStation 2", morceau: "Suteki da ne", auteur: "Nobuo Uematsu", yt: "https://youtu.be/Ze6w1sLvymM?si=yCIdWeX33kgYR-S9&t=41" },
      { titre: "Max Payne", jaquette: "jaquettes/jeux/max-payne.jpg", plateformes: "PC, PlayStation 2, Xbox", morceau: "Thème principal", auteur: "Kärtsy Hatakka, Kimmo Kajasto", yt: "https://youtu.be/Cv0y0On8ZGQ?si=LD2fua6H5lLmEVtF&t=6" },
      { titre: "Final Fantasy X", jaquette: "jaquettes/jeux/final-fantasy-x.jpg", plateformes: "PlayStation 2", morceau: "To Zanarkand", auteur: "Nobuo Uematsu", yt: "https://youtu.be/QQq0zv_JXEk?si=ISfkCSQ_nsgaKnbt" },
      { titre: "Phoenix Wright: Ace Attorney", jaquette: "jaquettes/jeux/phoenix-wright-ace-attorney.jpg", plateformes: "Game Boy Advance", morceau: "Pressing Pursuit ~ Cornered", auteur: "Masakazu Sugimori", yt: "https://youtu.be/UxnvGDK0WGM?si=fu255LL3PSg-q7Gt" },
      { titre: "Final Fantasy X", jaquette: "jaquettes/jeux/final-fantasy-x.jpg", plateformes: "PlayStation 2", morceau: "Hymn - Ifrit", auteur: "Nobuo Uematsu", yt: "https://youtu.be/4Q_d6I8cu40?si=4EgVGDsh5a0ptB56" }
    ],
    2002: [
      { titre: "The Legend of Zelda: The Wind Waker", jaquette: "jaquettes/jeux/the-legend-of-zelda-the-wind-waker.jpg", plateformes: "GameCube", morceau: "The Great Sea", auteur: "Kenta Nagata, Hajime Wakai, Toru Minegishi, Koji Kondo", yt: "https://youtu.be/xV9_iMpXv-U?si=-G4MTUhYQhEbTR6H" },
      { titre: "Super Mario Sunshine", jaquette: "jaquettes/jeux/super-mario-sunshine.jpg", plateformes: "GameCube", morceau: "Delfino Plaza", auteur: "Koji Kondo, Shinobu Tanaka", yt: "https://youtu.be/uVCAnYTkyIo?si=B7J454GwpenR7bFj" },
      { titre: "Age of Mythology", jaquette: "jaquettes/jeux/age-of-mythology.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Stephen Rippy, Kevin McMullan", yt: "https://youtu.be/5LwZ6AOUvHo?si=YNVRQhlsN0StZY9k" },
      { titre: "Warcraft III: Reign of Chaos", jaquette: "jaquettes/jeux/warcraft-iii-reign-of-chaos.jpg", plateformes: "PC", morceau: "Human 1", auteur: "Blizzard", yt: "https://youtu.be/VDkFTCMOhkM?si=4fcCVRPEbyhkt8mt&t=236" },
      { titre: "Pokémon Rubis / Saphir", jaquette: "jaquettes/jeux/pokemon-rubis-saphir.jpg", plateformes: "Game Boy Advance", morceau: "Opening", auteur: "Junichi Masuda, Go Ichinose, Morikazu Aoki", yt: "https://youtu.be/ctANMDbgnIM?si=J1ja0u8Lr9eL93ft&t=61" },
      { titre: "Hitman 2: Silent Assassin", jaquette: "jaquettes/jeux/hitman-2-silent-assassin.jpg", plateformes: "PC, PlayStation 2, Xbox", morceau: "Thème principal", auteur: "Jesper Kyd", yt: "https://youtu.be/ghXl6fGjSNc?si=y118kYFn7yXaGeEk&t=42" },
      { titre: "Final Fantasy XI", jaquette: "jaquettes/jeux/final-fantasy-xi.jpg", plateformes: "PlayStation 2, PC", morceau: "Ronfaure", auteur: "Nobuo Uematsu", yt: "https://youtu.be/kNaOpYzKM68?si=5EauyXwEM-adZlMq&t=5" },
      { titre: "Grand Theft Auto: Vice City", jaquette: "jaquettes/jeux/grand-theft-auto-vice-city.jpg", plateformes: "PlayStation 2", morceau: "Thème principal", auteur: "Rockstar", yt: "https://youtu.be/F2_pg8xd1To?si=wr295cQ00X7lQgRE&t=18" }
    ],
    2003: [
      { titre: "Star Wars: Knights of the Old Republic", jaquette: "jaquettes/jeux/star-wars-knights-of-the-old-republic.jpg", plateformes: "Xbox, PC", morceau: "Thème principal", auteur: "Jeremy Soule", yt: "https://youtu.be/jSKvMyruPTA?si=F2qorbDQmc2L4Oqp" },
      { titre: "Prince of Persia: Les Sables du Temps", jaquette: "jaquettes/jeux/prince-of-persia-les-sables-du-temps.jpg", plateformes: "PlayStation 2, GameCube, Xbox, PC", morceau: "Welcome to Persia", auteur: "Stuart Chatwood", yt: "https://youtu.be/jYPh-T8S35g?si=7fcNccCqmwIM7yfl" },
      { titre: "Beyond Good & Evil", jaquette: "jaquettes/jeux/beyond-good-evil.jpg", plateformes: "PlayStation 2, GameCube, Xbox, PC", morceau: "Home Sweet Home", auteur: "Christophe Héral", yt: "https://youtu.be/jTdcJWDNsao?si=Vg0S09uazWQa4MYo&t=6" },
      { titre: "Final Fantasy X-2", jaquette: "jaquettes/jeux/final-fantasy-x-2.jpg", plateformes: "PlayStation 2", morceau: "Real Emotion", auteur: "Kumi Koda", yt: "https://youtu.be/8QPiFhWVRDk?si=4mSj-WyrDrcBzYDH" },
      { titre: "Mario Kart: Double Dash!!", jaquette: "jaquettes/jeux/mario-kart-double-dash.jpg", plateformes: "GameCube", morceau: "Baby Park", auteur: "Shinobu Tanaka", yt: "https://youtu.be/fmnlHkcLcl0?si=P_umg8F_sz4Va36W" },
      { titre: "Fire Emblem: The Blazing Blade", jaquette: "jaquettes/jeux/fire-emblem-the-blazing-blade.jpg", plateformes: "Game Boy Advance", morceau: "Together We Ride", auteur: "Yuka Tsujiyoko", yt: "https://youtu.be/yERQqvP0598?si=rgfnmBdexIs96iWA" },
      { titre: "Command & Conquer: Generals", jaquette: "jaquettes/jeux/command-conquer-generals.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Bill Brown", yt: "https://youtu.be/D8emyoFwjjU?si=2cp38NDSMWyhYJsi&t=29" },
      { titre: "Final Fantasy Tactics Advance", jaquette: "jaquettes/jeux/final-fantasy-tactics-advance.jpg", plateformes: "Game Boy Advance", morceau: "Thème principal", auteur: "Hitoshi Sakimoto", yt: "https://youtu.be/IQbONgHC3bg?si=M2-RXKKs8Fon3G83&t=15" }
    ],
    2004: [
      { titre: "World of Warcraft", jaquette: "jaquettes/jeux/world-of-warcraft.jpg", plateformes: "PC", morceau: "Legends of Azeroth", auteur: "Jason Hayes, Tracy W. Bush, Derek Duke, Glenn Stafford", yt: "https://youtu.be/bXQLPZ8nHfI?si=AYERKA-fQW7ngcW9" },
      { titre: "Metal Gear Solid 3: Snake Eater", jaquette: "jaquettes/jeux/metal-gear-solid-3-snake-eater.jpg", plateformes: "PlayStation 2", morceau: "Snake Eater", auteur: "Norihiko Hibino (chant : Cynthia Harrell)", yt: "https://youtu.be/m2OR_JaXDaM" },
      { titre: "Grand Theft Auto: San Andreas", jaquette: "jaquettes/jeux/grand-theft-auto-san-andreas.jpg", plateformes: "PlayStation 2", morceau: "Thème principal", auteur: "Michael Hunter", yt: "https://youtu.be/7qfbi3HACV8?si=RnzAAeV_oW8z5_OC&t=9" },
      { titre: "Monster Hunter", jaquette: "jaquettes/jeux/monster-hunter.jpg", plateformes: "PlayStation 2", morceau: "Proof of a Hero", auteur: "Masato Kohda", yt: "https://youtu.be/p1fEV6QbCww?si=S3jQxjRP9BTIPe-p&t=41" },
      { titre: "Tekken 5", jaquette: "jaquettes/jeux/tekken-5.jpg", plateformes: "Arcade, PlayStation 2", morceau: "Moonlit Wilderness", auteur: "Namco", yt: "https://youtu.be/n5M6Q0YErak?si=6s1kiZQG3ElFUyoz" },
      { titre: "Doom 3", jaquette: "jaquettes/jeux/doom-3.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Tweaker (Chris Vrenna, Clint Walsh)", yt: "https://youtu.be/SzI7DLR0DPU?si=qst1_7FChH0QXCTe&t=45" },
      { titre: "Rome: Total War", jaquette: "jaquettes/jeux/rome-total-war.jpg", plateformes: "PC", morceau: "Warrior March", auteur: "Jeff van Dyck", yt: "https://youtu.be/sskkes_4Fdc?si=0f9p0XVRjiMhSPfO&t=84" },
      { titre: "Killzone", jaquette: "jaquettes/jeux/killzone.jpg", plateformes: "PlayStation 2", morceau: "Helghast March", auteur: "Joris de Man", yt: "https://youtu.be/afcIFAhsgc0?si=Z5PEcKXtfLf-tsSj&t=54" }
    ],
    2005: [
      { titre: "Shadow of the Colossus", jaquette: "jaquettes/jeux/shadow-of-the-colossus.jpg", plateformes: "PlayStation 2", morceau: "Revived Power", auteur: "Kow Otani", yt: "https://youtu.be/iUjkBRKg2q0?si=ZAI02YATHm-oS6AX" },
      { titre: "Kingdom Hearts II", jaquette: "jaquettes/jeux/kingdom-hearts-ii.jpg", plateformes: "PlayStation 2", morceau: "The 13th Struggle", auteur: "Yoko Shimomura", yt: "https://youtu.be/dAAnOQxL5HI?si=lZA8xAeElHMlp-VW" },
      { titre: "Civilization IV", jaquette: "jaquettes/jeux/civilization-iv.jpg", plateformes: "PC", morceau: "Baba Yetu", auteur: "Christopher Tin", yt: "https://youtu.be/5e0Qelqp-Cc?si=aw5cIYBBki_C54Ct&t=24" },
      { titre: "Mario Kart DS", jaquette: "jaquettes/jeux/mario-kart-ds.jpg", plateformes: "Nintendo DS", morceau: "Thème titre", auteur: "Shinobu Tanaka", yt: "https://youtu.be/zIAZNPc9Nuc?si=lf9QRLfO_xTfV3lW&t=4" },
      { titre: "Guild Wars", jaquette: "jaquettes/jeux/guild-wars.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Jeremy Soule", yt: "https://youtu.be/FtFX_c3cOFc?si=DWi5_k0TSvFNWXae" },
      { titre: "Castlevania: Dawn of Sorrow", jaquette: "jaquettes/jeux/castlevania-dawn-of-sorrow.jpg", plateformes: "Nintendo DS", morceau: "Demon Castle Pinnacle", auteur: "Michiru Yamane", yt: "https://youtu.be/h97kt9kKRes?si=Xyh4rkzLmqIT8a9t" },
      { titre: "Tales of the Abyss", jaquette: "jaquettes/jeux/tales-of-the-abyss.jpg", plateformes: "PlayStation 2", morceau: "Karma", auteur: "Bump of Chicken", yt: "https://youtu.be/xr5ERcVtcZU?si=cPXoNscuTEWJcZ58" },
      { titre: "Dragon Ball Z: Budokai Tenkaichi", jaquette: "jaquettes/jeux/dragon-ball-z-budokai-tenkaichi.jpg", plateformes: "PlayStation 2", morceau: "Opening", auteur: "Kenji Yamamoto", yt: "https://youtu.be/FPEfeBUudNA?si=kZq1nzqb4-uIpnht" }
    ],
    2006: [
      { titre: "The Legend of Zelda: Twilight Princess", jaquette: "jaquettes/jeux/the-legend-of-zelda-twilight-princess.jpg", plateformes: "GameCube, Wii", morceau: "Hyrule Field", auteur: "Toru Minegishi, Asuka Ohta, Koji Kondo", yt: "https://youtu.be/t6JgG__XbRA?si=IZ6inWrJEch-gGKH" },
      { titre: "Final Fantasy XII", jaquette: "jaquettes/jeux/final-fantasy-xii.png", plateformes: "PlayStation 2", morceau: "The Dalmasca Eastersand", auteur: "Hitoshi Sakimoto", yt: "https://youtu.be/GjJwIACkaPc?si=TCdBWR28S5uKc_hO" },
      { titre: "New Super Mario Bros.", jaquette: "jaquettes/jeux/new-super-mario-bros.jpg", plateformes: "Nintendo DS", morceau: "Overworld Theme", auteur: "Asuka Ohta, Hajime Wakai", yt: "https://youtu.be/YOxqgLUPFHg?si=rznJk7CSGTlFO-G0" },
      { titre: "Wii Sports", jaquette: "jaquettes/jeux/wii-sports.jpg", plateformes: "Wii", morceau: "Thème titre", auteur: "Kazumi Totaka", yt: "https://youtu.be/2qvAxPqy2wA?si=dFlC3OiDQbnP7MFt" },
      { titre: "Hitman: Blood Money", jaquette: "jaquettes/jeux/hitman-blood-money.jpg", plateformes: "PC, PlayStation 2, Xbox, Xbox 360", morceau: "Thème principal", auteur: "Jesper Kyd", yt: "https://youtu.be/szRp7liBNn0?si=tJNOPA6uU-TYcQVt&t=36" },
      { titre: "Final Fantasy XII", jaquette: "jaquettes/jeux/final-fantasy-xii.png", plateformes: "PlayStation 2", morceau: "Esper Battle", auteur: "Hitoshi Sakimoto", yt: "https://youtu.be/m34qv9wFR_A?si=JHeDRuQXAiKTqVgt" },
      { titre: "Bully", jaquette: "jaquettes/jeux/bully.jpg", plateformes: "PlayStation 2", morceau: "Thème principal", auteur: "Shawn Lee", yt: "https://youtu.be/0L1ZPtElmFM?si=yPR7wCXkiGp_pa_B" },
      { titre: "Anno 1701", jaquette: "jaquettes/jeux/anno-1701.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Tilman Sillescu", yt: "https://youtu.be/ralsfhGn_GA?si=zwEHExX6KRRQNMsu" }
    ],
    2007: [
      { titre: "Halo 3", jaquette: "jaquettes/jeux/halo-3.jpg", plateformes: "Xbox 360", morceau: "One Final Effort", auteur: "Martin O'Donnell, Michael Salvatori", yt: "https://youtu.be/RugALElDJkg?si=3CPZBWSt9o8z28Vs&t=31" },
      { titre: "Portal", jaquette: "jaquettes/jeux/portal.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Still Alive", auteur: "Jonathan Coulton", yt: "https://youtu.be/Y6ljFaKRTrI?si=3ij_A5ND7ikAQ5mH&t=7" },
      { titre: "BioShock", jaquette: "jaquettes/jeux/bioshock.jpg", plateformes: "PC, Xbox 360", morceau: "Welcome to Rapture", auteur: "Garry Schyman", yt: "https://youtu.be/sEFIZh_Zscc?si=hkQeGsXjGMgUgApN" },
      { titre: "Super Mario Galaxy", jaquette: "jaquettes/jeux/super-mario-galaxy.jpg", plateformes: "Wii", morceau: "Gusty Garden Galaxy", auteur: "Mahito Yokota, Koji Kondo", yt: "https://youtu.be/1bvDHAUv2ak?si=a4Gcr9TNeXYDXzij&t=3" },
      { titre: "The Witcher", jaquette: "jaquettes/jeux/the-witcher.jpg", plateformes: "PC", morceau: "Believe", auteur: "Paweł Błaszczak, Adam Skorupa", yt: "https://youtu.be/2AdAfy1V0to?si=Q_QARZ_VVmUNNb3-" },
      { titre: "Team Fortress 2", jaquette: "jaquettes/jeux/team-fortress-2.jpg", plateformes: "PC, Xbox 360", morceau: "Thème principal", auteur: "Mike Morasky", yt: "https://youtu.be/PDM2qukzKwg?si=cSfszIXROBk8Hri-&t=6" },
      { titre: "Professeur Layton et l'Étrange Village", jaquette: "jaquettes/jeux/professeur-layton-et-l-etrange-village.jpg", plateformes: "Nintendo DS", morceau: "Professor Layton's Theme", auteur: "Tomohito Nishiura", yt: "https://youtu.be/GYlpoteRT6o?si=EQNUTW_Bo44qsmmP" },
      { titre: "Crisis Core: Final Fantasy VII", jaquette: "jaquettes/jeux/crisis-core-final-fantasy-vii.jpg", plateformes: "PSP", morceau: "The Price of Freedom", auteur: "Takeharu Ishimoto", yt: "https://youtu.be/IAIJCv9PN7w?si=6jYUQCUoHUZLYkt5" }
    ],
    2008: [
      { titre: "Metal Gear Solid 4: Guns of the Patriots", jaquette: "jaquettes/jeux/metal-gear-solid-4-guns-of-the-patriots.jpg", plateformes: "PlayStation 3", morceau: "Old Snake", auteur: "Harry Gregson-Williams", yt: "https://youtu.be/_k3n5me4Rns?si=dcoMHzyP7nfpiApV&t=83" },
      { titre: "Fallout 3", jaquette: "jaquettes/jeux/fallout-3.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Thème principal", auteur: "Inon Zur", yt: "https://youtu.be/Hl5xbFXrFU4?si=NYkQyuoNHxTkA-to&t=13" },
      { titre: "Grand Theft Auto IV", jaquette: "jaquettes/jeux/grand-theft-auto-iv.jpg", plateformes: "Xbox 360, PlayStation 3", morceau: "Soviet Connection", auteur: "Michael Hunter", yt: "https://youtu.be/93TW692tQb8?si=wpUEL6CfdB_rXBTY&t=21" },
      { titre: "Mario Kart Wii", jaquette: "jaquettes/jeux/mario-kart-wii.jpg", plateformes: "Wii", morceau: "Coconut Mall", auteur: "Asuka Ohta, Ryo Nagamatsu", yt: "https://youtu.be/cscuCIzItZQ?si=co_yhBXRLK9nHpdE&t=6" },
      { titre: "Command & Conquer: Alerte Rouge 3", jaquette: "jaquettes/jeux/command-conquer-alerte-rouge-3.jpg", plateformes: "PC, Xbox 360", morceau: "Soviet March", auteur: "James Hannigan", yt: "https://youtu.be/l_rbFhbcbT8?si=LKMWnfNxZ2PlglBf&t=20" },
      { titre: "World of Goo", jaquette: "jaquettes/jeux/world-of-goo.jpg", plateformes: "PC, Wii", morceau: "Brave Adventurers", auteur: "Kyle Gabler", yt: "https://youtu.be/Dh_qhX6ni6Y?si=6hw94nhIhpGur7LZ" },
      { titre: "Street Fighter IV", jaquette: "jaquettes/jeux/street-fighter-iv.jpg", plateformes: "Arcade, PlayStation 3, Xbox 360, PC", morceau: "Indestructible", auteur: "Exige", yt: "https://youtu.be/c6wf0mXv6NA?si=SQKGxXjaG2FlOvj0" },
      { titre: "Prince of Persia", jaquette: "jaquettes/jeux/prince-of-persia-2008.jpg", plateformes: "PlayStation 3, Xbox 360, PC", morceau: "Thème principal", auteur: "Inon Zur", yt: "https://youtu.be/g-YR4VV7ovU?si=GU4O_ddjzK2kldaX&t=10" }
    ],
    2009: [
      { titre: "Final Fantasy XIII", jaquette: "jaquettes/jeux/final-fantasy-xiii.jpg", plateformes: "PlayStation 3", morceau: "Fang's Theme", auteur: "Masashi Hamauzu", yt: "https://youtu.be/P01ce_nT1b4?si=T5p_N2Sn6I6CmnqS" },
      { titre: "Assassin's Creed II", jaquette: "jaquettes/jeux/assassin-s-creed-ii.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "Ezio's Family", auteur: "Jesper Kyd", yt: "https://youtu.be/FSVHx23ByhM?si=77C90NfoteVgtDgq&t=186" },
      { titre: "Final Fantasy XIII", jaquette: "jaquettes/jeux/final-fantasy-xiii.jpg", plateformes: "PlayStation 3", morceau: "A Struggle Against Fate", auteur: "Masashi Hamauzu", yt: "https://youtu.be/BRi2po6hVxQ?si=Hk_VLg9mFOU207yO" },
      { titre: "Demon's Souls", jaquette: "jaquettes/jeux/demon-s-souls.jpg", plateformes: "PlayStation 3", morceau: "Thème principal", auteur: "Shunsuke Kida", yt: "https://youtu.be/BnZc5FAojRs?si=FZznLrw6jSvDKKzl&t=20" },
      { titre: "Plants vs. Zombies", jaquette: "jaquettes/jeux/plants-vs-zombies.jpg", plateformes: "PC", morceau: "Graze the Roof", auteur: "Laura Shigihara", yt: "https://youtu.be/GX_RRosndQk?si=U2SDvhxEwuZIjkMx" },
      { titre: "Angry Birds", jaquette: "jaquettes/jeux/angry-birds.jpg", plateformes: "iPhone, Android, PC", morceau: "Thème principal", auteur: "Ari Pulkkinen", yt: "https://youtu.be/DehK_Y0TUbE?si=tUp6vJqPoSWiI79j" },
      { titre: "Final Fantasy XIII", jaquette: "jaquettes/jeux/final-fantasy-xiii.jpg", plateformes: "PlayStation 3", morceau: "Blinded by Light", auteur: "Masashi Hamauzu", yt: "https://youtu.be/RPtq1Bpf6q4?si=MYwnS3fjAKkasGoI" },
      { titre: "Left 4 Dead 2", jaquette: "jaquettes/jeux/left-4-dead-2.jpg", plateformes: "PC, Xbox 360", morceau: "Thème principal (Banjo of Death)", auteur: "Mike Morasky", yt: "https://youtu.be/3mGOrrXcKgU?si=Zxc_VOgN_AmxBa4J&t=9" }
    ],
    2010: [
      { titre: "Red Dead Redemption", jaquette: "jaquettes/jeux/red-dead-redemption.jpg", plateformes: "Xbox 360, PlayStation 3", morceau: "Thème principal", auteur: "Bill Elm, Woody Jackson", yt: "https://youtu.be/bNV0gXtpCfc?si=6mcpX6uqCpJyOO3x&t=21" },
      { titre: "Super Mario Galaxy 2", jaquette: "jaquettes/jeux/super-mario-galaxy-2.jpg", plateformes: "Wii", morceau: "Sky Station Galaxy", auteur: "Ryo Nagamatsu, Mahito Yokota", yt: "https://youtu.be/Y5uGrLUr_3g?si=d0X6I09xPogAFZrk&t=14" },
      { titre: "Super Meat Boy", jaquette: "jaquettes/jeux/super-meat-boy.jpg", plateformes: "Xbox 360, PC", morceau: "Forest Funk", auteur: "Danny Baranowsky", yt: "https://youtu.be/3xHttYIwocY?si=DxAmuk8mX31SUOPE&t=15" },
      { titre: "StarCraft II: Wings of Liberty", jaquette: "jaquettes/jeux/starcraft-ii-wings-of-liberty.jpg", plateformes: "PC", morceau: "Heaven's Devils", auteur: "Glenn Stafford, Derek Duke, Russell Brower", yt: "https://youtu.be/DQs1ODl8kkc?si=TPufpBeYVNIXceSa&t=81" },
      { titre: "Mass Effect 2", jaquette: "jaquettes/jeux/mass-effect-2.jpg", plateformes: "Xbox 360, PC", morceau: "Suicide Mission", auteur: "Jack Wall", yt: "https://youtu.be/VTsD2FjmLsw?si=CFdxoipHxVWx4la-&t=57" },
      { titre: "Xenoblade Chronicles", jaquette: "jaquettes/jeux/xenoblade-chronicles.jpg", plateformes: "Wii", morceau: "Gaur Plain", auteur: "ACE+", yt: "https://youtu.be/UDJtsfR51To?si=d1ZLFh43wFBCzGtW" },
      { titre: "Alan Wake", jaquette: "jaquettes/jeux/alan-wake.jpg", plateformes: "Xbox 360", morceau: "Children of the Elder God", auteur: "Old Gods of Asgard (Poets of the Fall)", yt: "https://youtu.be/7M1k1tgq87g?si=mtiH5HnwUoFXXHsU" },
      { titre: "Castlevania: Lords of Shadow", jaquette: "jaquettes/jeux/castlevania-lords-of-shadow.jpg", plateformes: "Xbox 360, PlayStation 3", morceau: "Belmont's Theme", auteur: "Óscar Araujo", yt: "https://youtu.be/Y8Uqy9L_xtk?si=yFm1qr0mjRjicXWk&t=20" }
    ],
    2011: [
      { titre: "The Elder Scrolls V: Skyrim", jaquette: "jaquettes/jeux/the-elder-scrolls-v-skyrim.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Dragonborn", auteur: "Jeremy Soule", yt: "https://youtu.be/AVy7YPNP_zI?si=1RshVwbqnbI6hlVm&t=35" },
      { titre: "Portal 2", jaquette: "jaquettes/jeux/portal-2.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Want You Gone", auteur: "Jonathan Coulton", yt: "https://youtu.be/dVVZaZ8yO6o?si=X63KQoddaTD1xGtJ" },
      { titre: "Deus Ex: Human Revolution", jaquette: "jaquettes/jeux/deus-ex-human-revolution.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Icarus", auteur: "Michael McCann", yt: "https://youtu.be/FUy87tpfNe4?si=CpRzwPWWQvn5o2yG&t=27" },
      { titre: "Batman: Arkham City", jaquette: "jaquettes/jeux/batman-arkham-city.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "Thème principal", auteur: "Nick Arundel", yt: "https://youtu.be/SXKrsJZWqK0?si=PZmHeZwGzWhOXb6P&t=46" },
      { titre: "The Binding of Isaac", jaquette: "jaquettes/jeux/the-binding-of-isaac.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Danny Baranowsky", yt: "https://youtu.be/H5mnDcZu0I0?si=ybITUXS8DxrksY83&t=9" },
      { titre: "The Witcher 2: Assassins of Kings", jaquette: "jaquettes/jeux/the-witcher-2-assassins-of-kings.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Adam Skorupa, Krzysztof Wierzynkiewicz", yt: "https://youtu.be/mHFOLqWgpEY?si=wQf9nFKd7EC82y8R&t=12" },
      { titre: "Final Fantasy Type-0", jaquette: "jaquettes/jeux/final-fantasy-type-0.jpg", plateformes: "PSP", morceau: "The Beginning of the End", auteur: "Takeharu Ishimoto", yt: "https://youtu.be/_VDA57wDiUs?si=VP8IewuEiOtdV_x-&t=199" },
      { titre: "Mario Kart 7", jaquette: "jaquettes/jeux/mario-kart-7.jpg", plateformes: "Nintendo 3DS", morceau: "Thème titre", auteur: "Nintendo", yt: "https://youtu.be/eHJrBX68KeQ?si=Ihp6B1R4bWPcgVGM" }
    ],
    2012: [
      { titre: "Mass Effect 3", jaquette: "jaquettes/jeux/mass-effect-3.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "An End, Once and For All", auteur: "Clint Mansell, Sam Hulick", yt: "https://youtu.be/x5JvbD2Zc9I?si=1UeAuY3IkHwjS8qR" },
      { titre: "Dishonored", jaquette: "jaquettes/jeux/dishonored.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Honor for All", auteur: "Daniel Licht", yt: "https://youtu.be/l7hsVkYh9Ts?si=qht1UAJusBBizNSN&t=32" },
      { titre: "Guild Wars 2", jaquette: "jaquettes/jeux/guild-wars-2.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Jeremy Soule", yt: "https://youtu.be/Gay1Cn2o4i8?si=zU5KSB2fL_6I4hOy&t=10" },
      { titre: "Fez", jaquette: "jaquettes/jeux/fez.jpg", plateformes: "Xbox 360", morceau: "Adventure", auteur: "Disasterpeace", yt: "https://youtu.be/76GnOwHorn0?si=qYfm66Gd-NX_dF0O&t=3" },
      { titre: "Fire Emblem Awakening", jaquette: "jaquettes/jeux/fire-emblem-awakening.jpg", plateformes: "Nintendo 3DS", morceau: "Id (Purpose)", auteur: "Hiroki Morishita", yt: "https://youtu.be/8XY5WxernwY?si=0PlUQZDCVRtjjh3a" },
      { titre: "Max Payne 3", jaquette: "jaquettes/jeux/max-payne-3.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "Tears", auteur: "Health", yt: "https://youtu.be/zEH_LSL4rVw?si=cdSXL0-XrHZEwVU_" },
      { titre: "Diablo III", jaquette: "jaquettes/jeux/diablo-iii.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Russell Brower", yt: "https://youtu.be/m3LUvoe7Xxg?si=UJ_ceHZmu57oKVcv&t=8" },
      { titre: "Assassin's Creed III", jaquette: "jaquettes/jeux/assassin-s-creed-iii.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "Thème principal", auteur: "Lorne Balfe", yt: "https://youtu.be/n5q1ObIH5pk?si=Ks3KhEa2tlV_nwog&t=31" }
    ],
    2013: [
      { titre: "The Last of Us", jaquette: "jaquettes/jeux/the-last-of-us.jpg", plateformes: "PlayStation 3", morceau: "Thème principal", auteur: "Gustavo Santaolalla", yt: "https://youtu.be/Pt1pOY3_W64?si=l93O54wqWfE3EKv5&t=43" },
      { titre: "Grand Theft Auto V", jaquette: "jaquettes/jeux/grand-theft-auto-v.jpg", plateformes: "PlayStation 3, Xbox 360", morceau: "Welcome to Los Santos", auteur: "Oh No, The Alchemist", yt: "https://youtu.be/KzKvPrIPVbE?si=H3d0GjoliQ48LyYd&t=5" },
      { titre: "Super Mario 3D World", jaquette: "jaquettes/jeux/super-mario-3d-world.jpg", plateformes: "Wii U", morceau: "Super Bell Hill", auteur: "Mahito Yokota, Toru Minegishi, Yasuaki Iwata, Koji Kondo", yt: "https://youtu.be/F7Gtn4IwzGk?si=FvSgJDboa4mwVV5v" },
      { titre: "Metal Gear Rising: Revengeance", jaquette: "jaquettes/jeux/metal-gear-rising-revengeance.jpg", plateformes: "PlayStation 3, Xbox 360", morceau: "It Has to Be This Way", auteur: "Jamie Christopherson", yt: "https://youtu.be/rOmD2CQGgt4?si=GQjuqA6QMrq4l1ib&t=20" },
      { titre: "Tomb Raider", jaquette: "jaquettes/jeux/tomb-raider-2013.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Thème principal", auteur: "Jason Graves", yt: "https://youtu.be/VIqvSNDIlTs?si=A12C4Zaoz2FkskqB&t=35" },
      { titre: "Assassin's Creed IV: Black Flag", jaquette: "jaquettes/jeux/assassin-s-creed-iv-black-flag.jpg", plateformes: "Xbox 360, PlayStation 3, PC", morceau: "Thème principal", auteur: "Brian Tyler", yt: "https://youtu.be/UNREuwdJCw0?si=bhD4_cneDiCA9331&t=7" },
     { titre: "Don't Starve", jaquette: "jaquettes/jeux/don-t-starve.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Vince de Vera, Jason Garner", yt: "https://youtu.be/cXSpMP3jwcQ?si=aJx8xcw4utT5MP36" },
      // Choix de l'utilisateur : FF XIV est représenté en 2013 par un morceau de l'extension Endwalker (2021).
      { titre: "Final Fantasy XIV", jaquette: "jaquettes/jeux/final-fantasy-xiv.jpg", plateformes: "PC, PlayStation 3, PlayStation 4, PlayStation 5", morceau: "The Final Day (thème de l'Endsinger)", auteur: "Masayoshi Soken", yt: "https://youtu.be/lApsrc1c6b0?si=sYWWubRPJXDXyBLD&t=38" }
    ],
    2014: [
      { titre: "Shovel Knight", jaquette: "jaquettes/jeux/shovel-knight.jpg", plateformes: "PC, Wii U, Nintendo 3DS", morceau: "Strike the Earth! (Plains of Passage)", auteur: "Jake Kaufman", yt: "https://youtu.be/wqAYMZSOQao?si=xBO4tXpCR0PhdVWo" },
      { titre: "Mario Kart 8", jaquette: "jaquettes/jeux/mario-kart-8.jpg", plateformes: "Wii U", morceau: "Thème principal", auteur: "Atsuko Asahi, Shiho Fujii, Ryo Nagamatsu", yt: "https://youtu.be/YWkbfwTN46Y?si=s4btszDPev7rEnRg" },
      { titre: "The Wolf Among Us", jaquette: "jaquettes/jeux/the-wolf-among-us.jpg", plateformes: "PC, Xbox 360, PlayStation 3", morceau: "Générique d'ouverture", auteur: "Jared Emerson-Johnson", yt: "https://youtu.be/s5fUwjdeSHE?si=3xiCNIV46wkfaCbk" },
      { titre: "Super Smash Bros. for Wii U / 3DS", jaquette: "jaquettes/jeux/super-smash-bros-for-wii-u-3ds.jpg", plateformes: "Wii U, Nintendo 3DS", morceau: "Thème principal", auteur: "Nintendo", yt: "https://youtu.be/eWSU8YOa3jU?si=Dx6T9OTSV9MiVNtE" },
     { titre: "Monument Valley", jaquette: "jaquettes/jeux/monument-valley.jpg", plateformes: "iPhone, Android", morceau: "Amateur Cartography", auteur: "Stafford Bawler, Obfusc", yt: "https://youtu.be/jUg-pvHg0mE?si=MSUuUryZDthWd1MA&t=5" },
      { titre: "Wolfenstein: The New Order", jaquette: "jaquettes/jeux/wolfenstein-the-new-order.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "The New Order", auteur: "Mick Gordon", yt: "https://youtu.be/Z6Wm_8XGdXU?si=zE52zfTYYlza8C7Z" },
      { titre: "Divinity: Original Sin", jaquette: "jaquettes/jeux/divinity-original-sin.jpg", plateformes: "PC", morceau: "Thème du menu principal", auteur: "Kirill Pokrovsky", yt: "https://youtu.be/xMwNSyGamJg?si=DKa45sevR8Bl2Bxa" },
      { titre: "Ultra Street Fighter IV", jaquette: "jaquettes/jeux/ultra-street-fighter-iv.jpg", plateformes: "Arcade, PlayStation 3, Xbox 360, PC", morceau: "Thème du menu principal", auteur: "Capcom", yt: "https://youtu.be/doSSNahnASI?si=qSLu2mqwGttt7z9V&t=13" }
    ],
    2015: [
      { titre: "Undertale", jaquette: "jaquettes/jeux/undertale.jpg", plateformes: "PC", morceau: "sans.", auteur: "Toby Fox", yt: "https://youtu.be/9cGrP9w5E7M?si=ZPHG5dsjmEaHmp7o" },
      { titre: "Metal Gear Solid V: The Phantom Pain", jaquette: "jaquettes/jeux/metal-gear-solid-v-the-phantom-pain.jpg", plateformes: "PlayStation 4, Xbox One, PC, PlayStation 3, Xbox 360", morceau: "Sins of the Father", auteur: "Ludvig Forssell (chant : Donna Burke)", yt: "https://youtu.be/y8VfziFZMGY?si=-4T5mXNrXo7dyIP6&t=65" },
      { titre: "Fire Emblem Fates", jaquette: "jaquettes/jeux/fire-emblem-fates.jpg", plateformes: "Nintendo 3DS", morceau: "Return to Elegance", auteur: "Hiroki Morishita, Rei Kondoh", yt: "https://youtu.be/5Ud0tVRxvhU?si=8xTyZRgylEjqLThI" },
      { titre: "Dragon Ball Z: Dokkan Battle", jaquette: "jaquettes/jeux/dragon-ball-z-dokkan-battle.jpg", plateformes: "iPhone, Android", morceau: "Thème de l'écran titre", auteur: "Bandai Namco", yt: "https://youtu.be/9gCAdNQQ8YI?si=CIBijK4ymRcXl_G5" },
      { titre: "The Witcher 3: Wild Hunt", jaquette: "jaquettes/jeux/the-witcher-3-wild-hunt.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "The Trail", auteur: "Marcin Przybyłowicz", yt: "https://youtu.be/i1qjKo6Ts60?si=fdFPmLPHqLdk7Jj9" },
      { titre: "The Witcher 3: Wild Hunt", jaquette: "jaquettes/jeux/the-witcher-3-wild-hunt.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "Welcome Imlerith", auteur: "Marcin Przybyłowicz", yt: "https://youtu.be/mBDoI1Oci20?si=9t6SQNSWu0CEqbe_" },
      { titre: "The Witcher 3: Wild Hunt", jaquette: "jaquettes/jeux/the-witcher-3-wild-hunt.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "Steel for Humans", auteur: "Marcin Przybyłowicz", yt: "https://youtu.be/9Zwn8BiDGbA?si=4RuHanVGwdILYS_P&t=27" },
      { titre: "The Witcher 3: Wild Hunt", jaquette: "jaquettes/jeux/the-witcher-3-wild-hunt.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "Silver for Monsters", auteur: "Marcin Przybyłowicz", yt: "https://youtu.be/jRG0gyVFP60?si=aosx33sXbDPTBGcc&t=52" }
    ],
    2016: [
      { titre: "Final Fantasy XV", jaquette: "jaquettes/jeux/final-fantasy-xv.jpg", plateformes: "PlayStation 4, Xbox One", morceau: "Valse di Fantastica", auteur: "Yoko Shimomura", yt: "https://youtu.be/FkKVUswNxX8?si=2HbZw3IAQWCgGWwn" },
      { titre: "Doom", jaquette: "jaquettes/jeux/doom-2016.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "BFG Division", auteur: "Mick Gordon", yt: "https://youtu.be/QHRuTYtSbJQ?si=uTqqhIsHMWgqn-19&t=62" },
      { titre: "Final Fantasy XV", jaquette: "jaquettes/jeux/final-fantasy-xv.jpg", plateformes: "PlayStation 4, Xbox One", morceau: "Apocalypsis Noctis", auteur: "Yoko Shimomura", yt: "https://youtu.be/vzgEpQ0cLX4?si=iHUy7JTgLySHkOhD" },
      { titre: "Stardew Valley", jaquette: "jaquettes/jeux/stardew-valley.jpg", plateformes: "PC", morceau: "Spring (It's a Big World Outside)", auteur: "ConcernedApe", yt: "https://youtu.be/FO9WXi9gxQg?si=jaG6JuvS-0h8e0pS&t=12" },
      { titre: "Persona 5", jaquette: "jaquettes/jeux/persona-5.jpg", plateformes: "PlayStation 4, PlayStation 3", morceau: "Life Will Change (instrumental)", auteur: "Shoji Meguro", yt: "https://youtu.be/wPaCgNDwqqs?si=Ly77eF57edv-kYwh&t=28" },
      { titre: "Final Fantasy XV", jaquette: "jaquettes/jeux/final-fantasy-xv.jpg", plateformes: "PlayStation 4, Xbox One", morceau: "Veiled in Black", auteur: "Yoko Shimomura", yt: "https://youtu.be/QAaNgHGnn2A?si=zgE3Ok8IbdHGHW6s&t=18" },
      { titre: "Final Fantasy XV", jaquette: "jaquettes/jeux/final-fantasy-xv.jpg", plateformes: "PlayStation 4, Xbox One", morceau: "Omnis Lacrima", auteur: "Yoko Shimomura", yt: "https://youtu.be/jrhUsgR5S4s?si=NT4jhLjA7BDbfhAc" },
      { titre: "Street Fighter V", jaquette: "jaquettes/jeux/street-fighter-v.jpg", plateformes: "PlayStation 4, PC", morceau: "Ken's Theme", auteur: "Capcom", yt: "https://youtu.be/1t8B3Sx8X-0?si=0LeUHnDrXSJYQ_Lp&t=9" }
    ],
    2017: [
      { titre: "The Legend of Zelda: Breath of the Wild", jaquette: "jaquettes/jeux/the-legend-of-zelda-breath-of-the-wild.jpg", plateformes: "Switch, Wii U", morceau: "Thème principal", auteur: "Manaka Kataoka, Yasuaki Iwata, Hajime Wakai", yt: "https://youtu.be/8YzO577prhY?si=v7nGA_ucCcy8tJCj" },
      { titre: "Super Mario Odyssey", jaquette: "jaquettes/jeux/super-mario-odyssey.jpg", plateformes: "Switch", morceau: "Thème principal (orchestral)", auteur: "Naoto Kubo, Shiho Fujii, Koji Kondo", yt: "https://youtu.be/J4e4hnGEgpw?si=ITd-owdL0PfsZ3dD&t=10" },
      { titre: "NieR:Automata", jaquette: "jaquettes/jeux/nier-automata.jpg", plateformes: "PlayStation 4, PC", morceau: "Weight of the World / the End of YoRHa", auteur: "Keiichi Okabe", yt: "https://youtu.be/PslQESlD4xs?si=8K5Sc9Whc_g7G8CV&t=80" },
      { titre: "Hollow Knight", jaquette: "jaquettes/jeux/hollow-knight.jpg", plateformes: "PC", morceau: "Hornet", auteur: "Christopher Larkin", yt: "https://youtu.be/7xkM8mWC4Kk?si=g3GDphvNLRIUTc9N" },
      { titre: "Horizon Zero Dawn", jaquette: "jaquettes/jeux/horizon-zero-dawn.jpg", plateformes: "PlayStation 4", morceau: "Aloy's Theme", auteur: "Joris de Man, The Flight (chant : Julie Elven)", yt: "https://youtu.be/_w9B7uwLZeI?si=UXlkfG_bdRqPJnqN&t=58" },
      { titre: "Xenoblade Chronicles 2", jaquette: "jaquettes/jeux/xenoblade-chronicles-2.jpg", plateformes: "Switch", morceau: "Counterattack", auteur: "Yasunori Mitsuda, ACE, Kenji Hiramatsu, Manami Kiyota", yt: "https://youtu.be/aElM_uHL00E?si=e4saQJZPGco0hMg2" },
     { titre: "Assassin's Creed Origins", jaquette: "jaquettes/jeux/assassin-s-creed-origins.jpg", plateformes: "PlayStation 4, Xbox One, PC", morceau: "Thème principal", auteur: "Sarah Schachner", yt: "https://youtu.be/h4fOIVlEOIY?si=DVWqdfKUcykZiGMS&t=89" },
      { titre: "PlayerUnknown's Battlegrounds", jaquette: "jaquettes/jeux/playerunknown-s-battlegrounds.jpg", plateformes: "PC, Xbox One", morceau: "Thème principal", auteur: "Tom Salta", yt: "https://youtu.be/Ze38kD1ZNfo?si=6qscIeYztyoXQCxm&t=15" }
    ],
    2018: [
      { titre: "Red Dead Redemption 2", jaquette: "jaquettes/jeux/red-dead-redemption-2.jpg", plateformes: "PlayStation 4, Xbox One", morceau: "That's the Way It Is", auteur: "Daniel Lanois", yt: "https://youtu.be/HjYLY3BGDY4?si=O0sim6R3MhxYMStT" },
      { titre: "Super Smash Bros. Ultimate", jaquette: "jaquettes/jeux/super-smash-bros-ultimate.jpg", plateformes: "Switch", morceau: "Lifelight", auteur: "Hideki Sakamoto", yt: "https://youtu.be/EhgDibw7vB4?si=my7xqevsH8A1H2s3" },
      { titre: "Celeste", jaquette: "jaquettes/jeux/celeste.jpg", plateformes: "PC, Switch, PlayStation 4, Xbox One", morceau: "Resurrections", auteur: "Lena Raine", yt: "https://youtu.be/1rwAvUvvQzQ?si=njSVMMk3Hv4Y5_Sk" },
      { titre: "Marvel's Spider-Man", jaquette: "jaquettes/jeux/marvel-s-spider-man.jpg", plateformes: "PlayStation 4", morceau: "Thème principal", auteur: "John Paesano", yt: "https://youtu.be/6XpU86QsZj0?si=q2yOIn3u4LuJU_tQ&t=12" },
      { titre: "Octopath Traveler", jaquette: "jaquettes/jeux/octopath-traveler.jpg", plateformes: "Switch", morceau: "Thème principal", auteur: "Yasunori Nishiki", yt: "https://youtu.be/2uU2m3HqCGQ?si=QcBUSFDaZVmKEgtW" },
      { titre: "Beat Saber", jaquette: "jaquettes/jeux/beat-saber.jpg", plateformes: "Casques VR", morceau: "$100 Bills", auteur: "Jaroslav Beck", yt: "https://youtu.be/VOI84XDVyn8?si=XhToG7FIpSinQS8Y&t=11" },
      { titre: "Dragon Ball FighterZ", jaquette: "jaquettes/jeux/dragon-ball-fighterz.jpg", plateformes: "PlayStation 4, Xbox One, PC", morceau: "Thème principal", auteur: "Bandai Namco", yt: "https://youtu.be/cUZMkRX720o?si=gKjTLU0TA5kZ-Tz2" },
      { titre: "Hades", jaquette: "jaquettes/jeux/hades.jpg", plateformes: "PC, Switch", morceau: "God of the Dead", auteur: "Darren Korb", yt: "https://youtu.be/cVukkhUI-xM?si=TdBvayh4oQlXWQ0u" }
    ],
    2019: [
      { titre: "Sekiro: Shadows Die Twice", jaquette: "jaquettes/jeux/sekiro-shadows-die-twice.jpg", plateformes: "PlayStation 4, Xbox One, PC", morceau: "Thème du menu principal", auteur: "Yuka Kitamura", yt: "https://youtu.be/pJljmYjSoiM?si=ttIrtEh_zMFQxzoo" },
     { titre: "Devil May Cry 5", jaquette: "jaquettes/jeux/devil-may-cry-5.jpg", plateformes: "PlayStation 4, Xbox One, PC", morceau: "Subhuman", auteur: "Kota Suzuki", yt: "https://youtu.be/jozqnG_32i0?si=oygY8dQAfN8qNYEc&t=20" },
      { titre: "Fire Emblem: Three Houses", jaquette: "jaquettes/jeux/fire-emblem-three-houses.jpg", plateformes: "Switch", morceau: "The Apex of the World", auteur: "Takeru Kanazaki, Hiroki Morishita", yt: "https://youtu.be/SJXwqcbrCjo?si=g6QH3dh2Jnz5SFvf&t=86" },
      { titre: "Outer Wilds", jaquette: "jaquettes/jeux/outer-wilds.jpg", plateformes: "PC, Xbox One", morceau: "Thème principal", auteur: "Andrew Prahlow", yt: "https://youtu.be/Xpkc-NU1KA0?si=bJ23HEyLesocII_C&t=21" },
      { titre: "Pokémon Épée / Bouclier", jaquette: "jaquettes/jeux/pokemon-epee-bouclier.jpg", plateformes: "Switch", morceau: "Battle! Gym Leader", auteur: "Game Freak", yt: "https://youtu.be/quYjN57Tycg?si=1efu1C4VDkvEFphI" },
      { titre: "Control", jaquette: "jaquettes/jeux/control.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "Take Control", auteur: "Old Gods of Asgard", yt: "https://youtu.be/k0QsHKH77MI?si=UyEsl2ivwDFuUA-A" },
      { titre: "Disco Elysium", jaquette: "jaquettes/jeux/disco-elysium.jpg", plateformes: "PC", morceau: "Instrument of Surrender", auteur: "British Sea Power", yt: "https://youtu.be/qMUoWTEIGx4?si=vYEThygK-RwdN13p&t=36" },
      { titre: "Arknights", jaquette: "jaquettes/jeux/arknights.jpg", plateformes: "iPhone, Android", morceau: "Thème de l'écran titre", auteur: "Hypergryph", yt: "https://youtu.be/uoBVsdYM6ck?si=ojtd-nwGmQvnZquQ" }
    ],
    2020: [
      { titre: "Animal Crossing: New Horizons", jaquette: "jaquettes/jeux/animal-crossing-new-horizons.jpg", plateformes: "Switch", morceau: "Thème principal", auteur: "Kazumi Totaka, Yasuaki Iwata", yt: "https://youtu.be/f0yelOf7rGI?si=Ps5d_zomKxY_aSO6" },
      { titre: "Final Fantasy VII Remake", jaquette: "jaquettes/jeux/final-fantasy-vii-remake.jpg", plateformes: "PlayStation 4", morceau: "⚠ Bombing Mission", auteur: "Nobuo Uematsu (arr. Masashi Hamauzu, Mitsuto Suzuki)", yt: "https://youtu.be/ewZK8pizAxA?si=HFjQjOLaBLgauqNQ&t=28" },
      { titre: "Doom Eternal", jaquette: "jaquettes/jeux/doom-eternal.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "The Only Thing They Fear Is You", auteur: "Mick Gordon", yt: "https://youtu.be/kpnW68Q8ltc?si=L0MrioT59-WaN9I3" },
      { titre: "Cyberpunk 2077", jaquette: "jaquettes/jeux/cyberpunk-2077.jpg", plateformes: "PC, PlayStation 4, Xbox One", morceau: "V", auteur: "P.T. Adamczyk", yt: "https://youtu.be/yvlP4KYW7BE?si=ev6O0fV74IispXVn&t=87" },
      { titre: "Final Fantasy VII Remake", jaquette: "jaquettes/jeux/final-fantasy-vii-remake.jpg", plateformes: "PlayStation 4", morceau: "Hollow", auteur: "Nobuo Uematsu (chant : Yosh)", yt: "https://youtu.be/HWW_ZbClilY?si=sItEXId_RllOK7BR" },
      { titre: "Fall Guys", jaquette: "jaquettes/jeux/fall-guys.jpg", plateformes: "PC, PlayStation 4", morceau: "Everybody Falls", auteur: "Jukio Kallio, Daniel Hagström", yt: "https://youtu.be/ys4rkcMbtjY?si=m6ri_c9lXpl9SaiZ" },
      { titre: "Valorant", jaquette: "jaquettes/jeux/valorant.jpg", plateformes: "PC", morceau: "Thème principal", auteur: "Riot Games", yt: "https://youtu.be/mx7fQOnt82E?si=hfcUNyEFVUEV1qca" },
      { titre: "Final Fantasy VII Remake", jaquette: "jaquettes/jeux/final-fantasy-vii-remake.jpg", plateformes: "PlayStation 4", morceau: "⚠ The Airbuster", auteur: "Nobuo Uematsu (arr. Masashi Hamauzu, Mitsuto Suzuki)", yt: "https://youtu.be/9jK4Lp63L1M?si=chpbSzNGLSGzs6IE" }
    ],
    2021: [
      { titre: "It Takes Two", jaquette: "jaquettes/jeux/it-takes-two.jpg", plateformes: "PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series", morceau: "Thème principal", auteur: "Kristofer Maddigan, Gustaf Grefberg", yt: "https://youtu.be/LhU8DbzY6yw?si=yKKl9g7j9EFVsWV6&t=106" },
      { titre: "Monster Hunter Rise", jaquette: "jaquettes/jeux/monster-hunter-rise.jpg", plateformes: "Switch", morceau: "Kamura Village", auteur: "Capcom", yt: "https://youtu.be/Ior8kfPldEw?si=rSHYAh-GJo2knG1G" },
      { titre: "Tales of Arise", jaquette: "jaquettes/jeux/tales-of-arise.jpg", plateformes: "PlayStation 5, PlayStation 4, Xbox Series, Xbox One, PC", morceau: "Thème de combat 1", auteur: "Motoi Sakuraba", yt: "https://youtu.be/S4Hj-1SxHb4?si=aASKC9dv_neDUzoE" },
      { titre: "Guilty Gear Strive", jaquette: "jaquettes/jeux/guilty-gear-strive.jpg", plateformes: "PlayStation 5, PlayStation 4, PC", morceau: "Smell of the Game", auteur: "Daisuke Ishiwatari", yt: "https://youtu.be/ikQHkhL8YMM?si=mrQpE0zWUO_uYE5E&t=5" },
      { titre: "Ratchet & Clank: Rift Apart", jaquette: "jaquettes/jeux/ratchet-clank-rift-apart.jpg", plateformes: "PlayStation 5", morceau: "Rift Apart", auteur: "Mark Mothersbaugh", yt: "https://youtu.be/Gz0yO-5zDLU?si=Vd8QX9rDbRbhPbBG" },
      { titre: "Psychonauts 2", jaquette: "jaquettes/jeux/psychonauts-2.jpg", plateformes: "PC, Xbox One, Xbox Series, PlayStation 4", morceau: "Title and Prologue", auteur: "Peter McConnell", yt: "https://youtu.be/euj8KCLXQcE?si=VyTfjsIaubWcztEN" },
      { titre: "Valheim", jaquette: "jaquettes/jeux/valheim.jpg", plateformes: "PC", morceau: "Welcome to Valheim", auteur: "Patrik Jarlestam", yt: "https://youtu.be/tnNzfpuoUz8?si=lWI743vpmqT4nSZn" },
      { titre: "Vampire Survivors", jaquette: "jaquettes/jeux/vampire-survivors.jpg", plateformes: "PC", morceau: "Forest Night Fever", auteur: "Daniele Zandara", yt: "https://youtu.be/dxx6fvhf5Pc?si=qNDW07RMEULE1pVm" }
    ],
    2022: [
      { titre: "Elden Ring", jaquette: "jaquettes/jeux/elden-ring.jpg", plateformes: "PC, PlayStation 5, PlayStation 4, Xbox Series, Xbox One", morceau: "Thème principal", auteur: "Tsukasa Saitoh", yt: "https://youtu.be/KBP1zYwBzOE?si=GZXr5Txnspve2wxR&t=16" },
      { titre: "Xenoblade Chronicles 3", jaquette: "jaquettes/jeux/xenoblade-chronicles-3.jpg", plateformes: "Switch", morceau: "You Will Know Our Names (Finale)", auteur: "Yasunori Mitsuda, ACE, Kenji Hiramatsu, Manami Kiyota", yt: "https://youtu.be/Q6lQ_oPosAc?si=b-6GKJXJll-w0gbY" },
      { titre: "Pokémon Écarlate / Violet", jaquette: "jaquettes/jeux/pokemon-ecarlate-violet.jpg", plateformes: "Switch", morceau: "Battle! Champion Geeta", auteur: "Game Freak", yt: "https://youtu.be/Vjwn6W5uDqc?si=BdiBO-kOjatV6_CZ" },
      { titre: "Cult of the Lamb", jaquette: "jaquettes/jeux/cult-of-the-lamb.jpg", plateformes: "PC, Switch, PlayStation 5, PlayStation 4, Xbox Series, Xbox One", morceau: "Leshy", auteur: "River Boy", yt: "https://youtu.be/nf-CUmxX3GY?si=riadiHPIfDw-yGI6" },
      { titre: "Teenage Mutant Ninja Turtles: Shredder's Revenge", jaquette: "jaquettes/jeux/teenage-mutant-ninja-turtles-shredders-revenge.jpg", plateformes: "PC, Switch, PlayStation 4, Xbox One", morceau: "⚠ Teenage Mutant Ninja Turtles Theme", auteur: "Tee Lopes (chant : Mike Patton)", yt: "https://youtu.be/OAxZo9DSXjI?si=YDmEViCEX1WWDCFJ" },
      { titre: "Tunic", jaquette: "jaquettes/jeux/tunic.jpg", plateformes: "PC, Xbox Series, Xbox One", morceau: "To Far Shores", auteur: "Lifeformed, Janice Kwan", yt: "https://youtu.be/Tz5Va0QbOyc?si=FAlPs8P3HtvwUNMN&t=60" },
      { titre: "A Plague Tale: Requiem", jaquette: "jaquettes/jeux/a-plague-tale-requiem.jpg", plateformes: "PlayStation 5, Xbox Series, PC", morceau: "Main Title", auteur: "Olivier Deriviere", yt: "https://youtu.be/ycxP8CKepJ8?si=CpzqmYIWkxr9jwGg" },
      { titre: "Triangle Strategy", jaquette: "jaquettes/jeux/triangle-strategy.jpg", plateformes: "Switch", morceau: "Song of Triangle Strategy", auteur: "Akira Senju (chant : Sarina, Reina, Maru)", yt: "https://youtu.be/ZF1yb-SOi0A?si=n8dNvg1SLjk4IHwG" }
    ],
    // 2023 : exception voulue, 10 morceaux (5 pour Final Fantasy XVI, 4 pour Octopath Traveler II).
    2023: [
      { titre: "Final Fantasy XVI", jaquette: "jaquettes/jeux/final-fantasy-xvi.jpg", plateformes: "PlayStation 5", morceau: "Away", auteur: "Masayoshi Soken", yt: "https://youtu.be/ZfIXHgAq6Kw?si=mx0qqaLJiDOvcsOh&t=178" },
      { titre: "Octopath Traveler II", jaquette: "jaquettes/jeux/octopath-traveler-ii.jpg", plateformes: "Switch, PlayStation 5, PlayStation 4, PC", morceau: "Thème de Throné, la voleuse", auteur: "Yasunori Nishiki", yt: "https://youtu.be/HJ9OMKX8gKA?si=F66DwYBIDZ7ij2Dv" },
      { titre: "Final Fantasy XVI", jaquette: "jaquettes/jeux/final-fantasy-xvi.jpg", plateformes: "PlayStation 5", morceau: "Hide, Hideaway", auteur: "Masayoshi Soken", yt: "https://youtu.be/Cfdv3vkulwU?si=BVDzSCEClxWo5Tzb" },
      { titre: "Octopath Traveler II", jaquette: "jaquettes/jeux/octopath-traveler-ii.jpg", plateformes: "Switch, PlayStation 5, PlayStation 4, PC", morceau: "Boss Battle! (Critical Clash II)", auteur: "Yasunori Nishiki", yt: "https://youtu.be/0wrdwiR0pCo?si=I2_o5HkE56JiqUx_" },
      { titre: "Final Fantasy XVI", jaquette: "jaquettes/jeux/final-fantasy-xvi.jpg", plateformes: "PlayStation 5", morceau: "Find the Flame", auteur: "Masayoshi Soken", yt: "https://youtu.be/8RPnAc71fTU?si=zrddemxYdFcGl4W1" },
      { titre: "Octopath Traveler II", jaquette: "jaquettes/jeux/octopath-traveler-ii.jpg", plateformes: "Switch, PlayStation 5, PlayStation 4, PC", morceau: "A Sensational City (jour)", auteur: "Yasunori Nishiki", yt: "https://youtu.be/TfKTmoDxVNA?si=njCbi98gQCjvoc18" },
      { titre: "Final Fantasy XVI", jaquette: "jaquettes/jeux/final-fantasy-xvi.jpg", plateformes: "PlayStation 5", morceau: "To Sail Forbidden Seas", auteur: "Masayoshi Soken", yt: "https://youtu.be/KwFacgW3eic?si=J8ZbE8kxHbeV3kus" },
      { titre: "Octopath Traveler II", jaquette: "jaquettes/jeux/octopath-traveler-ii.jpg", plateformes: "Switch, PlayStation 5, PlayStation 4, PC", morceau: "Combat contre Cait", auteur: "Yasunori Nishiki", yt: "https://youtu.be/BVNvsMNa8rw?si=l8ExG1EkTlFCtdH6" },
      { titre: "Final Fantasy XVI", jaquette: "jaquettes/jeux/final-fantasy-xvi.jpg", plateformes: "PlayStation 5", morceau: "Ascension", auteur: "Masayoshi Soken", yt: "https://youtu.be/rogKdcO7t3A?si=lkpkKRkLAVO9mle9&t=174" },
      { titre: "Super Mario Bros. Wonder", jaquette: "jaquettes/jeux/super-mario-bros-wonder.jpg", plateformes: "Switch", morceau: "Overworld", auteur: "Koji Kondo, Shiho Fujii", yt: "https://youtu.be/2aKIa3w7_xA?si=zLlLqm5XQkuw1tyb" }
    ],
    // 2024 : exception voulue, 11 morceaux (6 pour Final Fantasy VII Rebirth, 3 pour Hades II).
    2024: [
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "⚠ Rufus's Welcoming Ceremony – Seventh, Ten Hut!", auteur: "Nobuo Uematsu (réarrangement)", yt: "https://youtu.be/n5bm1PzkQvA?si=RHwBhpDRbmYDDHkO" },
      { titre: "Dragon Ball: Sparking! Zero", jaquette: "jaquettes/jeux/dragon-ball-sparking-zero.jpg", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Thème principal", auteur: "Bandai Namco", yt: "https://youtu.be/zYdZepTcoKg?si=6DXOx8hghwmDAefD" },
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "Custom Valkyrie", auteur: "Square Enix", yt: "https://youtu.be/FLtkWHhS5zg?si=B0XLEZ82wed6DOqk" },
      { titre: "Tekken 8", jaquette: "jaquettes/jeux/tekken-8.jpg", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "My Last Stand", auteur: "Bandai Namco", yt: "https://youtu.be/9r3KK77vFgc?si=GlrkzGI9QnK-XD8e" },
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "⚠ Welcome to the Gold Saucer", auteur: "Nobuo Uematsu (réarrangement)", yt: "https://youtu.be/3S3fohiuKik?si=wgL-kthgyooq0yzU" },
      { titre: "Hades II", jaquette: "jaquettes/jeux/hades-ii.jpg", plateformes: "PC", morceau: "Death to Chronos", auteur: "Darren Korb", yt: "https://youtu.be/fNracXPHEic?si=nv7oc4hxS8-ooaHo" },
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "Crimson Mare Mk II", auteur: "Square Enix", yt: "https://youtu.be/2HqghXR6I1Q?si=KH6dnfyvIqY0kr50" },
      { titre: "Hades II", jaquette: "jaquettes/jeux/hades-ii.jpg", plateformes: "PC", morceau: "Coral Crown", auteur: "Darren Korb", yt: "https://youtu.be/N7QSavYWEE0?si=e0-Gs33HpYhJx7wO&t=37" },
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "Galian Beast", auteur: "Square Enix", yt: "https://youtu.be/YDEgixzoWrg?si=9C_D5FhkNKFFXacm&t=200" },
      { titre: "Hades II", jaquette: "jaquettes/jeux/hades-ii.jpg", plateformes: "PC", morceau: "I Am Gonna Claw (Out Your Eyes then Drown You to Death)", auteur: "Darren Korb", yt: "https://youtu.be/cQFEcBIf8z0?si=N0YpsYMGNCVU6tob&t=40" },
      { titre: "Final Fantasy VII Rebirth", jaquette: "jaquettes/jeux/final-fantasy-vii-rebirth.jpg", plateformes: "PlayStation 5", morceau: "⚠ J-E-N-O-V-A – Tenacity", auteur: "Nobuo Uematsu (réarrangement)", yt: "https://youtu.be/e8r0092QnW4?si=LTmOyhlONNrbEqTl&t=300" }
    ],
    // 2025 : exception voulue, 10 morceaux (7 pour Clair Obscur: Expedition 33).
    2025: [
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Lumière", auteur: "Lorien Testard (chant : Alice Duport-Percier)", yt: "https://youtu.be/zmvsw2ILX5k?si=ehdsWfbRLMrODMfB&t=52" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Spring Meadows – Get Up! For Lumière!", auteur: "Lorien Testard", yt: "https://youtu.be/SuPh-KSoFUU?si=SZ86t0gJsTmdcs4D&t=37" },
      { titre: "Ghost of Yōtei", jaquette: "jaquettes/jeux/ghost-of-yotei.jpg", plateformes: "PlayStation 5", morceau: "Atsu's Theme", auteur: "Toma Otowa", yt: "https://youtu.be/UJZOm-8WiHI?si=Y92feTbMF9KYZdFP" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Flying Waters – Goblu", auteur: "Lorien Testard", yt: "https://youtu.be/oeFkb3LsmlQ?si=cY595-vlPlRyUZ4X" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Monoco", auteur: "Lorien Testard", yt: "https://youtu.be/RmniljXIWAw?si=O0oE8dYupd4Y6BXE" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Visages – Portrait Imparfait", auteur: "Lorien Testard", yt: "https://youtu.be/r6Nas0ft2ME?si=xKav-fKyM3xiY3G9&t=178" },
      { titre: "Kingdom Come: Deliverance II", jaquette: "jaquettes/jeux/kingdom-come-deliverance-ii.jpg", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Facing the Foe", auteur: "Jan Valta", yt: "https://youtu.be/ET2RllnOczE?si=7BVK_DDzcHvlInWs" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Paintress", auteur: "Lorien Testard", yt: "https://youtu.be/XVIVOoeocMY?si=sauTOH4QjYb4Nd2l&t=298" },
      { titre: "Mario Kart World", jaquette: "jaquettes/jeux/mario-kart-world.jpg", plateformes: "Switch 2", morceau: "Thème principal", auteur: "Nintendo", yt: "https://youtu.be/I-VUuq7zItM?si=YPAZJgNyCwE_IRfl&t=14" },
      { titre: "Clair Obscur: Expedition 33", jaquette: "jaquettes/jeux/clair-obscur-expedition-33.webp", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Une vie à t'aimer", auteur: "Lorien Testard", yt: "https://youtu.be/oEtmFgonY3E?si=9HIEePZrMoe4vCKO&t=87" }
    ],
    2026: [
      { titre: "Pokémon Pokopia", jaquette: "jaquettes/jeux/pokemon-pokopia.jpg", plateformes: "Switch 2", morceau: "Thème de l'écran titre", auteur: "Game Freak", yt: "https://youtu.be/vfuET4m6fS0?si=ocYJYMVzcLvZWGqa" },
      { titre: "Phantom Blade Zero", jaquette: "jaquettes/jeux/phantom-blade-zero.jpg", plateformes: "PC, PlayStation 5", morceau: "Thème du menu principal", auteur: "S-Game", yt: "https://youtu.be/Y7r5SrBuQKA?si=2GwRYGUVIyduM7GX" },
      { titre: "Saros", jaquette: "jaquettes/jeux/saros.jpg", plateformes: "PlayStation 5", morceau: "Sun Is Forever", auteur: "Sam Slater, Shards", yt: "https://youtu.be/EkCfuekbLWY?si=xYlhqrr-fNmXUQl0&t=27" },
      { titre: "Arknights: Endfield", jaquette: "jaquettes/jeux/arknights-endfield.jpg", plateformes: "PC, PlayStation 5, iPhone, Android", morceau: "Thème de l'écran de connexion", auteur: "Hypergryph", yt: "https://youtu.be/x45mWhVNVzI?si=KapKC-znjJ-0WkDa" },
      { titre: "Fire Emblem: Fortune's Weave", jaquette: "jaquettes/jeux/fire-emblem-fortune-s-weave.jpg", plateformes: "Switch 2", morceau: "The Blaze – Cycle of the Sun", auteur: "Intelligent Systems", yt: "https://youtu.be/w17c4tGcqn0?si=jOiE_Wqhn3zBM1Vd&t=33" },
      { titre: "Marathon", jaquette: "jaquettes/jeux/marathon.jpg", plateformes: "PC, PlayStation 5, Xbox Series", morceau: "Thème principal", auteur: "Bungie", yt: "https://youtu.be/vXUGvmm-QbA?si=pKLU0Hgq6YR1-P3P" },
      { titre: "Mario Tennis Fever", jaquette: "jaquettes/jeux/mario-tennis-fever.webp", plateformes: "Switch 2", morceau: "Thème de l'écran titre", auteur: "Nintendo", yt: "https://youtu.be/och29RYVEWc?si=L7m6cphcZjjjWGiu" },
      { titre: "Grand Theft Auto VI", jaquette: "jaquettes/jeux/grand-theft-auto-vi.jpg", plateformes: "PlayStation 5, Xbox Series", morceau: "Flower in a Hurricane", auteur: "Justice (avec Tame Impala, SZA, King Gizzard & the Lizard Wizard)", yt: "https://youtu.be/5dPwBWvmcbQ?si=sdaxEuJ6zpocuNaY&t=64" }
    ]
  }
};
