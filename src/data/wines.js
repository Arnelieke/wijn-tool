/**
 * Wijn Database - Uitgebreide collectie van ~150 wijnen
 * Categorieën: Rood, Wit, Rosé, Mousserend, Dessert
 * Alle beschrijvingen en smaaknoten in het Nederlands
 */

export const WineData = {
  wines: [
    // ============================================================
    // RODE WIJNEN (~50 stuks)
    // ============================================================

    // --- Cabernet Sauvignon ---
    {
      id: "cab-sauv-bordeaux",
      name: "Cabernet Sauvignon",
      fullName: "Cabernet Sauvignon (Bordeaux-stijl)",
      type: "rood",
      grape: "Cabernet Sauvignon",
      region: "Bordeaux",
      country: "Frankrijk",
      profile: {
        body: 5,
        tannin: 5,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cassis", "ceder", "tabak", "donker fruit"],
      priceRange: "midden-premium",
      description: "Volle rode wijn met stevige tannines, cassis en cederhout. Klassiek Bordeaux-karakter met lang aanhoudende afdronk."
    },
    {
      id: "cab-sauv-napa",
      name: "Cabernet Sauvignon",
      fullName: "Cabernet Sauvignon (Napa Valley)",
      type: "rood",
      grape: "Cabernet Sauvignon",
      region: "Napa Valley",
      country: "Verenigde Staten",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["bramen", "vanille", "chocolade", "eikenhout"],
      priceRange: "premium",
      description: "Krachtige, rijpe Cabernet met veel bramen, vanille van eikenhout en een volle, fluwelen textuur."
    },
    {
      id: "cab-sauv-chili",
      name: "Cabernet Sauvignon",
      fullName: "Cabernet Sauvignon (Chili)",
      type: "rood",
      grape: "Cabernet Sauvignon",
      region: "Valle Central",
      country: "Chili",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["zwarte bes", "groene paprika", "eucalyptus", "pruim"],
      priceRange: "budget",
      description: "Toegankelijke Cabernet Sauvignon met sappig donker fruit en een vleugje groene paprika. Uitstekende prijs-kwaliteit."
    },
    {
      id: "cab-sauv-coonawarra",
      name: "Cabernet Sauvignon",
      fullName: "Cabernet Sauvignon (Coonawarra)",
      type: "rood",
      grape: "Cabernet Sauvignon",
      region: "Coonawarra",
      country: "Australië",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cassis", "mint", "eucalyptus", "donkere chocolade"],
      priceRange: "midden-premium",
      description: "Elegante Australische Cabernet met kenmerkende minttoetsen van de rode aarde van Coonawarra."
    },

    // --- Merlot ---
    {
      id: "merlot-bordeaux",
      name: "Merlot",
      fullName: "Merlot (Bordeaux Rive Droite)",
      type: "rood",
      grape: "Merlot",
      region: "Saint-Émilion",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["pruim", "kersen", "cacao", "truffel"],
      priceRange: "midden-premium",
      description: "Fluwelige Merlot uit Saint-Émilion met rijpe pruimen, subtiel cacao en aardse truffeltoetsen."
    },
    {
      id: "merlot-chili",
      name: "Merlot",
      fullName: "Merlot (Chili)",
      type: "rood",
      grape: "Merlot",
      region: "Colchagua Valley",
      country: "Chili",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode kersen", "pruim", "chocolade", "kruiden"],
      priceRange: "budget",
      description: "Soepele, fruitige Merlot met zachte tannines. Ideaal als alledaagse wijn bij pasta of gegrild vlees."
    },
    {
      id: "merlot-washington",
      name: "Merlot",
      fullName: "Merlot (Washington State)",
      type: "rood",
      grape: "Merlot",
      region: "Columbia Valley",
      country: "Verenigde Staten",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "kersen", "koffie", "vanille"],
      priceRange: "midden",
      description: "Rijke Merlot met volop donker fruit, koffietonen en een romige textuur door houtrijping."
    },

    // --- Pinot Noir ---
    {
      id: "pinot-noir-bourgogne",
      name: "Pinot Noir",
      fullName: "Pinot Noir (Bourgogne)",
      type: "rood",
      grape: "Pinot Noir",
      region: "Bourgogne",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["rode kersen", "aardbeien", "aarde", "paddenstoelen"],
      priceRange: "premium",
      description: "Elegante Bourgogne met fijn rood fruit, aardse tonen en een zijdezachte structuur. Verfijnd en complex."
    },
    {
      id: "pinot-noir-nieuw-zeeland",
      name: "Pinot Noir",
      fullName: "Pinot Noir (Nieuw-Zeeland)",
      type: "rood",
      grape: "Pinot Noir",
      region: "Marlborough",
      country: "Nieuw-Zeeland",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "frambozen", "kruidnagel", "thyme"],
      priceRange: "midden-premium",
      description: "Frisse, fruitige Pinot Noir met helder kersfruit en kruidigheid. Typisch Nieuw-Zeelands karakter."
    },
    {
      id: "pinot-noir-oregon",
      name: "Pinot Noir",
      fullName: "Pinot Noir (Oregon)",
      type: "rood",
      grape: "Pinot Noir",
      region: "Willamette Valley",
      country: "Verenigde Staten",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cranberry", "rode kersen", "bosaarde", "specerijen"],
      priceRange: "midden-premium",
      description: "Gebalanceerde Pinot Noir met cranberry, subtiele kruidige noten en een minerale ondertoon."
    },
    {
      id: "pinot-noir-pfalz",
      name: "Spätburgunder",
      fullName: "Spätburgunder (Pfalz)",
      type: "rood",
      grape: "Pinot Noir",
      region: "Pfalz",
      country: "Duitsland",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["rode bessen", "kersen", "rookvlees", "mineralen"],
      priceRange: "midden",
      description: "Duitse Pinot Noir met delicaat rood fruit, lichte rooktonen en elegante zuurgraad."
    },

    // --- Syrah / Shiraz ---
    {
      id: "syrah-rhone",
      name: "Syrah",
      fullName: "Syrah (Noordelijke Rhône)",
      type: "rood",
      grape: "Syrah",
      region: "Côtes du Rhône",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["zwarte peper", "olijven", "bramen", "leer"],
      priceRange: "midden-premium",
      description: "Krachtige Syrah met typische pepertoetsen, donker fruit en een rokerige, dierlijke complexiteit."
    },
    {
      id: "shiraz-barossa",
      name: "Shiraz",
      fullName: "Shiraz (Barossa Valley)",
      type: "rood",
      grape: "Shiraz",
      region: "Barossa Valley",
      country: "Australië",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 2,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["bramen", "chocolade", "vanille", "zwarte peper"],
      priceRange: "midden-premium",
      description: "Volle, intense Shiraz met rijpe bramen, zoet eikenhout en warme chocoladetonen. Australisch icoon."
    },
    {
      id: "shiraz-zuid-afrika",
      name: "Shiraz",
      fullName: "Shiraz (Stellenbosch)",
      type: "rood",
      grape: "Shiraz",
      region: "Stellenbosch",
      country: "Zuid-Afrika",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "zwarte peper", "rook", "lavendel"],
      priceRange: "midden",
      description: "Kruidige Zuid-Afrikaanse Shiraz met bramen, peper en een vleugje lavendel. Stevig maar toegankelijk."
    },

    // --- Tempranillo ---
    {
      id: "tempranillo-rioja-crianza",
      name: "Tempranillo",
      fullName: "Rioja Crianza",
      type: "rood",
      grape: "Tempranillo",
      region: "Rioja",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "vanille", "leer", "kruidnagel"],
      priceRange: "midden",
      description: "Klassieke Rioja Crianza met kersfruit, vanille van Amerikaanse eik en een warme, kruidige afdronk."
    },
    {
      id: "tempranillo-rioja-reserva",
      name: "Tempranillo",
      fullName: "Rioja Reserva",
      type: "rood",
      grape: "Tempranillo",
      region: "Rioja",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["gedroogde kersen", "leer", "tabak", "ceder"],
      priceRange: "midden-premium",
      description: "Gerijpte Rioja met gedroogd fruit, leer, tabak en cederhout. Complex en elegant met zachte tannines."
    },
    {
      id: "tempranillo-ribera",
      name: "Tempranillo",
      fullName: "Tinto Fino (Ribera del Duero)",
      type: "rood",
      grape: "Tempranillo",
      region: "Ribera del Duero",
      country: "Spanje",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "pruim", "toast", "drop"],
      priceRange: "midden-premium",
      description: "Krachtige Ribera del Duero met geconcentreerd donker fruit, toastige eik en een diepe kleur."
    },

    // --- Sangiovese ---
    {
      id: "sangiovese-chianti-classico",
      name: "Sangiovese",
      fullName: "Chianti Classico",
      type: "rood",
      grape: "Sangiovese",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 4,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["zure kersen", "tomaat", "kruiden", "tabak"],
      priceRange: "midden",
      description: "Typische Chianti met zure kersen, gedroogde kruiden en een levendige zuurgraad. Perfecte pastakompaan."
    },
    {
      id: "sangiovese-brunello",
      name: "Sangiovese",
      fullName: "Brunello di Montalcino",
      type: "rood",
      grape: "Sangiovese",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 5,
        tannin: 5,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "leer", "tabak", "gedroogde kruiden"],
      priceRange: "premium",
      description: "Majestueuze Brunello met intense kersen, leer en tabak. Behoeft jaren rijping om zijn volle potentieel te bereiken."
    },
    {
      id: "sangiovese-rosso-montalcino",
      name: "Sangiovese",
      fullName: "Rosso di Montalcino",
      type: "rood",
      grape: "Sangiovese",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "pruim", "violette", "aarde"],
      priceRange: "midden",
      description: "De jonge broer van Brunello: sappig, fruitig en direct toegankelijk. Uitstekend bij Italiaanse gerechten."
    },

    // --- Malbec ---
    {
      id: "malbec-mendoza",
      name: "Malbec",
      fullName: "Malbec (Mendoza)",
      type: "rood",
      grape: "Malbec",
      region: "Mendoza",
      country: "Argentinië",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["pruim", "bramen", "chocolade", "violette"],
      priceRange: "midden",
      description: "Sappige Malbec met donker fruit, subtiele chocolade en bloemige viooltoetsen. Ideaal bij rode vlees."
    },
    {
      id: "malbec-uco-valley",
      name: "Malbec",
      fullName: "Malbec (Uco Valley)",
      type: "rood",
      grape: "Malbec",
      region: "Uco Valley",
      country: "Argentinië",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["zwarte kersen", "lavendel", "mineralen", "cacao"],
      priceRange: "midden-premium",
      description: "Elegante hoogte-Malbec met meer frisheid, mineraliteit en bloemige complexiteit dan de klassieke Mendoza-stijl."
    },
    {
      id: "malbec-cahors",
      name: "Malbec",
      fullName: "Malbec (Cahors)",
      type: "rood",
      grape: "Malbec",
      region: "Cahors",
      country: "Frankrijk",
      profile: {
        body: 5,
        tannin: 5,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["zwarte pruim", "tabak", "aarde", "donker fruit"],
      priceRange: "midden",
      description: "De originele 'zwarte wijn' van Cahors: donker, tanninig en rustiek met diepe pruimentonen."
    },

    // --- Grenache ---
    {
      id: "grenache-chateauneuf",
      name: "Grenache",
      fullName: "Châteauneuf-du-Pape",
      type: "rood",
      grape: "Grenache",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["rijpe kersen", "kruiden", "lavendel", "garrigue"],
      priceRange: "premium",
      description: "Weelderige Châteauneuf met rijpe rode bessen, Provençaalse kruiden en warme, zonnige alcohol."
    },
    {
      id: "garnacha-campo-borja",
      name: "Garnacha",
      fullName: "Garnacha (Campo de Borja)",
      type: "rood",
      grape: "Grenache",
      region: "Campo de Borja",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 2,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["aardbeien", "frambozen", "zwarte peper", "rozemarijn"],
      priceRange: "budget",
      description: "Sappige, fruitgedreven Garnacha van oude wijnstokken. Geweldige waarde voor het geld."
    },

    // --- Nebbiolo ---
    {
      id: "nebbiolo-barolo",
      name: "Nebbiolo",
      fullName: "Barolo",
      type: "rood",
      grape: "Nebbiolo",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 5,
        acidity: 5,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rozen", "teer", "kersen", "truffel"],
      priceRange: "premium",
      description: "De 'koning der wijnen' uit Piemonte met elegante rozengeuren, intense tannines en een legendarisch rijpingspotentieel."
    },
    {
      id: "nebbiolo-barbaresco",
      name: "Nebbiolo",
      fullName: "Barbaresco",
      type: "rood",
      grape: "Nebbiolo",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 5,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rozen", "kersen", "kruiden", "leer"],
      priceRange: "premium",
      description: "De elegantere broer van Barolo met iets zachter tannines maar dezelfde bloemige, complexe charme."
    },
    {
      id: "nebbiolo-langhe",
      name: "Nebbiolo",
      fullName: "Langhe Nebbiolo",
      type: "rood",
      grape: "Nebbiolo",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "rozen", "specerijen", "aarde"],
      priceRange: "midden",
      description: "Toegankelijke Nebbiolo met het kenmerkende bloemige karakter maar zachter en eerder drinkklaar dan Barolo."
    },

    // --- Zinfandel ---
    {
      id: "zinfandel-california",
      name: "Zinfandel",
      fullName: "Zinfandel (Californië)",
      type: "rood",
      grape: "Zinfandel",
      region: "Sonoma County",
      country: "Verenigde Staten",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["bramen", "jam", "zwarte peper", "kaneel"],
      priceRange: "midden",
      description: "Rijpe, kruidig-fruitige Zinfandel met bramen, jam-achtige concentratie en een warme afdronk."
    },
    {
      id: "primitivo-puglia",
      name: "Primitivo",
      fullName: "Primitivo (Puglia)",
      type: "rood",
      grape: "Primitivo",
      region: "Puglia",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 2,
        sweetness: 2,
        alcohol: 5
      },
      flavors: ["donkere pruim", "rozijnen", "chocolade", "kaneel"],
      priceRange: "budget",
      description: "Volle, zwoele Primitivo met rijp donker fruit en een vleugje zoetheid. Populaire supermarktwijn."
    },

    // --- Pinotage ---
    {
      id: "pinotage-stellenbosch",
      name: "Pinotage",
      fullName: "Pinotage (Stellenbosch)",
      type: "rood",
      grape: "Pinotage",
      region: "Stellenbosch",
      country: "Zuid-Afrika",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["banaan", "rook", "pruim", "mokka"],
      priceRange: "midden",
      description: "Zuid-Afrikaans paradepaardje met unieke banaantoetsen, rookvlees en donker fruit. Nergens anders te vinden."
    },

    // --- Carmenère ---
    {
      id: "carmenere-chili",
      name: "Carménère",
      fullName: "Carménère (Chili)",
      type: "rood",
      grape: "Carménère",
      region: "Colchagua Valley",
      country: "Chili",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode paprika", "donker fruit", "specerijen", "groene peper"],
      priceRange: "midden",
      description: "Uniek Chileense druif met karakteristieke paprikatonen, donker fruit en zachte, kruidige tannines."
    },

    // --- Blends ---
    {
      id: "blend-bordeaux-medoc",
      name: "Bordeaux Blend",
      fullName: "Médoc (Bordeaux Blend)",
      type: "rood",
      grape: "Cabernet Sauvignon, Merlot",
      region: "Médoc",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cassis", "cederhout", "pruim", "grafiet"],
      priceRange: "midden-premium",
      description: "Klassieke Bordeaux-blend gedomineerd door Cabernet Sauvignon met elegantie, structuur en rijpingspotentieel."
    },
    {
      id: "blend-bordeaux-st-emilion",
      name: "Bordeaux Blend",
      fullName: "Saint-Émilion Grand Cru",
      type: "rood",
      grape: "Merlot, Cabernet Franc",
      region: "Saint-Émilion",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["pruim", "kersen", "violette", "truffel"],
      priceRange: "premium",
      description: "Merlot-gedomineerde Bordeaux-blend met fluwelige textuur, rijp fruit en aardse complexiteit."
    },
    {
      id: "blend-rhone-cdp",
      name: "Rhône Blend",
      fullName: "Côtes du Rhône Rouge",
      type: "rood",
      grape: "Grenache, Syrah, Mourvèdre",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode bessen", "kruiden", "peper", "lavendel"],
      priceRange: "budget",
      description: "Veelzijdige Rhône-blend met sappige rode bessen, garrigue-kruiden en zachte peper. Geweldig bij barbecue."
    },
    {
      id: "blend-super-tuscan",
      name: "Super Toscaan",
      fullName: "Super Toscaan (Toscane Blend)",
      type: "rood",
      grape: "Sangiovese, Cabernet Sauvignon, Merlot",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cassis", "kersen", "cederhout", "espresso"],
      priceRange: "premium",
      description: "Prestigieuze Toscaanse blend die Italiaanse elegantie combineert met internationale kracht en diepte."
    },
    {
      id: "blend-rioja-gran-reserva",
      name: "Rioja Blend",
      fullName: "Rioja Gran Reserva",
      type: "rood",
      grape: "Tempranillo, Garnacha, Graciano",
      region: "Rioja",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["gedroogd fruit", "vanille", "leer", "kokosnoot"],
      priceRange: "midden-premium",
      description: "Lang gerijpte Rioja met complexe gedroogde fruit, vanille van Amerikaanse eik en een fluwelen textuur."
    },
    {
      id: "blend-gsm-australia",
      name: "GSM Blend",
      fullName: "GSM Blend (Australië)",
      type: "rood",
      grape: "Grenache, Shiraz, Mourvèdre",
      region: "McLaren Vale",
      country: "Australië",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["pruim", "rode bessen", "chocolade", "kruidnagel"],
      priceRange: "midden",
      description: "Australische interpretatie van de Rhône-blend met rijp fruit, warme kruiden en een genereuze stijl."
    },
    {
      id: "blend-amarone",
      name: "Corvina Blend",
      fullName: "Amarone della Valpolicella",
      type: "rood",
      grape: "Corvina, Rondinella, Molinara",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 2,
        alcohol: 5
      },
      flavors: ["rozijnen", "donkere chocolade", "kersen", "espresso"],
      priceRange: "premium",
      description: "Majestueuze Amarone gemaakt van gedroogde druiven. Intens, vol en complex met rozijnen en bittere chocolade."
    },
    {
      id: "blend-valpolicella-ripasso",
      name: "Corvina Blend",
      fullName: "Valpolicella Ripasso",
      type: "rood",
      grape: "Corvina, Rondinella, Molinara",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "rozijnen", "amandel", "kruiden"],
      priceRange: "midden",
      description: "De 'baby Amarone': gemaakt door hergisting op Amarone-droesem, wat extra rijkdom en diepte geeft."
    },
    {
      id: "blend-douro-tinto",
      name: "Douro Blend",
      fullName: "Douro Tinto",
      type: "rood",
      grape: "Touriga Nacional, Tinta Roriz, Touriga Franca",
      region: "Douro",
      country: "Portugal",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "violette", "leisteen", "kruiden"],
      priceRange: "midden",
      description: "Krachtige Portugese blend uit het Douro-dal met intense donkere vruchten en minerale tonen."
    },
    {
      id: "blend-cotes-provence-rouge",
      name: "Provence Blend",
      fullName: "Côtes de Provence Rouge",
      type: "rood",
      grape: "Grenache, Syrah, Cinsault",
      region: "Provence",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode bessen", "garrigue", "thyme", "lavendel"],
      priceRange: "midden",
      description: "Zonnige rode Provence-blend met aromatische kruiden, rood fruit en mediterrane charme."
    },
    {
      id: "blend-priorat",
      name: "Priorat Blend",
      fullName: "Priorat",
      type: "rood",
      grape: "Garnacha, Cariñena",
      region: "Priorat",
      country: "Spanje",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["zwarte kersen", "mineralen", "leisteen", "zwarte peper"],
      priceRange: "premium",
      description: "Intense, mineralige wijn van oude wijnstokken op leistenen bodems. Donker fruit met rokerige diepte."
    },
    {
      id: "montepulciano-abruzzo",
      name: "Montepulciano",
      fullName: "Montepulciano d'Abruzzo",
      type: "rood",
      grape: "Montepulciano",
      region: "Abruzzo",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "pruim", "kruiden", "aarde"],
      priceRange: "budget",
      description: "Fruitige, ongecompliceerde rode wijn met sappige kersen en zachte tannines. Perfecte dagelijkse tafelwijn."
    },
    {
      id: "nero-avola-sicilie",
      name: "Nero d'Avola",
      fullName: "Nero d'Avola (Sicilië)",
      type: "rood",
      grape: "Nero d'Avola",
      region: "Sicilië",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["donkere pruim", "zwarte kersen", "specerijen", "chocolade"],
      priceRange: "budget",
      description: "Volle Siciliaanse wijn met rijp donker fruit en warme kruiden. Uitstekende prijs-kwaliteitverhouding."
    },
    {
      id: "touriga-nacional-dao",
      name: "Touriga Nacional",
      fullName: "Touriga Nacional (Dão)",
      type: "rood",
      grape: "Touriga Nacional",
      region: "Dão",
      country: "Portugal",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["violette", "bramen", "rozemarijn", "donkere chocolade"],
      priceRange: "midden",
      description: "Elegante Portugese rode wijn met intens bloemig bouquet, donker fruit en fijne tannines."
    },

    // ============================================================
    // WITTE WIJNEN (~45 stuks)
    // ============================================================

    // --- Chardonnay ---
    {
      id: "chardonnay-bourgogne-oaked",
      name: "Chardonnay",
      fullName: "Chardonnay (Bourgogne, Gerijpt op Eik)",
      type: "wit",
      grape: "Chardonnay",
      region: "Bourgogne",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["boter", "vanille", "brioche", "gele appel"],
      priceRange: "midden-premium",
      description: "Rijke, romige Bourgogne-Chardonnay met boterige textuur, vanille van eikenhout en elegante mineraliteit."
    },
    {
      id: "chardonnay-chablis",
      name: "Chardonnay",
      fullName: "Chablis (Ongewoerd)",
      type: "wit",
      grape: "Chardonnay",
      region: "Chablis",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "citrus", "krijt", "mineralen"],
      priceRange: "midden-premium",
      description: "Strakke, minerale Chablis zonder houtrijping. Pure citrus en groene appel met een steenachtige mineraliteit."
    },
    {
      id: "chardonnay-california",
      name: "Chardonnay",
      fullName: "Chardonnay (Californië)",
      type: "wit",
      grape: "Chardonnay",
      region: "Californië",
      country: "Verenigde Staten",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["tropisch fruit", "vanille", "boter", "toast"],
      priceRange: "midden",
      description: "Volle, ronde Californische Chardonnay met tropisch fruit, boter en rijke eikenhouttonen."
    },
    {
      id: "chardonnay-australie-unoaked",
      name: "Chardonnay",
      fullName: "Chardonnay (Australië, Ongewoerd)",
      type: "wit",
      grape: "Chardonnay",
      region: "Adelaide Hills",
      country: "Australië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["perzik", "nectarine", "citrus", "witte bloemen"],
      priceRange: "midden",
      description: "Frisse, ongewoerde Australische Chardonnay met steenfruit, citrus en bloemige toetsen."
    },

    // --- Sauvignon Blanc ---
    {
      id: "sauv-blanc-loire",
      name: "Sauvignon Blanc",
      fullName: "Sancerre",
      type: "wit",
      grape: "Sauvignon Blanc",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["grapefruit", "vuurstenen", "kruisbessen", "witte bloemen"],
      priceRange: "midden-premium",
      description: "Elegante Sancerre met vuursteen-mineraliteit, scherpe grapefruit en een lange, droge afdronk."
    },
    {
      id: "sauv-blanc-marlborough",
      name: "Sauvignon Blanc",
      fullName: "Sauvignon Blanc (Marlborough)",
      type: "wit",
      grape: "Sauvignon Blanc",
      region: "Marlborough",
      country: "Nieuw-Zeeland",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["passievrucht", "limoen", "gras", "jalapeño"],
      priceRange: "midden",
      description: "Explosief aromatische Sauvignon Blanc met passievrucht, limoen en kenmerkende grastoetsen."
    },
    {
      id: "sauv-blanc-bordeaux",
      name: "Sauvignon Blanc",
      fullName: "Bordeaux Blanc",
      type: "wit",
      grape: "Sauvignon Blanc, Sémillon",
      region: "Bordeaux",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "witte perzik", "buxus", "acacia"],
      priceRange: "midden",
      description: "Verfijnde witte Bordeaux met Sauvignon Blanc-frisheid en Sémillon-rijkdom. Elegant en gebalanceerd."
    },
    {
      id: "sauv-blanc-zuid-afrika",
      name: "Sauvignon Blanc",
      fullName: "Sauvignon Blanc (Kaap)",
      type: "wit",
      grape: "Sauvignon Blanc",
      region: "Elgin",
      country: "Zuid-Afrika",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene vijg", "kruisbessen", "mineralen", "citrus"],
      priceRange: "budget",
      description: "Verfrissende Zuid-Afrikaanse Sauvignon Blanc met tropische en groene tonen. Uitstekende waarde."
    },

    // --- Riesling ---
    {
      id: "riesling-mosel-droog",
      name: "Riesling",
      fullName: "Riesling Trocken (Moezel)",
      type: "wit",
      grape: "Riesling",
      region: "Moezel",
      country: "Duitsland",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "limoen", "leisteen", "petroleum"],
      priceRange: "midden",
      description: "Droge Moezel-Riesling met laserscherpe zuurgraad, leistenmineraliteit en fijne citrusaroma's."
    },
    {
      id: "riesling-mosel-halfzoet",
      name: "Riesling",
      fullName: "Riesling Kabinett (Moezel)",
      type: "wit",
      grape: "Riesling",
      region: "Moezel",
      country: "Duitsland",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 5,
        sweetness: 3,
        alcohol: 2
      },
      flavors: ["perzik", "abrikoos", "honing", "limoen"],
      priceRange: "midden",
      description: "Lichtzoete Kabinett-Riesling met een prachtige balans tussen restzoetheid en verfrissende zuurgraad."
    },
    {
      id: "riesling-elzas",
      name: "Riesling",
      fullName: "Riesling (Elzas)",
      type: "wit",
      grape: "Riesling",
      region: "Elzas",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["citrus", "witte bloemen", "petroleum", "mineralen"],
      priceRange: "midden",
      description: "Droge, volle Elzas-Riesling met meer body dan Duitse varianten. Citrus, bloemen en mineraliteit."
    },
    {
      id: "riesling-australie",
      name: "Riesling",
      fullName: "Riesling (Clare Valley)",
      type: "wit",
      grape: "Riesling",
      region: "Clare Valley",
      country: "Australië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["limoen", "toast", "petroleum", "bloesem"],
      priceRange: "midden",
      description: "Strakke, droge Australische Riesling met intense limoen en het vermogen om prachtig te rijpen."
    },

    // --- Pinot Grigio / Pinot Gris ---
    {
      id: "pinot-grigio-veneto",
      name: "Pinot Grigio",
      fullName: "Pinot Grigio (Veneto)",
      type: "wit",
      grape: "Pinot Grigio",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["peer", "groene appel", "amandel", "citrus"],
      priceRange: "budget",
      description: "Lichte, verfrissende Pinot Grigio. De perfecte zomerwijn bij lichte salades en vis."
    },
    {
      id: "pinot-grigio-alto-adige",
      name: "Pinot Grigio",
      fullName: "Pinot Grigio (Alto Adige)",
      type: "wit",
      grape: "Pinot Grigio",
      region: "Alto Adige",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["witte perzik", "peer", "mineralen", "kruiden"],
      priceRange: "midden",
      description: "Complexere Pinot Grigio uit de koele bergen van Alto Adige. Meer diepte en mineraliteit dan de Veneto-stijl."
    },
    {
      id: "pinot-gris-elzas",
      name: "Pinot Gris",
      fullName: "Pinot Gris (Elzas)",
      type: "wit",
      grape: "Pinot Gris",
      region: "Elzas",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 4
      },
      flavors: ["honing", "abrikoos", "gember", "noten"],
      priceRange: "midden",
      description: "Volle, rijke Pinot Gris uit de Elzas met honingachtige toetsen, abrikoos en een licht kruidige neus."
    },

    // --- Gewürztraminer ---
    {
      id: "gewurztraminer-elzas",
      name: "Gewürztraminer",
      fullName: "Gewürztraminer (Elzas)",
      type: "wit",
      grape: "Gewürztraminer",
      region: "Elzas",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 3,
        alcohol: 4
      },
      flavors: ["lychee", "rozen", "gember", "muskaat"],
      priceRange: "midden-premium",
      description: "Exotische, geurige wijn met intens lychee-aroma, rozenblaadjes en kruidige gember. Uniek en onvergetelijk."
    },
    {
      id: "gewurztraminer-alto-adige",
      name: "Gewürztraminer",
      fullName: "Gewürztraminer (Alto Adige)",
      type: "wit",
      grape: "Gewürztraminer",
      region: "Alto Adige",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 4
      },
      flavors: ["lychee", "rozen", "peer", "specerijen"],
      priceRange: "midden",
      description: "Iets ingetogener dan de Elzas-versie, met verfijnde bloemige en fruitige aroma's en goede frisheid."
    },

    // --- Viognier ---
    {
      id: "viognier-rhone",
      name: "Viognier",
      fullName: "Viognier (Condrieu)",
      type: "wit",
      grape: "Viognier",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["abrikoos", "perzik", "jasmijn", "muskaat"],
      priceRange: "premium",
      description: "Weelderige, bloemige Viognier met intense abrikoos, jasmijn en een oliige, volle textuur."
    },
    {
      id: "viognier-languedoc",
      name: "Viognier",
      fullName: "Viognier (Languedoc)",
      type: "wit",
      grape: "Viognier",
      region: "Languedoc",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 2,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["perzik", "abrikoos", "witte bloemen", "amandel"],
      priceRange: "budget",
      description: "Fruitige, toegankelijke Viognier met steenfruit en bloemengeuren. Goede prijs-kwaliteit uit de Languedoc."
    },

    // --- Grüner Veltliner ---
    {
      id: "gruner-veltliner-wachau",
      name: "Grüner Veltliner",
      fullName: "Grüner Veltliner (Wachau)",
      type: "wit",
      grape: "Grüner Veltliner",
      region: "Wachau",
      country: "Oostenrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["witte peper", "linzen", "groene appel", "citrus"],
      priceRange: "midden",
      description: "Typisch Oostenrijkse witte wijn met kenmerkende witte pepertoets, frisheid en minerale diepte."
    },
    {
      id: "gruner-veltliner-niederosterreich",
      name: "Grüner Veltliner",
      fullName: "Grüner Veltliner (Niederösterreich)",
      type: "wit",
      grape: "Grüner Veltliner",
      region: "Niederösterreich",
      country: "Oostenrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "witte peper", "peer", "kruiden"],
      priceRange: "budget",
      description: "Lichtere Grüner Veltliner, fris en ongecompliceerd. Perfect als aperitief of bij lichte gerechten."
    },

    // --- Albariño ---
    {
      id: "albarino-rias-baixas",
      name: "Albariño",
      fullName: "Albariño (Rías Baixas)",
      type: "wit",
      grape: "Albariño",
      region: "Rías Baixas",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["perzik", "abrikoos", "citrus", "zeezout"],
      priceRange: "midden",
      description: "Verfrissende Galicische witte wijn met steenfruit, citrus en een ziltig minerale afdronk. Ideaal bij zeevruchten."
    },

    // --- Vermentino ---
    {
      id: "vermentino-sardinie",
      name: "Vermentino",
      fullName: "Vermentino di Sardegna",
      type: "wit",
      grape: "Vermentino",
      region: "Sardinië",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["limoen", "groene appel", "amandel", "kruiden"],
      priceRange: "budget",
      description: "Lichte, Mediterrane witte wijn met citrus, amandel en een aangename bitterheid in de afdronk."
    },
    {
      id: "vermentino-provence",
      name: "Vermentino",
      fullName: "Vermentino / Rolle (Provence)",
      type: "wit",
      grape: "Vermentino",
      region: "Provence",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["peer", "witte bloemen", "anijs", "citrus"],
      priceRange: "midden",
      description: "Zonnige Provençaalse witte wijn met bloemige en fruitige aroma's. Prachtig als terrasdrankje."
    },

    // --- Chenin Blanc ---
    {
      id: "chenin-blanc-loire",
      name: "Chenin Blanc",
      fullName: "Vouvray Sec",
      type: "wit",
      grape: "Chenin Blanc",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["appel", "kwee", "honing", "bloesem"],
      priceRange: "midden",
      description: "Droge Loire Chenin Blanc met appelachtig fruit, kweetoetsen en een honingachtige rijkdom."
    },
    {
      id: "chenin-blanc-zuid-afrika",
      name: "Chenin Blanc",
      fullName: "Chenin Blanc (Stellenbosch)",
      type: "wit",
      grape: "Chenin Blanc",
      region: "Stellenbosch",
      country: "Zuid-Afrika",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["tropisch fruit", "meloen", "guave", "honing"],
      priceRange: "budget",
      description: "Veelzijdige Zuid-Afrikaanse Chenin Blanc met tropisch fruit en een hint van honing. Dagelijks drinkplezier."
    },

    // --- Muscadet ---
    {
      id: "muscadet-loire",
      name: "Muscadet",
      fullName: "Muscadet Sèvre et Maine sur Lie",
      type: "wit",
      grape: "Melon de Bourgogne",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "groene appel", "gist", "zeezout"],
      priceRange: "budget",
      description: "Lichte, scherpe Loire-wijn met citrus en een licht gistachtige textuur door sur lie-rijping. Perfect bij oesters."
    },

    // --- Torrontés ---
    {
      id: "torrontes-salta",
      name: "Torrontés",
      fullName: "Torrontés (Salta)",
      type: "wit",
      grape: "Torrontés",
      region: "Salta",
      country: "Argentinië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rozen", "lychee", "sinaasappelbloesem", "citrus"],
      priceRange: "budget",
      description: "Aromatische Argentijnse witte wijn met intense bloemige geuren. Droog ondanks het geurige karakter."
    },

    // --- Overige witte wijnen ---
    {
      id: "verdejo-rueda",
      name: "Verdejo",
      fullName: "Verdejo (Rueda)",
      type: "wit",
      grape: "Verdejo",
      region: "Rueda",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["limoen", "venkel", "groene kruiden", "peer"],
      priceRange: "budget",
      description: "Aromatische Spaanse witte wijn met kruidige venkeltoetsen en verfrissende citrus. Uitstekende waarde."
    },
    {
      id: "soave-classico",
      name: "Garganega",
      fullName: "Soave Classico",
      type: "wit",
      grape: "Garganega",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["perzik", "amandel", "honingdauw", "citrus"],
      priceRange: "budget",
      description: "Zachte, fruitige Italiaanse witte wijn met subtiele amandeltoetsen. Veelzijdig bij lichte maaltijden."
    },
    {
      id: "gavi-piemonte",
      name: "Cortese",
      fullName: "Gavi di Gavi",
      type: "wit",
      grape: "Cortese",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "groene appel", "amandel", "witte bloemen"],
      priceRange: "midden",
      description: "Elegante Piemontese witte wijn met citrus, lichte amandel en een strakke mineraliteit."
    },
    {
      id: "trebbiano-abruzzo",
      name: "Trebbiano",
      fullName: "Trebbiano d'Abruzzo",
      type: "wit",
      grape: "Trebbiano",
      region: "Abruzzo",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "groene appel", "bloemen", "amandel"],
      priceRange: "budget",
      description: "Eenvoudige, verfrissende Italiaanse witte wijn. Neutraal van smaak, ideaal bij vis en lichte pasta."
    },
    {
      id: "white-rioja",
      name: "Viura",
      fullName: "Rioja Blanco (Gerijpt)",
      type: "wit",
      grape: "Viura",
      region: "Rioja",
      country: "Spanje",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["abrikoos", "hazelnoot", "vanille", "kamille"],
      priceRange: "midden",
      description: "Gerijpte witte Rioja met nootachtige, honingzoete tonen en een romige textuur. Een ondergewaardeerde klassieker."
    },
    {
      id: "fiano-campania",
      name: "Fiano",
      fullName: "Fiano di Avellino",
      type: "wit",
      grape: "Fiano",
      region: "Campanië",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["hazelnoot", "peer", "honing", "kruiden"],
      priceRange: "midden",
      description: "Complexe Zuid-Italiaanse witte wijn met nootachtige aroma's, steenfruit en kruidige ondertonen."
    },
    {
      id: "assyrtiko-santorini",
      name: "Assyrtiko",
      fullName: "Assyrtiko (Santorini)",
      type: "wit",
      grape: "Assyrtiko",
      region: "Santorini",
      country: "Griekenland",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["citrus", "mineralen", "zeezout", "limoen"],
      priceRange: "midden-premium",
      description: "Strakke, minerale Griekse witte wijn van vulkanische bodem. Intense citrus met een ziltig karakter."
    },

    // ============================================================
    // ROSÉ WIJNEN (~15 stuks)
    // ============================================================

    {
      id: "rose-provence-pale",
      name: "Provence Rosé",
      fullName: "Côtes de Provence Rosé (Pale Style)",
      type: "rosé",
      grape: "Grenache, Cinsault, Syrah",
      region: "Provence",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["aardbeien", "perzik", "bloemen", "citrus"],
      priceRange: "midden",
      description: "Bleekroze Provence-rosé met delicaat aardbei, witte perzik en bloementoetsen. De ultieme zomerwijn."
    },
    {
      id: "rose-provence-premium",
      name: "Provence Rosé",
      fullName: "Bandol Rosé",
      type: "rosé",
      grape: "Mourvèdre, Grenache, Cinsault",
      region: "Bandol",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode bessen", "kruiden", "mineralen", "witte peper"],
      priceRange: "midden-premium",
      description: "Serieuze rosé uit Bandol met meer structuur en diepte dan standaard Provence. Mourvèdre geeft karakter."
    },
    {
      id: "rose-tavel",
      name: "Tavel Rosé",
      fullName: "Tavel",
      type: "rosé",
      grape: "Grenache, Cinsault, Syrah",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["frambozen", "aardbeien", "kruiden", "sinaasappelschil"],
      priceRange: "midden",
      description: "De meest serieuze rosé van Frankrijk: voller van smaak, dieper van kleur en uitstekend bij maaltijden."
    },
    {
      id: "rose-navarra",
      name: "Garnacha Rosé",
      fullName: "Rosado de Navarra",
      type: "rosé",
      grape: "Garnacha",
      region: "Navarra",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["aardbeien", "frambozen", "watermeloen", "kruiden"],
      priceRange: "budget",
      description: "Fruitige Spaanse rosé met sappige aardbei en framboos. Verfrissend en betaalbaar."
    },
    {
      id: "rose-pinot-noir",
      name: "Pinot Noir Rosé",
      fullName: "Rosé de Pinot Noir (Bourgogne)",
      type: "rosé",
      grape: "Pinot Noir",
      region: "Bourgogne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["rode kersen", "frambozen", "bloemen", "citrus"],
      priceRange: "midden",
      description: "Elegante rosé van Pinot Noir met fijn rood fruit en levendige zuurgraad. Verfijnd en verfrissend."
    },
    {
      id: "rose-syrah",
      name: "Syrah Rosé",
      fullName: "Syrah Rosé (Languedoc)",
      type: "rosé",
      grape: "Syrah",
      region: "Languedoc",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode bessen", "peper", "lavendel", "kruiden"],
      priceRange: "budget",
      description: "Kruidig-fruitige rosé van Syrah uit de Languedoc met rode bessen en een vleugje zwarte peper."
    },
    {
      id: "rose-tempranillo",
      name: "Tempranillo Rosé",
      fullName: "Rosado (Rioja)",
      type: "rosé",
      grape: "Tempranillo, Garnacha",
      region: "Rioja",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "aardbeien", "kruiden", "bloemen"],
      priceRange: "budget",
      description: "Frisse Spaanse rosé met kersfruit en aardbei. Veelzijdig en uitnodigend als aperitief."
    },
    {
      id: "rose-sangiovese",
      name: "Sangiovese Rosé",
      fullName: "Rosato di Toscana",
      type: "rosé",
      grape: "Sangiovese",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["watermeloen", "kersen", "kruiden", "citrus"],
      priceRange: "midden",
      description: "Levendige Toscaanse rosé met frisse zuren, watermeloen en een licht kruidig karakter."
    },
    {
      id: "rose-grenache-cinsault",
      name: "Grenache-Cinsault Rosé",
      fullName: "IGP Pays d'Oc Rosé",
      type: "rosé",
      grape: "Grenache, Cinsault",
      region: "Languedoc",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["frambozen", "granaatappel", "bloemen", "citrus"],
      priceRange: "budget",
      description: "Goedkope maar charmante Zuid-Franse rosé. Ideaal voor dagelijks gebruik en barbecues."
    },
    {
      id: "rose-cabernet",
      name: "Cabernet Sauvignon Rosé",
      fullName: "Cabernet Sauvignon Rosé (Chili)",
      type: "rosé",
      grape: "Cabernet Sauvignon",
      region: "Valle Central",
      country: "Chili",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 3
      },
      flavors: ["aardbei", "rode bes", "watermeloen", "bloemen"],
      priceRange: "budget",
      description: "Fruitige, licht zoete rosé uit Chili. Populaire supermarktkeuze voor informele gelegenheden."
    },
    {
      id: "rose-merlot-italien",
      name: "Merlot Rosé",
      fullName: "Merlot Rosato (Veneto)",
      type: "rosé",
      grape: "Merlot",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["rode kersen", "frambozen", "bloesem", "amandel"],
      priceRange: "budget",
      description: "Zachte Italiaanse rosé met sappig kersfruit en een subtiele amandeltoon. Ongecompliceerd genot."
    },
    {
      id: "rose-pinotage",
      name: "Pinotage Rosé",
      fullName: "Pinotage Rosé (Kaap)",
      type: "rosé",
      grape: "Pinotage",
      region: "Western Cape",
      country: "Zuid-Afrika",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 3
      },
      flavors: ["aardbei", "tropisch fruit", "katoensuiker", "bloemen"],
      priceRange: "budget",
      description: "Fruitige, licht zoete rosé van Zuid-Afrika's eigen druif. Verfrissend en eenvoudig te combineren."
    },
    {
      id: "rose-anjou",
      name: "Cabernet d'Anjou",
      fullName: "Rosé d'Anjou",
      type: "rosé",
      grape: "Cabernet Franc, Cabernet Sauvignon",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 3,
        alcohol: 3
      },
      flavors: ["aardbei", "frambozen", "bloemen", "snoep"],
      priceRange: "budget",
      description: "Halfzoete Loire-rosé met sappig zomerfruit. Populaire supermarktwijn voor wie van een iets zoetere stijl houdt."
    },
    {
      id: "rose-zinfandel",
      name: "White Zinfandel",
      fullName: "White Zinfandel (Californië)",
      type: "rosé",
      grape: "Zinfandel",
      region: "Californië",
      country: "Verenigde Staten",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 2,
        sweetness: 3,
        alcohol: 2
      },
      flavors: ["aardbei", "suikerspin", "watermeloen", "framboos"],
      priceRange: "budget",
      description: "Licht zoete, fruitige rosé. Eenvoudig en verfrissend, populair als instapwijn."
    },

    // ============================================================
    // MOUSSERENDE WIJNEN (~20 stuks)
    // ============================================================

    // --- Champagne ---
    {
      id: "champagne-brut-nv",
      name: "Champagne",
      fullName: "Champagne Brut Non-Vintage",
      type: "mousserend",
      grape: "Chardonnay, Pinot Noir, Pinot Meunier",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "brioche", "citrus", "toast"],
      priceRange: "premium",
      description: "Klassieke Champagne met fijne bubbels, brioche-gisttoetsen en heldere citrus. Het ultieme feestdrankje."
    },
    {
      id: "champagne-blanc-de-blancs",
      name: "Champagne",
      fullName: "Champagne Blanc de Blancs",
      type: "mousserend",
      grape: "Chardonnay",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "krijt", "witte bloemen", "brioche"],
      priceRange: "premium",
      description: "Elegante Champagne van uitsluitend Chardonnay. Strak, mineraal en verfijnd met een lange, elegante afdronk."
    },
    {
      id: "champagne-blanc-de-noirs",
      name: "Champagne",
      fullName: "Champagne Blanc de Noirs",
      type: "mousserend",
      grape: "Pinot Noir, Pinot Meunier",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["rode bessen", "brioche", "hazelnoot", "peer"],
      priceRange: "premium",
      description: "Volle Champagne van rode druiven, wit gevinifieerd. Meer body en rijkdom dan standaard brut."
    },
    {
      id: "champagne-rose",
      name: "Champagne Rosé",
      fullName: "Champagne Rosé Brut",
      type: "mousserend",
      grape: "Pinot Noir, Chardonnay",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["frambozen", "aardbeien", "brioche", "bloemen"],
      priceRange: "premium",
      description: "Feestelijke roze Champagne met rood fruit, fijne bubbels en een elegante mousse. Prachtig aan tafel."
    },
    {
      id: "champagne-vintage",
      name: "Champagne",
      fullName: "Champagne Millésimé (Vintage)",
      type: "mousserend",
      grape: "Chardonnay, Pinot Noir",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["toast", "hazelnoot", "honing", "citrus"],
      priceRange: "premium",
      description: "Jaargang-Champagne met extra complexiteit door langere rijping. Noten van toast, honing en noten."
    },

    // --- Cava ---
    {
      id: "cava-brut",
      name: "Cava",
      fullName: "Cava Brut",
      type: "mousserend",
      grape: "Macabeo, Xarel·lo, Parellada",
      region: "Penedès",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "citrus", "amandel", "gist"],
      priceRange: "budget",
      description: "Verfrissende Spaanse mousserende wijn volgens de traditionele methode. Uitstekende prijs-kwaliteit als alternatief voor Champagne."
    },
    {
      id: "cava-reserva",
      name: "Cava",
      fullName: "Cava Reserva",
      type: "mousserend",
      grape: "Macabeo, Xarel·lo, Parellada",
      region: "Penedès",
      country: "Spanje",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["brioche", "hazelnoot", "peer", "toast"],
      priceRange: "midden",
      description: "Langer gerijpte Cava met meer complexiteit. Toastige, nootachtige aroma's naast helder fruit."
    },
    {
      id: "cava-rose",
      name: "Cava Rosé",
      fullName: "Cava Rosado Brut",
      type: "mousserend",
      grape: "Garnacha, Monastrell, Trepat",
      region: "Penedès",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["frambozen", "aardbei", "bloemen", "citrus"],
      priceRange: "budget",
      description: "Feestelijke roze bubbels uit Spanje. Fruitig, vrolijk en een fractie van de prijs van rosé Champagne."
    },

    // --- Prosecco ---
    {
      id: "prosecco-brut",
      name: "Prosecco",
      fullName: "Prosecco Brut (Veneto)",
      type: "mousserend",
      grape: "Glera",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 3
      },
      flavors: ["groene appel", "peer", "witte bloemen", "amandel"],
      priceRange: "budget",
      description: "Lichte, fruitige Italiaanse bubbels met peer en bloemige toetsen. Populairste aperitief ter wereld."
    },
    {
      id: "prosecco-superiore",
      name: "Prosecco",
      fullName: "Prosecco Superiore DOCG (Conegliano-Valdobbiadene)",
      type: "mousserend",
      grape: "Glera",
      region: "Conegliano-Valdobbiadene",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 3
      },
      flavors: ["witte perzik", "peer", "acacia", "mineralen"],
      priceRange: "midden",
      description: "Premium Prosecco uit het heuvelachtige DOCG-gebied. Complexer en eleganter dan standaard Prosecco."
    },
    {
      id: "prosecco-rose",
      name: "Prosecco Rosé",
      fullName: "Prosecco Rosé DOC",
      type: "mousserend",
      grape: "Glera, Pinot Noir",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 3
      },
      flavors: ["aardbei", "frambozen", "peer", "bloemen"],
      priceRange: "budget",
      description: "Charmante roze Prosecco met delicaat rood fruit en bloemige bubbels. Perfect voor feestelijke momenten."
    },

    // --- Crémant ---
    {
      id: "cremant-loire",
      name: "Crémant",
      fullName: "Crémant de Loire",
      type: "mousserend",
      grape: "Chenin Blanc, Chardonnay",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["appel", "peer", "gist", "citrus"],
      priceRange: "midden",
      description: "Elegante Franse bubbels volgens de traditionele methode. Champagnekwaliteit voor een lagere prijs."
    },
    {
      id: "cremant-alsace",
      name: "Crémant",
      fullName: "Crémant d'Alsace",
      type: "mousserend",
      grape: "Pinot Blanc, Riesling, Pinot Gris",
      region: "Elzas",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "peer", "bloemen", "toast"],
      priceRange: "midden",
      description: "Verfijnde Crémant uit de Elzas met fijne perlage en fruitige aroma's. Excellent als aperitief."
    },
    {
      id: "cremant-bourgogne",
      name: "Crémant",
      fullName: "Crémant de Bourgogne",
      type: "mousserend",
      grape: "Chardonnay, Pinot Noir",
      region: "Bourgogne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "brioche", "peer", "amandel"],
      priceRange: "midden",
      description: "Bourgondische bubbels van dezelfde druiven als Champagne. Romiger en toegankelijker met fijne bubbels."
    },

    // --- Sekt ---
    {
      id: "sekt-riesling",
      name: "Sekt",
      fullName: "Riesling Sekt Brut",
      type: "mousserend",
      grape: "Riesling",
      region: "Rheinhessen",
      country: "Duitsland",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["groene appel", "limoen", "gist", "mineralen"],
      priceRange: "midden",
      description: "Duitse mousserende Riesling met scherpe citrus, mineraliteit en een verfijnde mousse."
    },
    {
      id: "sekt-winzersekt",
      name: "Winzersekt",
      fullName: "Winzersekt Pinot Brut Nature",
      type: "mousserend",
      grape: "Pinot Noir, Pinot Blanc",
      region: "Pfalz",
      country: "Duitsland",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "toast", "rode bessen", "gist"],
      priceRange: "midden-premium",
      description: "Ambachtelijke Duitse mousserende wijn volgens de traditionele methode. Droog, complex en ondergewaardeerd."
    },

    // --- Overig mousserend ---
    {
      id: "franciacorta",
      name: "Franciacorta",
      fullName: "Franciacorta Brut DOCG",
      type: "mousserend",
      grape: "Chardonnay, Pinot Noir",
      region: "Lombardije",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["brioche", "hazelnoot", "citrus", "amandel"],
      priceRange: "premium",
      description: "Italië's antwoord op Champagne, gemaakt volgens dezelfde methode. Elegante bubbels met complexe gisttoetsen."
    },
    {
      id: "asti-spumante",
      name: "Asti Spumante",
      fullName: "Asti Spumante DOCG",
      type: "mousserend",
      grape: "Moscato Bianco",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 3,
        sweetness: 4,
        alcohol: 1
      },
      flavors: ["druif", "perzik", "oranjebloesem", "honing"],
      priceRange: "budget",
      description: "Zoete, licht mousserende wijn met aromatische druif- en perzikaroma's. Laag alcohol, feestelijk en toegankelijk."
    },

    // ============================================================
    // DESSERTWIJNEN (~15 stuks)
    // ============================================================

    // --- Sauternes ---
    {
      id: "sauternes",
      name: "Sauternes",
      fullName: "Sauternes",
      type: "dessert",
      grape: "Sémillon, Sauvignon Blanc",
      region: "Bordeaux",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 4,
        sweetness: 5,
        alcohol: 4
      },
      flavors: ["abrikoos", "honing", "saffraan", "crème brûlée"],
      priceRange: "premium",
      description: "Majestueuze zoete wijn door edele rotting. Intens honingzoet met abrikoos, saffraan en een eindeloze afdronk."
    },
    {
      id: "sauternes-barsac",
      name: "Barsac",
      fullName: "Barsac (Sauternes)",
      type: "dessert",
      grape: "Sémillon, Sauvignon Blanc",
      region: "Bordeaux",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 5,
        alcohol: 4
      },
      flavors: ["abrikoos", "perzik", "citrus", "honing"],
      priceRange: "midden-premium",
      description: "Iets lichter en frisser dan Sauternes, met elegante honingtoetsen en levendige citrus. Verfijnd zoet."
    },

    // --- Tokaji ---
    {
      id: "tokaji-aszu-5",
      name: "Tokaji",
      fullName: "Tokaji Aszú 5 Puttonyos",
      type: "dessert",
      grape: "Furmint, Hárslevelű",
      region: "Tokaj",
      country: "Hongarije",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 5,
        sweetness: 5,
        alcohol: 3
      },
      flavors: ["gedroogde abrikoos", "honing", "sinaasappelschil", "karamel"],
      priceRange: "premium",
      description: "Legendarische Hongaarse dessertwijn met explosieve abrikoos, honing en een messcherpe zuurgraad die de zoetheid balanceert."
    },
    {
      id: "tokaji-late-harvest",
      name: "Tokaji",
      fullName: "Tokaji Késői Szüretelésű (Late Harvest)",
      type: "dessert",
      grape: "Furmint",
      region: "Tokaj",
      country: "Hongarije",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 4,
        alcohol: 3
      },
      flavors: ["abrikoos", "honing", "citrus", "gember"],
      priceRange: "midden",
      description: "Toegankelijkere, minder intense versie van Tokaji. Honingzoet met abrikoos en een frisse zuurlijn."
    },

    // --- Port ---
    {
      id: "port-ruby",
      name: "Port",
      fullName: "Ruby Port",
      type: "dessert",
      grape: "Touriga Nacional, Tinta Roriz, Touriga Franca",
      region: "Douro",
      country: "Portugal",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 2,
        sweetness: 4,
        alcohol: 5
      },
      flavors: ["bramen", "kersen", "chocolade", "kruiden"],
      priceRange: "midden",
      description: "Rijke, fruitige versterkte wijn met intense donkere vruchten en chocolade. Klassiek bij kaas of chocoladedesserts."
    },
    {
      id: "port-tawny-10",
      name: "Port",
      fullName: "Tawny Port 10 Years",
      type: "dessert",
      grape: "Touriga Nacional, Tinta Roriz, Touriga Franca",
      region: "Douro",
      country: "Portugal",
      profile: {
        body: 4,
        tannin: 2,
        acidity: 3,
        sweetness: 4,
        alcohol: 5
      },
      flavors: ["karamel", "noten", "gedroogd fruit", "vanille"],
      priceRange: "midden-premium",
      description: "Gerijpte Tawny Port met karamel, walnoten en gedroogd fruit. Nootachtig, complex en betoverend."
    },
    {
      id: "port-vintage",
      name: "Port",
      fullName: "Vintage Port (Vintage)",
      type: "dessert",
      grape: "Touriga Nacional, Tinta Roriz, Touriga Franca",
      region: "Douro",
      country: "Portugal",
      profile: {
        body: 5,
        tannin: 4,
        acidity: 3,
        sweetness: 4,
        alcohol: 5
      },
      flavors: ["donker fruit", "specerijen", "chocolade", "leer"],
      priceRange: "premium",
      description: "Intense Vintage Port met geconcentreerd donker fruit, stevige structuur en enorm rijpingspotentieel."
    },
    {
      id: "port-white",
      name: "Port",
      fullName: "White Port",
      type: "dessert",
      grape: "Malvasia, Rabigato, Viosinho",
      region: "Douro",
      country: "Portugal",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 2,
        sweetness: 3,
        alcohol: 5
      },
      flavors: ["honing", "noten", "citrus", "gedroogd fruit"],
      priceRange: "midden",
      description: "Witte Port met honingzoete tonen en nootachtige aroma's. Verrassend verfrissend met tonic en ijs."
    },

    // --- Sherry ---
    {
      id: "sherry-pedro-ximenez",
      name: "Sherry",
      fullName: "Pedro Ximénez Sherry",
      type: "dessert",
      grape: "Pedro Ximénez",
      region: "Jerez",
      country: "Spanje",
      profile: {
        body: 5,
        tannin: 1,
        acidity: 2,
        sweetness: 5,
        alcohol: 5
      },
      flavors: ["rozijnen", "dadels", "chocolade", "koffie"],
      priceRange: "midden",
      description: "Dikke, stroperige Sherry met explosieve rozijnen, dadels en chocolade. Ongelooflijk zoet en intens."
    },
    {
      id: "sherry-cream",
      name: "Sherry",
      fullName: "Cream Sherry",
      type: "dessert",
      grape: "Palomino, Pedro Ximénez",
      region: "Jerez",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 4,
        alcohol: 5
      },
      flavors: ["karamel", "noten", "rozijnen", "vanille"],
      priceRange: "budget",
      description: "Zoete blend-sherry met karamel, noten en gedroogd fruit. Toegankelijk en populair als digestief."
    },
    {
      id: "sherry-oloroso",
      name: "Sherry",
      fullName: "Oloroso Sherry",
      type: "dessert",
      grape: "Palomino",
      region: "Jerez",
      country: "Spanje",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 2,
        alcohol: 5
      },
      flavors: ["walnoten", "karamel", "gedroogd fruit", "leer"],
      priceRange: "midden",
      description: "Droge, oxidatieve Sherry met nootachtige complexiteit. Warm en krachtig, uitstekend bij hard kaas."
    },

    // --- Moscato d'Asti ---
    {
      id: "moscato-asti",
      name: "Moscato d'Asti",
      fullName: "Moscato d'Asti DOCG",
      type: "dessert",
      grape: "Moscato Bianco",
      region: "Piemonte",
      country: "Italië",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 3,
        sweetness: 4,
        alcohol: 1
      },
      flavors: ["druif", "perzik", "oranjebloesem", "salie"],
      priceRange: "budget",
      description: "Licht mousserende, zoete wijn met slechts 5,5% alcohol. Aromatisch, fris en heerlijk bij fruit en lichte desserts."
    },

    // --- IJswijn ---
    {
      id: "eiswein-riesling",
      name: "IJswijn",
      fullName: "Eiswein (Riesling)",
      type: "dessert",
      grape: "Riesling",
      region: "Rheinhessen",
      country: "Duitsland",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 5,
        sweetness: 5,
        alcohol: 2
      },
      flavors: ["lychee", "mango", "honing", "citrus"],
      priceRange: "premium",
      description: "Zeldzame wijn van bevroren druiven. Intens zoet met tropisch fruit en honing, gebalanceerd door scherpe zuurgraad."
    },
    {
      id: "eiswein-vidal",
      name: "IJswijn",
      fullName: "Ice Wine (Vidal)",
      type: "dessert",
      grape: "Vidal",
      region: "Niagara Peninsula",
      country: "Canada",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 5,
        alcohol: 2
      },
      flavors: ["abrikoos", "tropisch fruit", "honing", "karamel"],
      priceRange: "premium",
      description: "Canadese ijswijn met geconcentreerde abrikoos, tropisch fruit en weelderige honing. Luxueus dessertgenot."
    },

    // --- Overige dessertwijnen ---
    {
      id: "recioto-valpolicella",
      name: "Recioto",
      fullName: "Recioto della Valpolicella",
      type: "dessert",
      grape: "Corvina, Rondinella",
      region: "Veneto",
      country: "Italië",
      profile: {
        body: 5,
        tannin: 3,
        acidity: 3,
        sweetness: 5,
        alcohol: 4
      },
      flavors: ["kersen", "rozijnen", "chocolade", "fudge"],
      priceRange: "premium",
      description: "Zoete rode wijn van gedroogde druiven, de zoete broer van Amarone. Intens en kersen-chocoladeachtig."
    },
    {
      id: "muscat-beaumes-venise",
      name: "Muscat",
      fullName: "Muscat de Beaumes-de-Venise",
      type: "dessert",
      grape: "Muscat à Petits Grains",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 4,
        alcohol: 5
      },
      flavors: ["oranjebloesem", "abrikoos", "honing", "muskaat"],
      priceRange: "midden",
      description: "Versterkte zoete Muscat uit de Rhône met intense bloemige aroma's, abrikoos en honingtoetsen."
    },
    {
      id: "vin-santo-toscane",
      name: "Vin Santo",
      fullName: "Vin Santo del Chianti",
      type: "dessert",
      grape: "Trebbiano, Malvasia",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 3,
        sweetness: 4,
        alcohol: 4
      },
      flavors: ["hazelnoot", "karamel", "gedroogde abrikoos", "honing"],
      priceRange: "midden-premium",
      description: "Toscaanse amberkleurige dessertwijn, traditioneel geserveerd met cantuccini. Nootachtig, honingzoet en complex."
    },
    {
      id: "sherry-fino",
      name: "Sherry",
      fullName: "Fino Sherry",
      type: "dessert",
      grape: "Palomino",
      region: "Jerez",
      country: "Spanje",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 5
      },
      flavors: ["amandel", "gist", "zeezout", "groene olijf"],
      priceRange: "budget",
      description: "Droge, lichte Sherry gerijpt onder florlaag. Fris, zoutig en nootachtig. Ideaal bij tapas en olijven."
    },

    // ============================================================
    // EXTRA RODE WIJNEN (aanvulling)
    // ============================================================

    {
      id: "cab-sauv-stellenbosch",
      name: "Cabernet Sauvignon",
      fullName: "Cabernet Sauvignon (Stellenbosch)",
      type: "rood",
      grape: "Cabernet Sauvignon",
      region: "Stellenbosch",
      country: "Zuid-Afrika",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["cassis", "ceder", "chocolade", "kruiden"],
      priceRange: "midden",
      description: "Krachtige Zuid-Afrikaanse Cabernet met donker fruit, cederhout en een warme kruidigheid."
    },
    {
      id: "merlot-toscane",
      name: "Merlot",
      fullName: "Merlot (Toscane)",
      type: "rood",
      grape: "Merlot",
      region: "Toscane",
      country: "Italië",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["pruim", "kersen", "vanille", "kruiden"],
      priceRange: "midden",
      description: "Italiaanse Merlot met rijp pruimfruit en zachte vanilletonen. Soepel en elegant in Toscaanse stijl."
    },
    {
      id: "syrah-crozes-hermitage",
      name: "Syrah",
      fullName: "Crozes-Hermitage",
      type: "rood",
      grape: "Syrah",
      region: "Noordelijke Rhône",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 4,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["blauwe bessen", "zwarte peper", "olijf", "rook"],
      priceRange: "midden",
      description: "Elegante noordelijke Rhône-Syrah met donker fruit, peper en een vleugje rook. Meer verfijnd dan de zuidelijke stijl."
    },
    {
      id: "cabernet-franc-loire",
      name: "Cabernet Franc",
      fullName: "Chinon (Loire)",
      type: "rood",
      grape: "Cabernet Franc",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["frambozen", "violette", "grafiet", "groene paprika"],
      priceRange: "midden",
      description: "Elegante Loire-rode met helder framboosachtig fruit, violette en een kenmerkende kruidigheid."
    },
    {
      id: "zweigelt-oostenrijk",
      name: "Zweigelt",
      fullName: "Zweigelt (Niederösterreich)",
      type: "rood",
      grape: "Zweigelt",
      region: "Niederösterreich",
      country: "Oostenrijk",
      profile: {
        body: 3,
        tannin: 2,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["kersen", "rode bessen", "kruiden", "peper"],
      priceRange: "budget",
      description: "Fruitige, licht kruidige Oostenrijkse rode wijn. Sappig en toegankelijk, ideaal bij lichte vleesgerechten."
    },
    {
      id: "bonarda-mendoza",
      name: "Bonarda",
      fullName: "Bonarda (Mendoza)",
      type: "rood",
      grape: "Bonarda",
      region: "Mendoza",
      country: "Argentinië",
      profile: {
        body: 3,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["kersen", "pruim", "kruiden", "aarde"],
      priceRange: "budget",
      description: "De op één na meest aangeplante druif van Argentinië. Sappig, fruitig en heel betaalbaar."
    },
    {
      id: "agiorgitiko-nemea",
      name: "Agiorgitiko",
      fullName: "Nemea (Griekenland)",
      type: "rood",
      grape: "Agiorgitiko",
      region: "Nemea",
      country: "Griekenland",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rijpe kersen", "pruim", "specerijen", "laurier"],
      priceRange: "midden",
      description: "Volle Griekse rode wijn met rijpe kersen, pruimen en warme specerijen. Een ontdekking voor avonturiers."
    },
    {
      id: "tannat-uruguay",
      name: "Tannat",
      fullName: "Tannat (Uruguay)",
      type: "rood",
      grape: "Tannat",
      region: "Canelones",
      country: "Uruguay",
      profile: {
        body: 5,
        tannin: 5,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "donkere pruim", "leer", "tabak"],
      priceRange: "midden",
      description: "Krachtige, tanninrijke Uruguayaanse paradedruif. Diep donker fruit met een robuuste, mannelijke structuur."
    },
    {
      id: "blend-cotes-du-rhone-villages",
      name: "Rhône Blend",
      fullName: "Côtes du Rhône Villages",
      type: "rood",
      grape: "Grenache, Syrah, Mourvèdre",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 4,
        tannin: 3,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["bramen", "garrigue", "peper", "donkere kersen"],
      priceRange: "midden",
      description: "Stap omhoog van standaard Côtes du Rhône met meer concentratie, diepte en complexiteit."
    },

    // ============================================================
    // EXTRA WITTE WIJNEN (aanvulling)
    // ============================================================

    {
      id: "sauvignon-blanc-pouilly-fume",
      name: "Sauvignon Blanc",
      fullName: "Pouilly-Fumé",
      type: "wit",
      grape: "Sauvignon Blanc",
      region: "Loire",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 5,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["vuurstenen", "grapefruit", "kruisbessen", "rook"],
      priceRange: "midden-premium",
      description: "De 'rokende' Sauvignon Blanc van de Loire met intense vuursteen, grapefruit en een rokerige mineraliteit."
    },
    {
      id: "viognier-california",
      name: "Viognier",
      fullName: "Viognier (Californië)",
      type: "wit",
      grape: "Viognier",
      region: "Central Coast",
      country: "Verenigde Staten",
      profile: {
        body: 4,
        tannin: 1,
        acidity: 2,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["mango", "abrikoos", "kamperfoelie", "vanille"],
      priceRange: "midden",
      description: "Rijke, tropische Californische Viognier met weelderig fruit en een romige textuur."
    },
    {
      id: "picpoul-pinet",
      name: "Picpoul",
      fullName: "Picpoul de Pinet",
      type: "wit",
      grape: "Picpoul",
      region: "Languedoc",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["citrus", "groene appel", "zeezout", "witte bloemen"],
      priceRange: "budget",
      description: "Verfrissende Mediterrane witte wijn met scherpe citrus en ziltige tonen. De Muscadet van het zuiden."
    },
    {
      id: "greco-tufo",
      name: "Greco",
      fullName: "Greco di Tufo",
      type: "wit",
      grape: "Greco",
      region: "Campanië",
      country: "Italië",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["perzik", "amandel", "citrus", "mineralen"],
      priceRange: "midden",
      description: "Complexe Zuid-Italiaanse witte wijn met steenfruit, bittere amandel en vulkanische mineraliteit."
    },
    {
      id: "godello-valdeorras",
      name: "Godello",
      fullName: "Godello (Valdeorras)",
      type: "wit",
      grape: "Godello",
      region: "Valdeorras",
      country: "Spanje",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 4,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["witte perzik", "citrus", "mineralen", "kruiden"],
      priceRange: "midden",
      description: "Opkomende Galicische druif met elegante steenfruit, strakke mineraliteit en verfrissende zuren."
    },
    {
      id: "marsanne-roussanne-rhone",
      name: "Marsanne-Roussanne",
      fullName: "Côtes du Rhône Blanc",
      type: "wit",
      grape: "Marsanne, Roussanne",
      region: "Rhône",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 2,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["abrikoos", "amandel", "was", "witte bloemen"],
      priceRange: "midden",
      description: "Volle, bloemige witte Rhône-blend met abrikoos, amandel en een bijna wasachtige textuur."
    },
    {
      id: "muller-thurgau-duitsland",
      name: "Müller-Thurgau",
      fullName: "Müller-Thurgau (Franken)",
      type: "wit",
      grape: "Müller-Thurgau",
      region: "Franken",
      country: "Duitsland",
      profile: {
        body: 1,
        tannin: 1,
        acidity: 3,
        sweetness: 2,
        alcohol: 2
      },
      flavors: ["muskaat", "groene appel", "bloemen", "peer"],
      priceRange: "budget",
      description: "Lichte, aromatische Duitse witte wijn met muskaatachtig karakter. Laag in alcohol, fris en eenvoudig."
    },
    {
      id: "silvaner-franken",
      name: "Silvaner",
      fullName: "Silvaner (Franken)",
      type: "wit",
      grape: "Silvaner",
      region: "Franken",
      country: "Duitsland",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 3
      },
      flavors: ["kruiden", "peer", "aarde", "mineralen"],
      priceRange: "midden",
      description: "Droge, aardse Duitse witte wijn met subtiele kruidentoetsen. Veelzijdige spijswijn uit de Bocksbeutel."
    },

    // ============================================================
    // EXTRA ROSÉ (aanvulling)
    // ============================================================

    {
      id: "rose-mourvedre-bandol",
      name: "Mourvèdre Rosé",
      fullName: "Côtes de Provence (Mourvèdre)",
      type: "rosé",
      grape: "Mourvèdre, Grenache",
      region: "Provence",
      country: "Frankrijk",
      profile: {
        body: 3,
        tannin: 1,
        acidity: 3,
        sweetness: 1,
        alcohol: 4
      },
      flavors: ["rode bessen", "witte peper", "kruiden", "amandel"],
      priceRange: "midden-premium",
      description: "Gastronomische rosé met meer structuur en complexiteit. Mourvèdre geeft kruidigheid en diepte."
    },

    // ============================================================
    // EXTRA MOUSSEREND (aanvulling)
    // ============================================================

    {
      id: "champagne-demi-sec",
      name: "Champagne",
      fullName: "Champagne Demi-Sec",
      type: "mousserend",
      grape: "Chardonnay, Pinot Noir, Pinot Meunier",
      region: "Champagne",
      country: "Frankrijk",
      profile: {
        body: 2,
        tannin: 1,
        acidity: 4,
        sweetness: 3,
        alcohol: 3
      },
      flavors: ["brioche", "peer", "honing", "karamel"],
      priceRange: "premium",
      description: "Halfzoete Champagne met meer ronde zoetheid. Prachtig bij desserts, fruit en milde kazen."
    },
    {
      id: "lambrusco-emilia",
      name: "Lambrusco",
      fullName: "Lambrusco di Sorbara",
      type: "mousserend",
      grape: "Lambrusco di Sorbara",
      region: "Emilia-Romagna",
      country: "Italië",
      profile: {
        body: 2,
        tannin: 2,
        acidity: 4,
        sweetness: 2,
        alcohol: 2
      },
      flavors: ["rode bessen", "viooltjes", "aardbeien", "amandel"],
      priceRange: "budget",
      description: "Verfrissende rode bubbels uit Emilia-Romagna. Licht, fruitig en perfect bij Italiaanse vleeswaren en pizza."
    }
  ]
};
