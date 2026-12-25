// Woordparen: twee woorden die dicht genoeg bij elkaar liggen om twijfel te zaaien.
// Welk van de twee de burgers krijgen, wordt elke ronde geloot.
const paren = (tekst) =>
  tekst.trim().split('\n').map((regel) => regel.split('|').map((w) => w.trim()));

export const CATEGORIEEN = [
  {
    id: 'eten', naam: 'Eten & drinken', emoji: '🧇',
    paren: paren(`
      Stroopwafel | Speculaas
      Hagelslag | Jam
      Drop | Winegums
      Bitterbal | Kaasstengel
      Frikandel | Kroket
      Stamppot | Stoofpot
      Erwtensoep | Tomatensoep
      Poffertjes | Pannenkoeken
      Oliebol | Appelflap
      Haring | Paling
      Pindakaas | Chocopasta
      Appelmoes | Appelstroop
      Vla | Yoghurt
      Beschuit | Cracker
      Ontbijtkoek | Krentenbrood
      Kapsalon | Döner
      Kibbeling | Vissticks
      Tompouce | Slagroomsoes
      Limburgse vlaai | Appeltaart
      Koffie | Thee
      Jenever | Wodka
      Chocomel | Fristi
      Kaas | Boter
      Chips | Popcorn
      Boerenkool | Spinazie
      Gehaktbal | Slavink
      Rookworst | Knakworst
      Kaassoufflé | Loempia
      Muisjes | Suiker
      Stroop | Honing
      Krentenbol | Eierkoek
      Kruidnoten | Schuimpjes
      Chocoladeletter | Marsepein
      Bossche bol | Berlinerbol
      Boterkoek | Cake
      Gevulde koek | Roze koek
      Karnemelk | Melk
      Ranja | Appelsap
      Zuurkool | Rode kool
      Asperges | Witlof
      Kopstootje | Cocktail
      Tosti | Uitsmijter
      Sateetje | Shoarma
      Nasi | Bami
      Rijstepap | Griesmeel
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
    `),
  },
  {
    id: 'nederland', naam: 'Typisch Nederland', emoji: '🌷',
    paren: paren(`
      Tulp | Roos
      Molen | Vuurtoren
      Klompen | Pantoffels
      Gracht | Rivier
      Dijk | Duin
      Polder | Weiland
      Bakfiets | Tandem
      Koningsdag | Carnaval
      Sinterklaas | Kerstman
      Pakjesavond | Kerstavond
      Elfstedentocht | Marathon
      Schaatsen | Skiën
      Volkslied | Clublied
      Camping | Vakantiepark
      Caravan | Camper
      Verjaardagskring | Vergadering
      Tikkie | Factuur
      Statiegeld | Spaarzegels
      Fietspad | Zebrapad
      Regenjas | Paraplu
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
      Trein | Tram
      OV-chipkaart | Bankpas
      Hunebed | Grafsteen
      Strandtent | Terras
      Volkstuin | Balkon
      Rijtjeshuis | Appartement
      Woonboot | Tiny house
      Hagel | Sneeuw
      Mist | Motregen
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
    `),
  },
  {
    id: 'plaatsen', naam: 'Plaatsen', emoji: '🗺️',
    paren: paren(`
      Amsterdam | Venetië
      Rotterdam | Antwerpen
      Schiphol | Centraal Station
      Texel | Urk
      Keukenhof | Botanische tuin
      Efteling | Disneyland
      Rijksmuseum | Van Gogh Museum
      Strand | Zwembad
      Bibliotheek | Boekhandel
      Ziekenhuis | Huisartsenpost
      Supermarkt | Groothandel
      Bioscoop | Theater
      Sportschool | Sauna
      Kerk | Kasteel
      Bos | Park
      Utrecht | Leiden
      Den Haag | Brussel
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
      Apotheek | Drogist
      Gemeentehuis | Postkantoor
      Gevangenis | Politiebureau
      Wasserette | Stomerij
      Speeltuin | Schoolplein
      Bakkerij | Slagerij
      Snackbar | IJssalon
      Hotel | Vakantiehuis
      Volendam | Giethoorn
      Veluwe | Biesbosch
      IJsbaan | Skihal
      Stadion | Concertzaal
    `),
  },
  {
    id: 'dieren', naam: 'Dieren', emoji: '🐄',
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
    `),
  },
  {
    id: 'dingen', naam: 'Spullen', emoji: '🚲',
    paren: paren(`
      Fiets | Step
      Kaasschaaf | Dunschiller
      Flessenlikker | Pollepel
      Stofzuiger | Bezem
      Theedoek | Handdoek
      Dekbed | Slaapzak
      Kussen | Knuffel
      Sleutel | Pinpas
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
      Kliko | Prullenbak
      Sjaal | Stropdas
      Tandenborstel | Haarborstel
      Schaar | Mes
      Wekker | Horloge
      Lampion | Ballon
      Afstandsbediening | Gamecontroller
      Broodrooster | Tosti-ijzer
      Oven | Magnetron
      Deurmat | Tapijt
      Gordijn | Rolluik
      Thermosfles | Drinkbeker
      Rollator | Kinderwagen
      Skateboard | Surfplank
      Ventilator | Airco
    `),
  },
  {
    id: 'vrijetijd', naam: 'Vrije tijd & beroepen', emoji: '⚽',
    paren: paren(`
      Voetbal | Hockey
      Korfbal | Basketbal
      Wielrennen | Mountainbiken
      Darten | Boogschieten
      Sjoelen | Bowlen
      Klaverjassen | Pesten
      Fierljeppen | Polsstokhoogspringen
      Wadlopen | Bergwandelen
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
    `),
  },
];
