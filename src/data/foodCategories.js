/**
 * foodCategories.js
 * Uitgebreid Nederlands voedselcategoriesysteem voor wijn-foodpairing.
 * Wordt gebruikt om gebruikersinvoer te matchen aan voedselcategorieen.
 */

export const FoodCategories = {

  vlees: {
    roodVlees: {
      keywords: [
        "biefstuk", "steak", "entrecote", "ribeye", "ossenhaas",
        "lamsbout", "lamsrack", "lamskotelet", "lamsschouder", "lamsfilet",
        "rundvlees", "runderfilet", "rundergehakt", "tartaar", "carpaccio",
        "wild", "hert", "hertensteak", "hertenstoofpot", "ree", "reerug",
        "reebout", "wildzwijn", "fazant", "eend", "eendenborst", "eendenbout",
        "konijn", "haas", "duif", "patrijs", "korhoen",
        "t-bone", "tomahawk", "bavette", "flank steak", "flat iron",
        "tournedos", "chateaubriand", "rosbief", "sukade", "poulet",
        "lamstajine", "lamsgehakt", "rundertartaar"
      ],
      subcategories: {
        gegrild: [
          "bbq", "gegrild", "van de grill", "barbecue", "grillvlees",
          "gegrilde biefstuk", "gegrilde entrecote", "gegrild lamsvlees",
          "yakitori", "satay vlees", "spies", "vleesspiezen"
        ],
        gestoofd: [
          "stoofvlees", "draadjesvlees", "boeuf bourguignon", "stoofpot",
          "hachee", "runderstoofpot", "daube", "ossobuco", "pot-au-feu",
          "suddervlees", "goulash", "ragout", "blinde vink"
        ],
        gebraden: [
          "gebraden", "rosbief", "uit de oven", "ovengerecht",
          "rollade", "runderrollade", "gebraden eend", "gebraden lam"
        ],
        rauw: [
          "tartaar", "carpaccio", "steak tartare", "filet americain",
          "rundertartaar", "ossentong"
        ]
      }
    },

    witVlees: {
      keywords: [
        "kip", "kalkoen", "gevogelte", "parelhoen", "kapoen",
        "varkenshaas", "varkenshaasje", "varkensfilet", "varkenslap",
        "schnitzel", "cordon bleu", "kalfsvlees", "kalfsoester",
        "kalfslapje", "kalfsfricandeau", "kipfilet", "kippenbouten",
        "drumstick", "kippenvleugels", "kippenpoot", "kippenborst",
        "spareribs", "baby back ribs", "ribbetjes",
        "varkensmedaillon", "varkenskoteletten", "karbonade",
        "procureur", "slavink", "gehaktbal", "frikadel",
        "kipkerrie", "kip tandoori", "kip teriyaki",
        "varkenskroket", "vleeskroket", "saucijzenbroodje"
      ],
      subcategories: {
        gegrild: [
          "gegrilde kip", "kipsate", "grillkip", "bbq kip",
          "gegrilde varkenshaas", "gegrilde kalkoen"
        ],
        gestoofd: [
          "kip in het pannetje", "coq au vin", "kippenragout",
          "kalfsragout", "blanquette de veau", "varkenshaxe"
        ],
        gebraden: [
          "gebraden kip", "gebraden kalkoen", "geroosterde kip",
          "kerstkaloen", "rollade van varken"
        ],
        gepaneerd: [
          "schnitzel", "cordon bleu", "gepaneerde kip",
          "kipnuggets", "kalfsoester gepaneerd"
        ]
      }
    },

    charcuterie: {
      keywords: [
        "worst", "salami", "prosciutto", "ham", "pate", "rillettes",
        "chorizo", "coppa", "bresaola", "filet americain",
        "parmaham", "serranoham", "ibericoham", "rauwe ham",
        "gerookte worst", "rookworst", "metworst", "leverworst",
        "bloedworst", "boterhamworst", "achterham", "schouderham",
        "droge worst", "fuet", "rosette de lyon",
        "vleeswarenschotel", "vleeswaren", "opgesneden vlees",
        "terrine", "galantine", "foie gras"
      ]
    }
  },

  vis: {
    witteVis: {
      keywords: [
        "kabeljauw", "tong", "tongschar", "schol", "tarbot",
        "zeebaars", "snoekbaars", "forel", "tilapia", "pangasius",
        "heilbot", "griet", "wijting", "schelvis", "koolvis",
        "zeewolf", "rode mul", "sint-pietersvis", "victoriabaars",
        "meerval", "karper", "snoek", "baars",
        "kibbeling", "lekkerbek", "gebakken vis", "fish and chips",
        "vissoep", "bouillabaisse"
      ],
      subcategories: {
        gebakken: ["gebakken vis", "kibbeling", "lekkerbek", "fish and chips", "gepaneerde vis"],
        gestoomd: ["gestoomde vis", "vis en papillote"],
        gegrild: ["gegrilde vis", "vis van de bbq", "vis van de grill"],
        oven: ["vis uit de oven", "ovenschotel met vis"]
      }
    },

    vetteVis: {
      keywords: [
        "zalm", "tonijn", "makreel", "haring", "sardine", "sardien",
        "paling", "zwaardvis", "gerookte zalm", "gravad lax",
        "gerookte makreel", "gerookte paling", "bokking",
        "Hollandse Nieuwe", "matjes", "rolmops", "zure haring",
        "tonijntartaar", "tonijnsteak", "zalmfilet", "zalmtartaar",
        "ceviche", "poke bowl", "sashimi van zalm"
      ]
    },

    schaalEnSchelpdieren: {
      keywords: [
        "garnalen", "kreeft", "krab", "mosselen", "oesters",
        "coquilles", "sint-jakobsschelpen", "langoustine",
        "calamari", "inktvis", "octopus",
        "gamba's", "scampi", "rivierkreeft",
        "kokkels", "vongole", "venusschelpen",
        "zeevruchtenschotel", "zeevruchten", "fruits de mer",
        "garnalencocktail", "hollandse garnalen",
        "kreeftensoep", "bisque", "mosselsoep",
        "zeevruchtenrisotto", "zeevruchten pasta"
      ]
    }
  },

  pasta: {
    keywords: [
      "pasta", "spaghetti", "penne", "lasagne", "ravioli",
      "tagliatelle", "risotto", "gnocchi", "macaroni", "fusilli",
      "linguine", "fettuccine", "pappardelle", "orecchiette",
      "rigatoni", "tortellini", "cannelloni", "orzo",
      "risotto", "paella", "nasi", "bami",
      "rijst", "rijstgerecht", "pilav", "biryani"
    ],
    sauzen: {
      tomaat: [
        "bolognese", "arrabiata", "pomodoro", "marinara",
        "tomatensaus", "amatriciana", "puttanesca",
        "ragu", "napolitana", "lasagne bolognese"
      ],
      room: [
        "carbonara", "alfredo", "roomsaus", "champignonsaus",
        "vier kazen", "quattro formaggi", "cacio e pepe",
        "truffle cream"
      ],
      pesto: [
        "pesto", "basilicumpesto", "pesto rosso",
        "pesto alla genovese", "walnotenpesto"
      ],
      olie: [
        "aglio e olio", "olijfolie", "truffel",
        "truffelolie", "knoflookolie"
      ],
      zeevrucht: [
        "vongole", "frutti di mare", "scampisaus",
        "kreeftensaus", "garnalenroomsaus"
      ]
    }
  },

  kaas: {
    keywords: [
      "kaas", "kaasplank", "kaasplankje", "fondue", "raclette",
      "kaasschotel", "kaasproeverij", "kaas en wijn"
    ],
    types: {
      hard: [
        "parmezaan", "parmigiano reggiano", "pecorino",
        "oude kaas", "belegen kaas", "extra belegen",
        "gruyere", "comte", "manchego",
        "goudse kaas", "oude goudse", "jong belegen",
        "beemster", "leerdammer", "emmentaler",
        "appenzeller", "beaufort", "mimolette",
        "cheddar", "aged cheddar"
      ],
      zacht: [
        "brie", "camembert", "geitenkaas",
        "mozzarella", "burrata", "ricotta",
        "mascarpone", "chevre", "saint-nectaire",
        "taleggio", "pont-l'eveque", "reblochon",
        "chaource", "brillat-savarin", "vacherin"
      ],
      blauw: [
        "roquefort", "gorgonzola", "stilton",
        "blauwe kaas", "danish blue", "fourme d'ambert",
        "bleu d'auvergne", "cambozola", "dolcelatte",
        "saint agur"
      ],
      geit: [
        "geitenkaas", "chevre", "sainte-maure",
        "crottin de chavignol", "valencay",
        "geitenkaas gerijpt", "verse geitenkaas",
        "geitengouda"
      ]
    }
  },

  borrelhapjes: {
    keywords: [
      "borrel", "hapjes", "borrelhapjes", "snacks",
      "amuse", "tapas", "mezze", "antipasti",
      "bittergarnituur", "bitterballen", "kroket", "kroketten",
      "kaasblokjes", "borrelplank", "hapjesplank",
      "verjaardag hapjes", "feesthapjes", "receptie"
    ],
    types: {
      noten: [
        "noten", "cashewnoten", "amandelen", "walnoten",
        "pistache", "gemengde noten", "pecannoten",
        "macadamia", "pinda's", "borrelnoten"
      ],
      olijven: [
        "olijven", "tapenade", "groene olijven",
        "zwarte olijven", "gevulde olijven", "olijvenmix"
      ],
      dips: [
        "hummus", "tzatziki", "guacamole", "aioli",
        "babaganoush", "muhammara", "taramasalata",
        "kruidenboter", "ansjovisboter"
      ],
      gefrituurde: [
        "bitterballen", "kroketten", "frikandel",
        "kaassouffle", "loempia", "miniloempias",
        "vlammetjes", "garnalenkroket", "kipnuggets",
        "kibbeling", "oliebollen"
      ],
      brood: [
        "bruschetta", "crostini", "blini", "toast",
        "stokbrood", "focaccia", "ciabatta",
        "brood met aioli", "brood met olijfolie",
        "platbrood", "naanbrood"
      ],
      vlees: [
        "carpaccio", "vleesplank", "ham en meloen",
        "sate", "gehaktballetjes", "mini frikandel",
        "worstjes", "cocktailworstjes"
      ],
      kaas: [
        "kaasblokjes", "kaasplankje", "brie hapjes",
        "geitenkaas crostini", "mini kaassouffles"
      ]
    }
  },

  vegetarisch: {
    keywords: [
      "salade", "groenten", "vegetarisch", "vegan",
      "paddenstoel", "quiche", "soep", "groentesoep",
      "couscous", "hummus", "falafel", "tabbouleh",
      "ratatouille", "groentecurry", "dhal",
      "linzen", "bonen", "kikkererwten",
      "tofu", "tempeh", "seitan",
      "plantaardig", "veganistisch"
    ],
    types: {
      licht: [
        "salade", "caprese", "gazpacho",
        "carpaccio van groenten", "groentebouillon",
        "gegrilde groenten", "rauwkost",
        "griekse salade", "caesar salade",
        "tomatensalade", "bietensalade",
        "tabouleh", "fattoush"
      ],
      zwaar: [
        "paddenstoel", "truffel", "risotto",
        "aubergine", "gevulde paprika", "moussaka",
        "paddenstoelenrisotto", "portobello",
        "champignonragout", "eekhoorntjesbrood",
        "oesterzwam", "shiitake",
        "linzenstoofpot", "bonenstoofpot",
        "chili sin carne"
      ],
      soepen: [
        "groentesoep", "tomatensoep", "pompoensoep",
        "broccolisoep", "bloemkoolsoep", "minestrone",
        "gazpacho", "miso soep", "linzensoep",
        "ui soep", "french onion soup"
      ],
      ovenschotels: [
        "quiche", "hartige taart", "groentenlasagne",
        "ratatouille", "gratin", "ovenschotel",
        "gevulde courgette", "gevulde aubergine"
      ]
    }
  },

  aziatisch: {
    keywords: [
      "sushi", "dim sum", "curry", "pad thai", "wok",
      "noodles", "ramen", "pho", "teriyaki", "tempura",
      "nasi", "bami", "nasi goreng", "bami goreng",
      "loempia", "sate", "rendang", "gado gado",
      "spring rolls", "dumplings", "gyoza",
      "bibimbap", "bulgogi", "kimchi"
    ],
    types: {
      japans: [
        "sushi", "sashimi", "ramen", "tempura",
        "teriyaki", "miso", "udon", "soba",
        "yakitori", "tonkatsu", "gyoza",
        "edamame", "miso soep", "okonomiyaki",
        "takoyaki", "katsu curry"
      ],
      thais: [
        "curry", "pad thai", "satay", "tom yum",
        "tom kha", "groene curry", "rode curry",
        "massaman curry", "panang curry",
        "pad krapao", "som tam", "larb",
        "thai wok", "sticky rice", "mango sticky rice"
      ],
      indisch: [
        "tikka masala", "vindaloo", "tandoori",
        "naan", "biryani", "korma", "dhal",
        "butter chicken", "palak paneer",
        "samosa", "pakora", "aloo gobi",
        "rogan josh", "madras", "jalfrezi"
      ],
      chinees: [
        "dim sum", "pekingeend", "kung pao",
        "wok", "babi pangang", "tjap tjoy",
        "foe yong hai", "bami", "mihoen",
        "char siu", "mapo tofu", "spring rolls",
        "sweet and sour", "chow mein"
      ],
      indonesisch: [
        "nasi goreng", "bami goreng", "rendang",
        "gado gado", "satay", "soto ayam",
        "rawon", "nasi lemak", "rijsttafel",
        "sambal", "loempia", "bakmi goreng",
        "tahu goreng", "tempeh goreng"
      ],
      koreaans: [
        "bibimbap", "bulgogi", "kimchi",
        "japchae", "tteokbokki", "samgyeopsal",
        "galbi", "korean bbq", "jjigae",
        "banchan"
      ]
    }
  },

  pizza: {
    keywords: [
      "pizza", "pizza margherita", "pizza quattro formaggi",
      "pizza hawaii", "pizza tonno", "pizza diavola",
      "pizza capricciosa", "pizza prosciutto",
      "pizza funghi", "pizza napoli", "pizza calzone",
      "pizza bianca", "pizza quattro stagioni",
      "pizza al taglio", "focaccia pizza"
    ]
  },

  dessert: {
    keywords: [
      "dessert", "taart", "chocolade", "ijs",
      "creme brulee", "tiramisu", "panna cotta",
      "fruit", "cheesecake", "appeltaart", "vlaai",
      "nagerecht", "zoet", "gebak", "koek",
      "bonbon", "praline", "petit four"
    ],
    types: {
      chocolade: [
        "chocolade", "brownie", "mousse",
        "chocoladetaart", "lava cake", "fondant",
        "chocolade mousse", "truffel chocolade",
        "sachertorte", "opera taart",
        "chocolade eclair", "profiteroles"
      ],
      fruit: [
        "fruit", "tarte tatin", "appeltaart",
        "bessen", "aardbeien", "frambozen",
        "fruittaart", "clafoutis", "tarte au citron",
        "perenpie", "rabarbertaart",
        "fruitsorbet", "fruitsalade"
      ],
      room: [
        "creme brulee", "panna cotta", "tiramisu",
        "dame blanche", "vla", "bavarois",
        "creme caramel", "ile flottante",
        "meringue", "pavlova", "eton mess",
        "trifle", "syllabub"
      ],
      gebak: [
        "eclair", "mille-feuille", "napoleon",
        "croissant", "pain au chocolat",
        "tompoes", "bossche bol", "slagroomtaart",
        "appelflap", "koek", "gevulde koek",
        "speculaas", "stroopwafel"
      ],
      ijs: [
        "ijs", "sorbet", "gelato",
        "dame blanche", "banana split",
        "coupe", "ijstaart", "semifreddo",
        "affogato"
      ]
    }
  },

  hollandsKlassiek: {
    keywords: [
      "stamppot", "hutspot", "erwtensoep", "snert",
      "rookworst", "zuurkool", "boerenkool",
      "andijviestamppot", "hete bliksem",
      "pannenkoeken", "poffertjes",
      "uitsmijter", "tosti", "broodje kroket",
      "haring", "kibbeling", "broodje haring",
      "gehaktbal", "bal gehakt", "draadjesvlees",
      "nasi", "bami", "frikandel speciaal",
      "kapsalon", "broodje frikandel",
      "hollandse nieuwe", "gerookte paling"
    ],
    types: {
      stamppotten: [
        "stamppot boerenkool", "hutspot",
        "stamppot zuurkool", "stamppot andijvie",
        "stamppot spinazie", "hete bliksem",
        "stamppot rauwe andijvie",
        "stamppot met rookworst"
      ],
      soepen: [
        "erwtensoep", "snert",
        "koninginnesoep", "groentesoep",
        "kippensoep", "tomatensoep",
        "mosterdsoep", "aspergesoep"
      ],
      snacks: [
        "kroket", "bitterballen", "frikandel",
        "kaassouffle", "kibbeling", "lekkerbek",
        "loempia", "bamischijf", "nasischijf",
        "gehaktbal", "saucijzenbroodje", "worstenbroodje",
        "oliebollen", "appelflap"
      ],
      pannenkoeken: [
        "pannenkoeken", "poffertjes",
        "pannenkoek met spek", "pannenkoek met kaas",
        "pannenkoek met stroop", "flensjes"
      ]
    }
  },

  belgisch: {
    keywords: [
      "moules frites", "mosselen met friet",
      "stoofvlees", "carbonade flamande",
      "vol-au-vent", "waterzooi",
      "witloof", "witlof met ham en kaas",
      "wafels", "luikse wafel", "brusselse wafel",
      "frieten", "friet", "patat",
      "stoemp", "filet americain"
    ]
  },

  broodEnLunch: {
    keywords: [
      "sandwich", "broodje", "wrap", "panini",
      "croque monsieur", "croque madame",
      "tosti", "uitsmijter", "club sandwich",
      "quiche", "hartige taart",
      "soep met brood", "lunch",
      "salade", "lunchsalade",
      "eiersalade", "tonijnsalade", "kipsalade"
    ]
  },

  grillBbq: {
    keywords: [
      "bbq", "barbecue", "grill", "grillfeest",
      "spies", "spiezen", "hamburger", "burger",
      "gegrild vlees", "gegrilde groenten",
      "hot dog", "pulled pork", "spareribs",
      "gegrilde kip", "gegrilde garnalen",
      "gegrilde vis", "plancha", "yakitori",
      "korean bbq", "argentijnse bbq", "asado"
    ]
  },

  mexicaans: {
    keywords: [
      "taco", "burrito", "enchilada", "quesadilla",
      "nachos", "guacamole", "fajita",
      "chili con carne", "empanada",
      "ceviche", "chimichanga",
      "tortilla", "salsa", "mole",
      "mexicaans", "tex-mex"
    ]
  },

  middenOosters: {
    keywords: [
      "hummus", "falafel", "shawarma", "kebab",
      "doner", "kofta", "tabouleh", "fattoush",
      "baba ganoush", "lahmacun", "pide",
      "moussaka", "dolma", "kibbeh",
      "mezze", "levants", "libanees",
      "turks", "marokkaans", "couscous",
      "tajine", "tagine", "harira", "merguez",
      "pastilla", "bastilla"
    ]
  },

  specialeGelegenheden: {
    keywords: [
      "kerst", "kerstdiner", "kerstmenu",
      "oud en nieuw", "nieuwjaar",
      "pasen", "paasdiner",
      "verjaardag", "feest", "bruiloft",
      "high tea", "afternoon tea",
      "champagneontbijt", "brunch",
      "valentijnsdag", "valentijnsdiner",
      "gourmetten", "gourmet"
    ]
  }
};
