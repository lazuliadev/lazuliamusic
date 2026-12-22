// Musiques d'animés — une liste par année, de « 1982 et avant » à 2026.
// Mêmes champs que jeux.js : titre (l'animé), morceau, auteur, yt (lien YouTube collé tel quel,
// ex. "https://youtu.be/XXXXXXXXXXX?t=30" pour démarrer à 30 s), sortie (année réelle, pour les années regroupées).
// Règles : année = première diffusion de la saison au Japon ; « VF » = générique français, sinon opening japonais.
// Pour une entrée VO, le titre français est entre parenthèses quand il n'est pas évident.
// Groupes : la clé est la dernière année du groupe, le nom affiché est dans « libelles ».
// Les morceaux marqués « Peut virer » sont en commentaires : enlever les // devant la ligne pour les remettre en jeu.
window.THEME_ANIMES = {
  id: "animes",
  nom: "Musiques d'animés",
  // Nom affiché à la place de l'année, quand on regroupe plusieurs années
  libelles: { 1982: "1982 et avant", 1984: "1983-1984", 1990: "1987-1990", 1993: "1991-1993", 1998: "1995-1998", 2003: "1999-2003", 2007: "2004-2007", 2009: "2008-2009", 2012: "2010-2012", 2014: "2013-2014", 2019: "2017-2019", 2022: "2020-2022", 2025: "2023-2025" },
  annees: {
    // 1982 et avant
    1982: [
      { sortie: 1975, titre: "Goldorak", jaquette: "jaquettes/animes/goldorak.jpg", morceau: "Goldorak GO", auteur: "", yt: "https://youtu.be/W8XgCTFIAkw?si=Y8O_0Ymxzw6J5rvX" },
      { sortie: 1982, titre: "Les Mystérieuses Cités d'Or", jaquette: "jaquettes/animes/les-mysterieuses-cites-d-or.jpg", morceau: "Générique VF", auteur: "", yt: "https://youtu.be/uRgyvYXLDx4?si=DQrqPSuZvg-vpHR8&t=43" },
      { sortie: 1982, titre: "Cobra", jaquette: "jaquettes/animes/cobra.jpg", morceau: "Générique VF", auteur: "Olivier Constantin", yt: "https://youtu.be/PQw1ogP-boo?si=atf_WkPu8TvXjVvB" },
      { sortie: 1981, titre: "Ulysse 31", jaquette: "jaquettes/animes/ulysse-31.jpg", morceau: "Ulysses reviens", auteur: "", yt: "https://youtu.be/-qc-MYdYP4Q?si=UDYqcHirCkm6EgLL&t=11" },
    ],
    // 1983-1984
    1984: [
      { sortie: 1984, titre: "Jeanne et Serge", jaquette: "jaquettes/animes/jeanne-et-serge.jpg", morceau: "Générique VF", auteur: "Valérie Barouille", yt: "https://youtu.be/jwfSO0Nbrnk?si=0hRkCmN-IZuejsjN&t=27" },
      { sortie: 1983, titre: "Olive et Tom", jaquette: "jaquettes/animes/olive-et-tom.jpg", morceau: "Générique VF", auteur: "Jean-Claude Corbel", yt: "https://youtu.be/juQl2UbcD7w?si=UwDJhV6FkEkA_u5u" },
      { sortie: 1984, titre: "Ken le Survivant", jaquette: "jaquettes/animes/ken-le-survivant.jpg", morceau: "Générique VF", auteur: "Bernard Denimal", yt: "https://youtu.be/WpLov0xYnqk?si=229xwF6YOMSI2pHH&t=11" },
      { sortie: 1983, titre: "Captain Tsubasa (Olive et Tom)", jaquette: "jaquettes/animes/olive-et-tom.jpg", morceau: "Moete Hero", auteur: "Hiroyuki Okita", yt: "https://youtu.be/M8aGIJrqadg?si=8edHBy2YEgv6QRs1" },
      { sortie: 1983, titre: "Cat's Eyes", jaquette: "jaquettes/animes/cat-s-eyes.jpg", morceau: "Signé Cat's Eyes (générique VF)", auteur: "Danièle Hazan", yt: "https://youtu.be/tw3SOjTsUsM?si=12unV_MK2a7oxHVe" },
      { sortie: 1984, titre: "Hokuto no Ken (Ken le Survivant)", jaquette: "jaquettes/animes/ken-le-survivant.jpg", morceau: "Ai wo Torimodose!!", auteur: "Crystal King", yt: "https://youtu.be/b2Crw3MxYZc?si=44Y0cDfWx6nmF3zE&t=7" },
    ],
    1985: [
      { sortie: 1985, titre: "Le Collège fou fou fou", jaquette: "jaquettes/animes/le-college-fou-fou-fou.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/LlmHaD93jz8?si=pYOEVJJ3pw-0tS9Y" },
      { sortie: 1985, titre: "Princesse Sarah", jaquette: "jaquettes/animes/princesse-sarah.jpg", morceau: "Générique VF", auteur: "Cristina D'Avena", yt: "https://youtu.be/mYhfXzBTdy8?si=I5zLgEIp3yvMR9Wz" },
      { sortie: 1985, titre: "Théo ou la batte de la victoire", jaquette: "jaquettes/animes/theo-ou-la-batte-de-la-victoire.jpg", morceau: "Générique VF", auteur: "Claude Lombard", yt: "https://youtu.be/Dhj9CYTsW-o?si=xwuj9i0HeK1cnyeE&t=17" },
      { sortie: 1985, titre: "Jayce et les Conquérants de la Lumière", jaquette: "jaquettes/animes/jayce-et-les-conquerants-de-la-lumiere.jpg", morceau: "Générique VF", auteur: "Nick Carr", yt: "https://youtu.be/1bT77XP52uw?si=zrvb6md7i-HrHTtw&t=20" },
    ],
    1986: [
      { sortie: 1986, titre: "Dragon Ball", jaquette: "jaquettes/animes/dragon-ball.jpg", morceau: "Générique VF", auteur: "Ariane", yt: "https://youtu.be/usb0Gxh6QRo?si=MWM2J4y0k11XgxU3" },
      { sortie: 1986, titre: "Juliette je t'aime", jaquette: "jaquettes/animes/juliette-je-t-aime.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/mJx0NQsmbL8?si=hQZ-FSzALSe86j0c" },
      { sortie: 1986, titre: "Les Chevaliers du Zodiaque", jaquette: "jaquettes/animes/les-chevaliers-du-zodiaque.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/234a0963oVw?si=LQKsW_zuQlw-1hX3" },
      { sortie: 1986, titre: "Dragon Ball", jaquette: "jaquettes/animes/dragon-ball.jpg", morceau: "Makafushigi Adventure!", auteur: "Hiroki Takahashi", yt: "https://youtu.be/0v9dPRPJIKo?si=5OLOmryOJJr4YAFO" },
      { sortie: 1986, titre: "Maison Ikkoku (Juliette je t'aime)", jaquette: "jaquettes/animes/juliette-je-t-aime.jpg", morceau: "Kanashimi yo Konnichiwa", auteur: "Yuki Saito", yt: "https://youtu.be/FCR-QCKB7l4?si=i3zfWL2dXl2YyLTI" },
      { sortie: 1986, titre: "Saint Seiya (Les Chevaliers du Zodiaque)", jaquette: "jaquettes/animes/les-chevaliers-du-zodiaque.jpg", morceau: "Pegasus Fantasy", auteur: "Make-Up", yt: "https://youtu.be/CsCcPHRPnBo?si=Moy0NoOdyRAQhgnX" },
    ],
    // 1987-1990
    1990: [
      { sortie: 1989, titre: "Dragon Ball Z", jaquette: "jaquettes/animes/dragon-ball-z.jpg", morceau: "Générique VF", auteur: "Ariane", yt: "https://youtu.be/KUBnnrvTC2o?si=6Z-0IMlrWFBUyQjX" },
      { sortie: 1989, titre: "Dragon Ball Z", jaquette: "jaquettes/animes/dragon-ball-z.jpg", morceau: "Cha-La Head-Cha-La (opening 1)", auteur: "Hironobu Kageyama", yt: "https://youtu.be/qQmTdijhjD4?si=He2h4pmXiEEdVHGo&t=7" },
      { sortie: 1989, titre: "Ranma ½", jaquette: "jaquettes/animes/ranma-1-2.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/TyjigMmvFhE?si=AtH7xNSxx7xIMxGJ" },
      { sortie: 1987, titre: "City Hunter (Nicky Larson)", jaquette: "jaquettes/animes/nicky-larson.jpg", morceau: "City Hunter ~Ai yo Kienaide~ (opening 1)", auteur: "Kahoru Kohiruimaki", yt: "https://youtu.be/gO7e0fDWRos?si=td1rEoaFlH1m9LSU" },
      { sortie: 1990, titre: "Samurai Pizza Cats", jaquette: "jaquettes/animes/samurai-pizza-cats.jpg", morceau: "Générique VF", auteur: "Claude Vallois", yt: "https://youtu.be/r0-m_No8VQw?si=J3B-MGLRCde8BbDQ" },
      { sortie: 1987, titre: "Nicky Larson", jaquette: "jaquettes/animes/nicky-larson.jpg", morceau: "Générique VF", auteur: "Jean-Paul Césari", yt: "https://youtu.be/EV_aHdpj23g?si=LSP5CY5FVyEMQN02" },
    ],
    // 1991-1993
    1993: [
      { sortie: 1991, titre: "Fly", jaquette: "jaquettes/animes/fly.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/cxtAZYYwcPY?si=DrqVe6mZVNOfeVjX" },
      { sortie: 1991, titre: "Dragon Quest: Dai no Daibōken (Fly)", jaquette: "jaquettes/animes/fly.jpg", morceau: "Yūsha yo Isoge!! ", auteur: "Jirō Dan", yt: "https://youtu.be/aqJqJ2q9qJs?si=G6Jzdy91TCeuVBvQ" },
      { sortie: 1992, titre: "Sailor Moon", jaquette: "jaquettes/animes/sailor-moon.jpg", morceau: "Générique VF", auteur: "Bernard Minet", yt: "https://youtu.be/EFSt0B5SoBw?si=40bAZqteu7jsIGty" },
      { sortie: 1992, titre: "Sailor Moon", jaquette: "jaquettes/animes/sailor-moon.jpg", morceau: "Moonlight Densetsu (opening 1)", auteur: "DALI", yt: "https://youtu.be/obfP1lxjcXY?si=_5KN4NxzWQbRNo7W" },
      { sortie: 1993, titre: "Dragon Ball Z", jaquette: "jaquettes/animes/dragon-ball-z-opening-2.jpg", morceau: "We Gotta Power (opening 2)", auteur: "Hironobu Kageyama", yt: "https://youtu.be/DsBaC3_S-As?si=4KfGXr--7Ydt4irJ" },
      { sortie: 1993, titre: "Slam Dunk", jaquette: "jaquettes/animes/slam-dunk.jpg", morceau: "Kimi ga Suki da to Sakebitai", auteur: "BAAD", yt: "https://youtu.be/m_QP5_rdH_g?si=rW0GUHzpaL0qe7mP&t=10" },
    ],
    // 1995-1998
    1998: [
      { sortie: 1997, titre: "Pokémon", jaquette: "jaquettes/animes/pokemon.jpg", morceau: "Pokémon, attrapez-les tous !", auteur: "Jean-Marc Anthony Kabeya", yt: "https://youtu.be/YhN4oAS3O4c?si=fvTmxC6W47grw-nz&t=3" },
      { sortie: 1996, titre: "Dragon Ball GT", jaquette: "jaquettes/animes/dragon-ball-gt.jpg", morceau: "Dan Dan Kokoro Hikareteku", auteur: "Field of View", yt: "https://youtu.be/qfUbqI_q0Ho?si=SmG4HkJLoh3020wE" },
      { sortie: 1998, titre: "Sakura, chasseuse de cartes", jaquette: "jaquettes/animes/sakura-chasseuse-de-cartes.jpg", morceau: "No Nagging", auteur: "Froggy Mix", yt: "https://youtu.be/akrdSDew2qM?si=JOqeHqklEuR7dbxF" },
      { sortie: 1996, titre: "Vision d'Escaflowne", jaquette: "jaquettes/animes/vision-d-escaflowne.jpg", morceau: "Yakusoku wa Iranai", auteur: "Maaya Sakamoto", yt: "https://youtu.be/pPZ8QRfzOko?si=XXxhl09KJzQOC-Sq" },
      { sortie: 1995, titre: "Neon Genesis Evangelion", jaquette: "jaquettes/animes/neon-genesis-evangelion.jpg", morceau: "Zankoku na Tenshi no Thesis", auteur: "Yoko Takahashi", yt: "https://youtu.be/o6wtDPVkKqI?si=rBZs4Z113qpxGFWY" },
      { sortie: 1998, titre: "Cowboy Bebop", jaquette: "jaquettes/animes/cowboy-bebop.jpg", morceau: "Tank!", auteur: "Seatbelts", yt: "https://youtu.be/UFFa0QoHWvE?si=J_WS65T6Ee5RzD-c" },
    ],
    // 1999-2003
    2003: [
      { sortie: 1999, titre: "Hunter × Hunter (1999)", jaquette: "jaquettes/animes/hunter-hunter-1999.jpg", morceau: "Ohayō", auteur: "Keno", yt: "https://youtu.be/hANaSlH9wpw?si=VbJ9ay_LfzPJGHT-" },
      { sortie: 1999, titre: "GTO", jaquette: "jaquettes/animes/gto.jpg", morceau: "Driver's High", auteur: "L'Arc-en-Ciel", yt: "https://youtu.be/2JGl6UzfPkE?si=JLjK0XYlvZu4Zqg0" },
      { sortie: 2000, titre: "Yu-Gi-Oh!", jaquette: "jaquettes/animes/yu-gi-oh.jpg", morceau: "Générique VF", auteur: "", yt: "https://youtu.be/puObZPagWUU?si=pmpyRxM3z5av18Hk" },
      { sortie: 1999, titre: "One Piece", jaquette: "jaquettes/animes/one-piece.jpg", morceau: "We Are! (opening 1)", auteur: "Hiroshi Kitadani", yt: "https://youtu.be/YoeP9w5UIlg?si=uD0Rde3RoAedlz1j&t=30" },
      { sortie: 2002, titre: "Ghost in the Shell: Stand Alone Complex", jaquette: "jaquettes/animes/ghost-in-the-shell-stand-alone-complex.jpg", morceau: "Inner Universe", auteur: "Origa, Yoko Kanno", yt: "https://youtu.be/v1lBZ3urwBU?si=kLh89EPMCGcl5OSm" },
      { sortie: 2003, titre: "Fullmetal Alchemist", jaquette: "jaquettes/animes/fullmetal-alchemist.jpg", morceau: "Melissa (opening 1)", auteur: "Porno Graffitti", yt: "https://youtu.be/1HOhxibhCWg?si=RYdyax-8cTr6qFTg" },
    ],
    // 2004-2007
    2007: [
      { sortie: 2004, titre: "Fullmetal Alchemist", jaquette: "jaquettes/animes/fullmetal-alchemist.jpg", morceau: "Ready Steady Go! (opening 3)", auteur: "L'Arc-en-Ciel", yt: "https://youtu.be/ZVHKq1zLpp0?si=Ax1pwYpjWoFwk3hf" },
      { sortie: 2004, titre: "Bleach", jaquette: "jaquettes/animes/bleach.jpg", morceau: "Asterisk (opening 1)", auteur: "Orange Range", yt: "https://youtu.be/wW9TwZdWpjw?si=8Y4DLomTO2vM_d-L" },
      { sortie: 2004, titre: "Naruto", jaquette: "jaquettes/animes/naruto.jpg", morceau: "GO!!! (opening 4)", auteur: "Flow", yt: "https://youtu.be/GBE1VkrL8b0?si=XM9X3NaUcQW15h5J" },
      { sortie: 2005, titre: "Eyeshield 21", jaquette: "jaquettes/animes/eyeshield-21.jpg", morceau: "Breakthrough", auteur: "Coming Century", yt: "https://youtu.be/Hi7NrTs0Wg8?si=SQgGs6pzTGe4X9VG" },
      { sortie: 2006, titre: "Death Note", jaquette: "jaquettes/animes/death-note.jpg", morceau: "The World", auteur: "Nightmare", yt: "https://youtu.be/Bt3D3Ca9nww?si=D1lI7grvZzzPukqW" },
      { sortie: 2006, titre: "Code Geass", jaquette: "jaquettes/animes/code-geass.jpg", morceau: "Colors (opening 1)", auteur: "Flow", yt: "https://youtu.be/G8CFuZ9MseQ?si=k3eQZCDpwIJPhsCf" },
    ],
    // 2008-2009
    2009: [
      { sortie: 2008, titre: "Naruto Shippuden", jaquette: "jaquettes/animes/naruto-shippuden.jpg", morceau: "Blue Bird (opening 3)", auteur: "Ikimonogakari", yt: "https://youtu.be/2upuBiEiXDk?si=JJsQGuRwnON8X3iz" },
      { sortie: 2009, titre: "Dragon Ball Kai", jaquette: "jaquettes/animes/dragon-ball-kai.jpg", morceau: "Dragon Soul (opening 1)", auteur: "Takayoshi Tanimoto", yt: "https://youtu.be/CW3M89k27bs?si=66T3NlsUNku3iDX2" },
      { sortie: 2009, titre: "Fullmetal Alchemist: Brotherhood", jaquette: "jaquettes/animes/fullmetal-alchemist-brotherhood.jpg", morceau: "Hologram (opening 2)", auteur: "Nico Touches the Walls", yt: "https://youtu.be/STacGwRRSz0?si=yTUW6CEmiEa2Q-ah" },
      { sortie: 2009, titre: "Fullmetal Alchemist: Brotherhood", jaquette: "jaquettes/animes/fullmetal-alchemist-brotherhood.jpg", morceau: "Again (opening 1)", auteur: "Yui", yt: "https://youtu.be/45yi7bopMu0?si=UQ87E3tC4oO86FEl" },
      { sortie: 2009, titre: "Fairy Tail", jaquette: "jaquettes/animes/fairy-tail.jpg", morceau: "Snow Fairy (opening 1)", auteur: "Funkist", yt: "https://youtu.be/9jvVBVcZ0-Y?si=gBm8k7I_pmwczpVT" },
      { sortie: 2009, titre: "Fullmetal Alchemist: Brotherhood", jaquette: "jaquettes/animes/fullmetal-alchemist-brotherhood.jpg", morceau: "Golden Time Lover (opening 3)", auteur: "Sukima Switch", yt: "https://youtu.be/FRCXO2EA7AY?si=NeBy12y55xmJ0JIb" },
    ],
    // 2010-2012
    2012: [
      { sortie: 2010, titre: "Fullmetal Alchemist: Brotherhood", jaquette: "jaquettes/animes/fullmetal-alchemist-brotherhood.jpg", morceau: "Period (opening 4)", auteur: "Chemistry", yt: "https://youtu.be/tLVK83HWNAk?si=6lLOQe7kQXul0j15" },
      { sortie: 2012, titre: "Kuroko's Basket", jaquette: "jaquettes/animes/kuroko-s-basket.jpg", morceau: "Can Do (opening 1)", auteur: "Granrodeo", yt: "https://youtu.be/5RVEM8-UKlg?si=sMQ7ds6QbiCPksGB" },
      { sortie: 2010, titre: "Fullmetal Alchemist: Brotherhood", jaquette: "jaquettes/animes/fullmetal-alchemist-brotherhood.jpg", morceau: "Rain (opening 5)", auteur: "SID", yt: "https://youtu.be/cMsDqVx777k?si=rSs1YAeuh41h5AH2" },
      { sortie: 2011, titre: "Hunter × Hunter (2011)", jaquette: "jaquettes/animes/hunter-hunter-2011.jpg", morceau: "Departure!", auteur: "Masatoshi Ono", yt: "https://youtu.be/3wQiyOmAUOA?si=p89rZbMdiWjPcuWH" },
    ],
    // 2013-2014
    2014: [
      { sortie: 2013, titre: "Kuroko's Basket", jaquette: "jaquettes/animes/kuroko-s-basket-saison-2.jpg", morceau: "The Other Self (opening 3)", auteur: "Granrodeo", yt: "https://youtu.be/m_eZs7Ix9-s?si=vTg6ydxqT9QCha6C" },
      { sortie: 2013, titre: "JoJo's Bizarre Adventure", jaquette: "jaquettes/animes/jojo-s-bizarre-adventure.jpg", morceau: "Bloody Stream (opening 2)", auteur: "Coda", yt: "https://youtu.be/e0yrZXSXTSg?si=0ZK3BPkObAhOOoQd" },
      { sortie: 2014, titre: "Seven Deadly Sins", jaquette: "jaquettes/animes/seven-deadly-sins.jpg", morceau: "Netsujō no Spectrum", auteur: "Ikimonogakari", yt: "https://youtu.be/MHsp-KkGo_g?si=mjD2P4yTdijhzRMG" },
      { sortie: 2014, titre: "Tokyo Ghoul", jaquette: "jaquettes/animes/tokyo-ghoul.jpg", morceau: "Unravel", auteur: "TK from Ling Tosite Sigure", yt: "https://youtu.be/7aMOurgDB-o?si=mXAl1CNcESQ9JvM4" },
      { sortie: 2014, titre: "Haikyū!!", jaquette: "jaquettes/animes/haikyu.jpg", morceau: "Imagination (opening 1)", auteur: "Spyair", yt: "https://youtu.be/2QpeSCXP2t0?si=0k3CpDlmJ7_jBasx" },
      { sortie: 2013, titre: "L'Attaque des Titans", jaquette: "jaquettes/animes/l-attaque-des-titans.jpg", morceau: "Guren no Yumiya (opening 1)", auteur: "Linked Horizon", yt: "https://youtu.be/8OkpRK2_gVs?si=dQkqlq0N7iD8-ooB" },
    ],
    2015: [
      { sortie: 2015, titre: "One Punch Man", jaquette: "jaquettes/animes/one-punch-man.jpg", morceau: "The Hero!! (opening 1)", auteur: "JAM Project", yt: "https://youtu.be/atxYe-nOa9w?si=rq9BZGnIWVXAKmJ4" },
      { sortie: 2015, titre: "Dragon Ball Super", jaquette: "jaquettes/animes/dragon-ball-super.jpg", morceau: "Chouzetsu☆Dynamic (opening 1)", auteur: "Kazuya Yoshii", yt: "https://youtu.be/1TWvJRGvZ4g?si=9V9nKnx1iegZyRrk" },
      { sortie: 2015, titre: "Assassination Classroom", jaquette: "jaquettes/animes/assassination-classroom.jpg", morceau: "Seishun Satsubatsuron (opening 1)", auteur: "3-nen E-gumi Utatan", yt: "https://youtu.be/Tgla0Q88V_Y?si=GtaGxI-TWM2YBhk0" },
      { sortie: 2015, titre: "Food Wars!", jaquette: "jaquettes/animes/food-wars.jpg", morceau: "Kibō no Uta (opening 1)", auteur: "Ultra Tower", yt: "https://youtu.be/251nvywgHdg?si=xAy4n9hzKLzs2ib_" },
    ],
    2016: [
      { sortie: 2016, titre: "Haikyū!!", jaquette: "jaquettes/animes/haikyu-saison-2.jpg", morceau: "Fly High!! (opening 4)", auteur: "Burnout Syndromes", yt: "https://youtu.be/txgg-fbVjf4?si=TIwfDGDuzqFZJc5V" },
      { sortie: 2016, titre: "Assassination Classroom", jaquette: "jaquettes/animes/assassination-classroom-saison-2.jpg", morceau: "Question (opening 2)", auteur: "3-nen E-gumi Utatan", yt: "https://youtu.be/iug12DnMNHQ?si=7UtvQY0ovHVFIvZV" },
      { sortie: 2016, titre: "My Hero Academia", jaquette: "jaquettes/animes/my-hero-academia.jpg", morceau: "The Day (opening 1)", auteur: "Porno Graffitti", yt: "https://youtu.be/yu0HjPzFYnY?si=GxtO-ZkROq_ulc4x" },
      { sortie: 2016, titre: "Haikyū!!", jaquette: "jaquettes/animes/haikyu-saison-3.jpg", morceau: "Hikari Are (opening 5)", auteur: "Burnout Syndromes", yt: "https://youtu.be/OTio-0LwlXE?si=CfpRBeLVNVXdQh6r" },
    ],
    // 2017-2019
    2019: [
      { sortie: 2017, titre: "My Hero Academia", jaquette: "jaquettes/animes/my-hero-academia-saison-2.jpg", morceau: "Peace Sign (opening 2)", auteur: "Kenshi Yonezu", yt: "https://youtu.be/iQGAPewPH1s?si=GaEm9D7Y-jlhLgFk" },
      { sortie: 2019, titre: "L'Attaque des Titans", jaquette: "jaquettes/animes/l-attaque-des-titans-saison-3.jpg", morceau: "Shōkei to Shikabane no Michi (opening 5)", auteur: "Linked Horizon", yt: "https://youtu.be/jhYg5NrN-r8?si=3_HEQ0BX8J7OMVoY" },
      { sortie: 2019, titre: "The Promised Neverland", jaquette: "jaquettes/animes/the-promised-neverland.jpg", morceau: "Touch Off (opening 1)", auteur: "UVERworld", yt: "https://youtu.be/yB2t5y7ujlg?si=C-6vYpiCA4_4rLcq" },
      { sortie: 2019, titre: "Demon Slayer", jaquette: "jaquettes/animes/demon-slayer.jpg", morceau: "Gurenge (opening 1)", auteur: "LiSA", yt: "https://youtu.be/pmanD_s7G3U?si=DTiLpUtOkgj25iJy" },
      { sortie: 2017, titre: "L'Attaque des Titans", jaquette: "jaquettes/animes/l-attaque-des-titans-saison-2.jpg", morceau: "Shinzō wo Sasageyo! (Opening 3)", auteur: "Linked Horizon", yt: "https://youtu.be/CID-sYQNCew?si=bOuU5uhTyNrU0qnf" },
      { sortie: 2017, titre: "Dragon Ball Super", jaquette: "jaquettes/animes/dragon-ball-super.jpg", morceau: "Limit-Break × Survivor (opening 2)", auteur: "Kiyoshi Hikawa", yt: "https://youtu.be/j61ts42E2Ms?si=gX2IEwV6ADd58ESa" },
    ],
    // 2020-2022
    2022: [
      { sortie: 2020, titre: "L'Attaque des Titans", jaquette: "jaquettes/animes/l-attaque-des-titans-saison-4.jpg", morceau: "Boku no Sensō (opening 6)", auteur: "Shinsei Kamattechan", yt: "https://youtu.be/LV9CFlkEy1I?si=8DB0GKj246qu7mJT" },
      { sortie: 2020, titre: "Jujutsu Kaisen", jaquette: "jaquettes/animes/jujutsu-kaisen.jpg", morceau: "Kaikai Kitan (opening 1)", auteur: "Eve", yt: "https://youtu.be/GwaRztMaoY0?si=gIOLOVs_xB28BUyS" },
      { sortie: 2020, titre: "Tower of God", jaquette: "jaquettes/animes/tower-of-god.jpg", morceau: "TOP (opening 1)", auteur: "Stray Kids", yt: "https://youtu.be/apII5VFTce0?si=B1qeFdEw5J6AOBij" },
      { sortie: 2021, titre: "Demon Slayer", jaquette: "jaquettes/animes/demon-slayer-train-de-l-infini.jpg", morceau: "Akeboshi (Train de l'Infini)", auteur: "LiSA", yt: "https://youtu.be/SgBQCRqS0fw?si=alYOsO3Y3oRIst83" },
      { sortie: 2022, titre: "L'Attaque des Titans", jaquette: "jaquettes/animes/l-attaque-des-titans-saison-4-partie-2.jpg", morceau: "The Rumbling (opening 7)", auteur: "SiM", yt: "https://youtu.be/9l9Wa-5ph6o?si=fuaq5ZzimjkFZA74" },
      { sortie: 2021, titre: "Demon Slayer", jaquette: "jaquettes/animes/demon-slayer-quartier-des-plaisirs.jpg", morceau: "Zankyōsanka (Quartier des plaisirs)", auteur: "Aimer", yt: "https://youtu.be/st4wcpjZeQQ?si=RNqxHz4UWz52cWuG" },
      { sortie: 2022, titre: "Blue Lock", jaquette: "jaquettes/animes/blue-lock.jpg", morceau: "Chaos ga Kiwamaru (opening 1)", auteur: "Unison Square Garden", yt: "https://youtu.be/5Iv3Fi8eb7w?si=-saxv48ik-j-_BKy" },
      { sortie: 2022, titre: "Ao Ashi", jaquette: "jaquettes/animes/ao-ashi.jpg", morceau: "Mushinpakusū (opening 1)", auteur: "[Alexandros]", yt: "https://youtu.be/LOO3xyFijDk?si=-BU-ZKE-vLyY0_zJ" },
    ],
    // 2023-2025
    2025: [
      { sortie: 2023, titre: "Demon Slayer", jaquette: "jaquettes/animes/demon-slayer-village-des-forgerons.jpg", morceau: "Kizuna no Kiseki (Village des forgerons)", auteur: "Man with a Mission × milet", yt: "https://youtu.be/05G4RyT9DjY?si=0EvduLbpv_FV1BD0" },
      { sortie: 2023, titre: "Jujutsu Kaisen", jaquette: "jaquettes/animes/jujutsu-kaisen-saison-2.jpg", morceau: "Specialz (opening 4)", auteur: "King Gnu", yt: "https://youtu.be/5yb2N3pnztU?si=I_RXOFGjAfzzLO8G" },
      { sortie: 2023, titre: "Hell's Paradise", jaquette: "jaquettes/animes/hell-s-paradise.jpg", morceau: "Work (opening 1)", auteur: "millennium parade × Ringo Sheena", yt: "https://youtu.be/04WuoQMhhxw?si=nu5Mb-vion2WVjUn" },
      { sortie: 2023, titre: "NieR:Automata Ver1.1a", jaquette: "jaquettes/animes/nier-automata-ver1-1a.jpg", morceau: "Escalate", auteur: "Aimer", yt: "https://youtu.be/Xcx6MVs2o8E?si=mdDz_Y1YZLxxiRxf" },
      { sortie: 2024, titre: "Solo Leveling", jaquette: "jaquettes/animes/solo-leveling.jpg", morceau: "LEveL (opening 1)", auteur: "SawanoHiroyuki[nZk] : Tomorrow X Together", yt: "https://youtu.be/0HwnlgjICx4?si=yknxw8ScdkTPf65a" },
      { sortie: 2024, titre: "Blue Lock", jaquette: "jaquettes/animes/blue-lock-saison-2.jpg", morceau: "Boujaku no Charisma (opening 3)", auteur: "Unison Square Garden", yt: "https://youtu.be/qU1XxZ37j7g?si=cPndFr5uEMnAZnrS" },
      { sortie: 2024, titre: "Tower of God", jaquette: "jaquettes/animes/tower-of-god-saison-2.jpg", morceau: "Rise Up (opening 2)", auteur: "NiziU", yt: "https://youtu.be/PVYxZgyQkIM?si=9uvyw2Q6f3_ii2S5" },
      { sortie: 2025, titre: "Solo Leveling", jaquette: "jaquettes/animes/solo-leveling-saison-2.jpg", morceau: "ReawakeR (opening 2)", auteur: "LiSA feat. Felix (Stray Kids)", yt: "https://youtu.be/C0zMWogztQs?si=HIX14m8fjw1JyqQQ" },
    ]
  }
};
