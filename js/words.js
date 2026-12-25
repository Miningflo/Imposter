// Woordparen: twee woorden die dicht genoeg bij elkaar liggen om twijfel te zaaien.
// Welk van de twee de burgers krijgen, wordt elke ronde geloot.
const paren = (tekst) =>
  tekst.trim().split('\n').map((regel) => regel.split('|').map((w) => w.trim()));

export const CATEGORIEEN = [
  {
    id: 'eten', naam: 'Eten & drinken', emoji: '🧇',
    paren: paren(`
      Stroopwafel | Speculaas
      Drop | Winegums
      Bitterbal | Kaasstengel
      Frikandel | Kroket
      Erwtensoep | Tomatensoep
      Poffertjes | Pannenkoeken
      Oliebol | Appelflap
      Haring | Paling
      Pindakaas | Chocopasta
      Appelmoes | Appelstroop
      Beschuit | Cracker
      Ontbijtkoek | Krentenbrood
      Limburgse vlaai | Appeltaart
      Koffie | Thee
      Jenever | Wodka
      Kaas | Boter
      Chips | Popcorn
      Boerenkool | Spinazie
      Gehaktbal | Hamburger
      Kaassoufflé | Loempia
      Stroop | Honing
      Chocoladeletter | Marsepein
      Boterkoek | Cake
      Zuurkool | Rode kool
      Asperges | Witloof
      Saté | Shoarma
      Nasi | Bami
      Rijstpap | Griesmeel
      Mandarijn | Sinaasappel
      Aardbei | Framboos
      Komkommer | Courgette
      Lolly | Zuurstok
      IJsje | Milkshake
      Croissant | Kaneelbroodje
      Mosterd | Ketchup
      Wijn | Champagne
      Fondue | Gourmetten
      Barbecue | Picknick
      Sushi | Poké bowl
      Macaroni | Lasagne
      Olijf | Augurk
      Pudding | Chocolademousse
    `),
  },
  {
    id: 'nederland', naam: 'Typisch Nederland', emoji: '🌷',
    paren: paren(`
      Koningsdag | Carnaval
      Pakjesavond | Kerstavond
      Elfstedentocht | Marathon
      Volkslied | Clublied
      Camping | Vakantiepark
      Verjaardagskring | Vergadering
      Tikkie | Factuur
      Statiegeld | Spaarzegels
      Markt | Braderie
      Kermis | Pretpark
      Deltawerken | Afsluitdijk
      Draaiorgel | Accordeon
      Delfts blauw | Kristal
      Vrijmarkt | Kerstmarkt
      Dodenherdenking | Bevrijdingsdag
      Prinsjesdag | Verkiezingen
      Koning | Burgemeester
      Avondvierdaagse | Schoolreisje
      Sint-Maarten | Halloween
      Oud en nieuw | Verjaardag
      OV-chipkaart | Bankpas
      Hunebed | Grafsteen
      Strandtent | Terras
      Volkstuin | Balkon
      Rijtjeshuis | Appartement
      Woonboot | Tiny house
      Zeeland | Friesland
      Nijntje | Dikkie Dik
      Jip en Janneke | Buurman en Buurman
      Songfestival | The Voice
      Sinterklaasjournaal | Jeugdjournaal
      Surprise | Verlanglijstje
      Zwemdiploma | Rijbewijs
      Museumkaart | Bibliotheekpas
      Koningin | Prinses
      Belastingaangifte | Sollicitatie
      Hagelslag | Jam
      Stamppot | Stoofpot
      Vla | Yoghurt
      Kapsalon | Döner
      Kibbeling | Vissticks
      Tompouce | Slagroomsoes
      Chocomel | Fristi
      Rookworst | Knakworst
      Muisjes | Suiker
      Krentenbol | Eierkoek
      Kruidnoten | Schuimpjes
      Gevulde koek | Roze koek
      Bossche bol | Chocoladezoen
      Ranja | Appelsap
      Kopstootje | Cocktail
      Tosti | Uitsmijter
      Karnemelk | Melk
      Schiphol | Centraal Station
      Texel | Urk
      Keukenhof | Botanische tuin
      Rijksmuseum | Van Gogh Museum
      Utrecht | Leiden
      Den Haag | Brussel
      Volendam | Giethoorn
      Veluwe | Biesbosch
      Sjoelen | Bowlen
      Klaverjassen | Pesten
      Fierljeppen | Polsstokhoogspringen
      Wadlopen | Bergwandelen
    `),
  },
  {
    id: 'belgie', naam: 'België & Vlaanderen', emoji: '🍟',
    paren: paren(`
      Frituur | Foodtruck
      Frietjes | Puree
      Mayonaise | Andalouse
      Stoofvlees | Goulash
      Vol-au-vent | Witloofrolletjes
      Mattentaart | Rijsttaart
      Praline | Chocoladereep
      Trappist | Pils
      Cuberdon | Spekje
      Atomium | Eiffeltoren
      Manneken Pis | Vrijheidsbeeld
      Rode Duivels | Oranje Leeuwinnen
      Koers | Rally
      Kot | Jeugdherberg
      Rommelmarkt | Veiling
      Pistolet | Sandwich
      Luikse wafel | Brusselse wafel
      Waterzooi | Kippensoep
      Bicky burger | Hotdog
      Filet américain | Paté
      Geuze | Kriek
      Gentse Feesten | Tomorrowland
      Ardennen | Kempen
      Oostende | Knokke
      Grote Markt | Dorpsplein
      Stripverhaal | Tekenfilm
      Kuifje | Suske en Wiske
      Fanfare | Rockband
      Zandvoort | Francorchamps
      Smurfen | Kabouters
      Mosselen | Oesters
      Garnaalkroket | Kaaskroket
      Belfort | Kerktoren
      Reus | Praalwagen
      Brooddoos | Drinkbus
      Chiro | Sportkamp
      Stoemp | Hutsepot
      Croque-monsieur | Boterham
      Boule de Berlin | Éclair
      Nic-nacjes | TUC-koekjes
      Cécémel | Fruitsap
      Grenadine | Cassis
      Pensen | Chipolata
      Cervela | Viandel
      Samoeraisaus | Tartaar
      Tomaat-garnaal | Scampi
      Babelutte | Nougat
      Frangipane | Carré confituur
      Confituur | Siroop
      Muizenstrontjes | Speculoospasta
      Paardenworst | Salami
      Planckendael | Pairi Daiza
      Bobbejaanland | Walibi
      Plopsaland | Bellewaerde
      Leuven | Mechelen
      Hasselt | Genk
      Hoge Venen | Zwin
      Zaventem | Zuidstation
      Nachtwinkel | Krantenwinkel
      FC De Kampioenen | Thuis
      Samson en Gert | Kabouter Plop
      K3 | Clouseau
      Jommeke | Nero
      Stromae | Angèle
      Eddy Merckx | Tom Boonen
      Ronde van Vlaanderen | Parijs-Roubaix
      Anderlecht | Club Brugge
      Wiezen | Poker
      Vogelpik | Kegelen
      Communie | Lentefeest
      Paasklokken | Paashaas
      Nationale feestdag | Vlaamse feestdag
      Foor | Circus
      Fuif | Trouwfeest
      Solden | Black Friday
      Autosalon | Boekenbeurs
      Boekentas | Sjakosj
      Gsm | Vaste telefoon
      Frigo | Diepvries
      Camionette | Vrachtwagen
      Zetel | Ligzetel
    `),
  },
  {
    id: 'plaatsen', naam: 'Plaatsen', emoji: '🗺️',
    paren: paren(`
      Amsterdam | Venetië
      Rotterdam | Antwerpen
      Efteling | Disneyland
      Strand | Zwembad
      Bibliotheek | Boekhandel
      Ziekenhuis | Huisartsenpost
      Supermarkt | Groothandel
      Bioscoop | Theater
      Sportschool | Sauna
      Kerk | Kasteel
      Bos | Park
      Maastricht | Luik
      Brugge | Gent
      Waddenzee | Noordzee
      Station | Bushalte
      Tankstation | Wegrestaurant
      School | Universiteit
      Kantine | Restaurant
      Museum | Galerie
      Dierentuin | Kinderboerderij
      Kroeg | Discotheek
      Bouwmarkt | Tuincentrum
      Kringloopwinkel | Antiekwinkel
      Parkeergarage | Fietsenstalling
      Zolder | Kelder
      Apotheek | Parfumerie
      Gemeentehuis | Postkantoor
      Gevangenis | Politiebureau
      Wasserette | Stomerij
      Speeltuin | Schoolplein
      Bakkerij | Slagerij
      Tearoom | IJssalon
      Hotel | Vakantiehuis
      IJsbaan | Skihal
      Stadion | Concertzaal
      Molen | Vuurtoren
      Gracht | Rivier
      Dijk | Duin
      Polder | Weiland
      Fietspad | Zebrapad
      Parijs | Londen
      Luchthaven | Haven
    `),
  },
  {
    id: 'dieren', naam: 'Dieren & natuur', emoji: '🐄',
    paren: paren(`
      Koe | Geit
      Schaap | Alpaca
      Kikker | Pad
      Meeuw | Duif
      Ooievaar | Reiger
      Egel | Mol
      Zeehond | Otter
      Paard | Ezel
      Eend | Gans
      Konijn | Haas
      Wesp | Bij
      Kat | Hond
      Vos | Wolf
      Dolfijn | Haai
      Grutto | Kievit
      Mus | Merel
      Specht | Uil
      Zwaan | Flamingo
      Hert | Eland
      Eekhoorn | Hamster
      Bever | Das
      Kip | Kalkoen
      Varken | Everzwijn
      Mug | Vlieg
      Spin | Mier
      Slak | Regenworm
      Leeuw | Tijger
      Aap | Luiaard
      Krab | Kreeft
      Vleermuis | Zwaluw
      Olifant | Neushoorn
      Giraf | Kameel
      Pinguïn | Struisvogel
      Krokodil | Hagedis
      Panda | Koala
      Zebra | Pony
      Kwal | Inktvis
      Lieveheersbeestje | Vlinder
      Goudvis | Cavia
      Parkiet | Kanarie
      Muis | Rat
      Teek | Vlo
      Tulp | Roos
      Hagel | Sneeuw
      Mist | Motregen
    `),
  },
  {
    id: 'dingen', naam: 'Spullen', emoji: '🚲',
    paren: paren(`
      Fiets | Step
      Kaasschaaf | Dunschiller
      Pannenlikker | Pollepel
      Stofzuiger | Bezem
      Theedoek | Handdoek
      Dekbed | Slaapzak
      Kussen | Knuffel
      Sleutel | Bankkaart
      Koptelefoon | Oortjes
      Laptop | Tablet
      Kaars | Zaklamp
      Koelkast | Vriezer
      Vergiet | Trechter
      Rugzak | Koffer
      Bril | Verrekijker
      Fietsbel | Claxon
      Fietsslot | Alarm
      Kaasplank | Dienblad
      Waterkoker | Koffiezetapparaat
      Wasmachine | Vaatwasser
      Frituurpan | Airfryer
      Wasknijper | Paperclip
      Emmer | Gieter
      Ladder | Roltrap
      Hamer | Schroevendraaier
      Balpen | Potlood
      Agenda | Kalender
      Portemonnee | Handtas
      Spiegel | Raam
      Kachel | Open haard
      Schommel | Hangmat
      Vuilnisbak | Papiermand
      Sjaal | Stropdas
      Tandenborstel | Haarborstel
      Schaar | Mes
      Wekker | Horloge
      Lampion | Ballon
      Afstandsbediening | Gamecontroller
      Broodrooster | Wafelijzer
      Oven | Magnetron
      Deurmat | Tapijt
      Gordijn | Rolluik
      Thermosfles | Drinkbeker
      Rollator | Kinderwagen
      Skateboard | Surfplank
      Ventilator | Airco
      Klompen | Pantoffels
      Bakfiets | Tandem
      Caravan | Camper
      Regenjas | Paraplu
      Trein | Tram
    `),
  },
  {
    id: 'vrijetijd', naam: 'Vrije tijd & beroepen', emoji: '⚽',
    paren: paren(`
      Voetbal | Hockey
      Korfbal | Basketbal
      Wielrennen | Mountainbiken
      Darten | Boogschieten
      Karaoke | Koor
      Festival | Concert
      Juf | Oppas
      Huisarts | Tandarts
      Bakker | Kok
      Boer | Tuinman
      Brandweerman | Politieagent
      Kapper | Schoonheidsspecialist
      Tennis | Padel
      Jeu de boules | Kubb
      Ganzenbord | Mens-erger-je-niet
      Dammen | Schaken
      Kwartetten | Memory
      Puzzelen | Breien
      Vissen | Jagen
      Zeilen | Roeien
      Hardlopen | Wandelen
      Kaatsen | Squash
      Tuinieren | Klussen
      Loodgieter | Elektricien
      Postbode | Krantenjongen
      Buschauffeur | Treinconducteur
      Dierenarts | Verpleegkundige
      Advocaat | Rechter
      Slager | Visboer
      Dominee | Pastoor
      Monopoly | Risk
      Bingo | Loterij
      Yoga | Gymnastiek
      Judo | Boksen
      Zwemmen | Duiken
      Skeeleren | Paardrijden
      Piloot | Kapitein
      Clown | Goochelaar
      Fotograaf | Schilder
      Makelaar | Notaris
      Timmerman | Metselaar
      Sinterklaas | Kerstman
      Schaatsen | Skiën
    `),
  },
];
