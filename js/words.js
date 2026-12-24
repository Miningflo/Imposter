// Woordparen: twee woorden die dicht genoeg bij elkaar liggen om twijfel te zaaien.
// Welk van de twee de burgers krijgen, wordt elke ronde geloot.
const paren = (tekst) =>
  tekst.trim().split('\n').map((regel) => regel.split('|').map((w) => w.trim()));

export const CATEGORIEEN = [
  {
    id: 'eten', naam: 'Eten & drinken', emoji: '🧇',
    paren: paren(`
      Stroopwafel | Speculaas
      Hagelslag | Vlokken
      Drop | Winegums
      Bitterbal | Kroket
      Frikandel | Braadworst
      Stamppot | Hutspot
      Erwtensoep | Tomatensoep
      Poffertjes | Pannenkoeken
      Oliebol | Appelflap
      Haring | Paling
      Pindakaas | Chocopasta
      Appelmoes | Appelstroop
      Vla | Yoghurt
      Beschuit | Cracker
      Ontbijtkoek | Peperkoek
      Kapsalon | Döner
      Kibbeling | Vissticks
      Tompouce | Slagroomsoes
      Limburgse vlaai | Appeltaart
      Koffie | Thee
      Jenever | Wodka
      Chocomel | Fristi
      Kaas | Boter
      Patat | Chips
      Boerenkool | Spinazie
      Gehaktbal | Slavink
      Rookworst | Knakworst
      Kaassoufflé | Loempia
      Muisjes | Hagelslag
      Stroop | Honing
      Krentenbol | Rozijnenbrood
      Kruidnoten | Pepernoten
      Chocoladeletter | Marsepein
      Bossche bol | Moorkop
      Boterkoek | Cake
      Gevulde koek | Roze koek
      Advocaat | Slagroom
      Karnemelk | Melk
      Ranja | Limonade
      Zuurkool | Rode kool
      Asperges | Witlof
      Kopstootje | Shotje
      Tosti | Uitsmijter
      Sateetje | Shoarma
      Nasi | Bami
      Rijstepap | Griesmeel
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
      Caravan | Vouwwagen
      Verjaardagskring | Vergadering
      Tikkie | Factuur
      Statiegeld | Fooi
      Fietspad | Zebrapad
      Regenjas | Paraplu
      Markt | Braderie
      Kermis | Pretpark
      Deltawerken | Afsluitdijk
      Draaiorgel | Accordeon
      Delfts blauw | Porselein
      Vrijmarkt | Kofferbakverkoop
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
    `),
  },
  {
    id: 'belgie', naam: 'België & Vlaanderen', emoji: '🍟',
    paren: paren(`
      Frituur | Snackbar
      Frietjes | Kroketten
      Mayonaise | Andalouse
      Stoofvlees | Goulash
      Vol-au-vent | Ragout
      Mattentaart | Rijsttaart
      Praline | Truffel
      Trappist | Abdijbier
      Cuberdon | Spekje
      Atomium | Eiffeltoren
      Manneken Pis | Standbeeld
      Rode Duivels | Rode Panters
      Koers | Veldrijden
      Kot | Studio
      Braderie | Rommelmarkt
      Pistolet | Sandwich
      Speculoos | Boterwafel
      Luikse wafel | Brusselse wafel
      Waterzooi | Vissoep
      Bicky burger | Hamburger
      Filet américain | Préparé
      Geuze | Kriek
      Gentse Feesten | Tomorrowland
      Ardennen | Kempen
      De Kust | De Zee
      Grote Markt | Dorpsplein
      Stripverhaal | Tekenfilm
      Kuifje | Suske en Wiske
      Jenevercafé | Bruine kroeg
      Fanfare | Harmonie
    `),
  },
  {
    id: 'plaatsen', naam: 'Plaatsen', emoji: '🗺️',
    paren: paren(`
      Amsterdam | Venetië
      Rotterdam | Antwerpen
      Schiphol | Centraal Station
      Texel | Terschelling
      Keukenhof | Botanische tuin
      Efteling | Disneyland
      Rijksmuseum | Van Gogh Museum
      Strand | Zwembad
      Bibliotheek | Boekhandel
      Ziekenhuis | Huisartsenpost
      Supermarkt | Buurtwinkel
      Bioscoop | Theater
      Sportschool | Sauna
      Kerk | Kasteel
      Bos | Park
      Utrecht | Leiden
      Den Haag | Brussel
      Maastricht | Luik
      Brugge | Gent
      Waddenzee | Noordzee
      Camping | Jachthaven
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
      Hert | Ree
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
    `),
  },
  {
    id: 'dingen', naam: 'Spullen', emoji: '🚲',
    paren: paren(`
      Fiets | Step
      Kaasschaaf | Dunschiller
      Flessenlikker | Spatel
      Stofzuiger | Bezem
      Theedoek | Handdoek
      Dekbed | Slaapzak
      Kussen | Knuffel
      Sleutel | Pinpas
      Koptelefoon | Oortjes
      Laptop | Tablet
      Kaars | Zaklamp
      Koelkast | Vriezer
      Vergiet | Zeef
      Rugzak | Koffer
      Bril | Verrekijker
      Fietsbel | Claxon
      Fietsslot | Hangslot
      Kaasplank | Snijplank
      Waterkoker | Koffiezetapparaat
      Wasmachine | Vaatwasser
      Frituurpan | Airfryer
      Wasknijper | Paperclip
      Emmer | Gieter
      Ladder | Trap
      Hamer | Schroevendraaier
      Balpen | Potlood
      Agenda | Kalender
      Portemonnee | Handtas
      Spiegel | Raam
      Kachel | Open haard
      Schommel | Hangmat
      Kliko | Prullenbak
      Sjaal | Stropdas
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
      Bakker | Banketbakker
      Boer | Tuinman
      Brandweerman | Politieagent
      Kapper | Schoonheidsspecialist
      Tennis | Padel
      Jeu de boules | Kubb
      Ganzenbord | Mens-erger-je-niet
      Dammen | Schaken
      Kwartetten | Memory
      Puzzelen | Breien
      Vissen | Kamperen
      Zeilen | Roeien
      Hardlopen | Wandelen
      Kaatsen | Squash
      Tuinieren | Klussen
      Loodgieter | Elektricien
      Postbode | Pakketbezorger
      Buschauffeur | Treinconducteur
      Dierenarts | Verpleegkundige
      Advocaat | Rechter
      Slager | Visboer
      Dominee | Pastoor
    `),
  },
];
