/**
 * pairingRules.js
 * Uitgebreide wijn-foodpairing regels voor het Nederlandse voedselcategoriesysteem.
 *
 * Bevat:
 *   1. directPairings      - Exacte gerecht-naar-wijn koppelingen (100+ items)
 *   2. categoryRules        - Categorie-gebaseerde pairingregels (30+ regels)
 *   3. cookingMethodModifiers - Bereidingswijze-modifiers
 *   4. sauceModifiers       - Saus-modifiers
 */

export const PairingRules = {

  /* ================================================================
   *  1. DIRECTE PAIRINGS  (100+ gerechten)
   * ================================================================ */
  directPairings: {

    // ---- ROOD VLEES ----
    "biefstuk": {
      wines: ["Cabernet Sauvignon", "Malbec", "Syrah", "Barolo"],
      explanation: "De rijke smaak van biefstuk vraagt om een volle rode wijn met stevige tannines."
    },
    "ossenhaas": {
      wines: ["Pinot Noir", "Merlot", "Cabernet Sauvignon", "Barolo"],
      explanation: "Ossenhaas is verfijnd vlees dat mooi combineert met elegante rode wijnen."
    },
    "entrecote": {
      wines: ["Malbec", "Cabernet Sauvignon", "Shiraz", "Rioja Reserva"],
      explanation: "Het vetrandje van entrecote wordt prachtig aangevuld door een volle, tanninerijke wijn."
    },
    "ribeye": {
      wines: ["Cabernet Sauvignon", "Malbec", "Zinfandel", "Barossa Shiraz"],
      explanation: "De marmering van ribeye verdient een krachtige rode wijn die de rijke smaken matcht."
    },
    "tournedos": {
      wines: ["Pinot Noir", "Pomerol", "Saint-Emilion", "Barbaresco"],
      explanation: "Een verfijnd stuk vlees dat vraagt om een elegante, gerijpte rode wijn."
    },
    "rosbief": {
      wines: ["Bordeaux", "Rioja Reserva", "Cabernet Sauvignon", "Chianti Classico"],
      explanation: "Klassiek rosbief combineert uitstekend met een medium-volle, gestructureerde rode wijn."
    },
    "carpaccio": {
      wines: ["Pinot Noir", "Bardolino", "Valpolicella", "Beaujolais"],
      explanation: "Dun gesneden rauw rundvlees vraagt om een lichte, fruitige rode wijn."
    },
    "tartaar": {
      wines: ["Pinot Noir", "Beaujolais", "Valpolicella", "Rose"],
      explanation: "De delicate smaak van tartaar past bij een lichte rode wijn of stevige rose."
    },
    "lamsbout": {
      wines: ["Cabernet Sauvignon", "Rioja", "Chateauneuf-du-Pape", "Barossa Shiraz"],
      explanation: "Lamsbout heeft een uitgesproken smaak die prachtig samengaat met volle rode wijnen."
    },
    "lamsrack": {
      wines: ["Bordeaux", "Rioja Reserva", "Cabernet Sauvignon", "Barolo"],
      explanation: "Lamsrack is elegant en verdient een gestructureerde, complexe rode wijn."
    },
    "lamskotelet": {
      wines: ["Merlot", "Rioja Crianza", "Cotes du Rhone", "Tempranillo"],
      explanation: "Lamskoteletten passen bij een medium-volle rode wijn met zachte tannines."
    },
    "eendenborst": {
      wines: ["Pinot Noir", "Chateauneuf-du-Pape", "Saint-Emilion", "Barbaresco"],
      explanation: "De rijke, licht wildachtige smaak van eend past bij een elegante, complexe rode wijn."
    },
    "hertensteak": {
      wines: ["Syrah", "Barolo", "Chateauneuf-du-Pape", "Amarone"],
      explanation: "Wildvlees heeft intense smaken die een krachtige, volle wijn nodig hebben."
    },
    "wildzwijn": {
      wines: ["Barolo", "Brunello di Montalcino", "Syrah", "Priorat"],
      explanation: "De stoere smaak van wildzwijn vraagt om een even stoere, tanninerijke wijn."
    },
    "konijn": {
      wines: ["Pinot Noir", "Cotes du Rhone", "Beaujolais Villages", "Dolcetto"],
      explanation: "Konijn heeft een subtiele smaak die past bij een fruitige, lichte rode wijn."
    },

    // ---- GESTOOFD ----
    "stoofvlees": {
      wines: ["Malbec", "Cabernet Sauvignon", "Cotes du Rhone", "Primitivo"],
      explanation: "Langzaam gegaard stoofvlees combineert perfect met een volle, ronde rode wijn."
    },
    "hachee": {
      wines: ["Merlot", "Tempranillo", "Cotes du Rhone", "Chianti"],
      explanation: "De azijnige toets in hachee wordt mooi gebalanceerd door een fruitige rode wijn."
    },
    "boeuf bourguignon": {
      wines: ["Bourgogne Rouge", "Pinot Noir", "Beaune", "Nuits-Saint-Georges"],
      explanation: "Dit klassieke gerecht uit de Bourgogne verdient een Bourgogne-wijn als eerbetoon."
    },
    "goulash": {
      wines: ["Syrah", "Malbec", "Zweigelt", "Blaufrankisch"],
      explanation: "De paprikakruiden in goulash passen bij een kruidig-fruitige rode wijn."
    },
    "ossobuco": {
      wines: ["Barolo", "Nebbiolo", "Barbaresco", "Chianti Classico Riserva"],
      explanation: "Dit Italiaanse stoofgerecht vraagt om een Italiaanse wijn met body en structuur."
    },

    // ---- WIT VLEES ----
    "kip": {
      wines: ["Chardonnay", "Pinot Grigio", "Viognier", "Cotes du Rhone Blanc"],
      explanation: "Kip is veelzijdig en past bij witte wijnen met body of een lichte rode wijn."
    },
    "kalkoen": {
      wines: ["Chardonnay", "Pinot Noir", "Viognier", "Beaujolais"],
      explanation: "Kalkoen heeft een neutrale smaak die zowel bij witte als lichte rode wijnen past."
    },
    "varkenshaas": {
      wines: ["Pinot Noir", "Chardonnay", "Riesling", "Rose"],
      explanation: "Mager varkenshaasje vraagt om een elegante wijn die het vlees niet overheerst."
    },
    "spareribs": {
      wines: ["Zinfandel", "Shiraz", "Malbec", "Primitivo"],
      explanation: "BBQ spareribs met hun zoet-rokerige smaak passen bij een volle, fruitige rode wijn."
    },
    "schnitzel": {
      wines: ["Gruner Veltliner", "Riesling", "Pinot Grigio", "Beaujolais"],
      explanation: "Gepaneerd vlees is licht genoeg voor een frisse witte of lichte rode wijn."
    },
    "cordon bleu": {
      wines: ["Chardonnay", "Gruner Veltliner", "Pinot Blanc", "Rose"],
      explanation: "De kaas in cordon bleu vraagt om een wijn met wat body en milde zuren."
    },
    "kalfsfricandeau": {
      wines: ["Pinot Noir", "Merlot", "Chardonnay", "Chablis"],
      explanation: "Kalfsvlees is mild en verfijnd; kies een elegante wijn die subtiliteit respecteert."
    },
    "kip tandoori": {
      wines: ["Gewurztraminer", "Riesling", "Viognier", "Rose"],
      explanation: "De specerijen van tandoori passen bij een aromatische witte wijn met een vleug zoetheid."
    },
    "coq au vin": {
      wines: ["Bourgogne Rouge", "Pinot Noir", "Beaujolais Villages"],
      explanation: "Kip in rode wijn verdient een Bourgogne als begeleider voor perfecte harmonie."
    },

    // ---- CHARCUTERIE ----
    "prosciutto": {
      wines: ["Prosecco", "Pinot Grigio", "Barbera", "Lambrusco"],
      explanation: "De zilte zouttonen van prosciutto worden mooi opgelift door een frisse bubbel of lichte wijn."
    },
    "pate": {
      wines: ["Sauternes", "Gewurztraminer", "Pinot Gris", "Vouvray"],
      explanation: "Rijke pate combineert schitterend met een licht zoete, aromatische wijn."
    },
    "foie gras": {
      wines: ["Sauternes", "Tokaji", "Gewurztraminer Vendanges Tardives", "Jurançon"],
      explanation: "De ultieme luxe combinatie: de rijkheid van foie gras met de zoetheid van een desserttopper."
    },
    "charcuterieplank": {
      wines: ["Beaujolais", "Cotes du Rhone", "Chianti", "Rose"],
      explanation: "Een gemixte plank vraagt om een toegankelijke, veelzijdige wijn die bij alles past."
    },

    // ---- WITTE VIS ----
    "kabeljauw": {
      wines: ["Chablis", "Muscadet", "Albarino", "Pinot Grigio"],
      explanation: "Milde witte vis vraagt om een frisse, minerale witte wijn."
    },
    "tong": {
      wines: ["Chablis", "Bourgogne Blanc", "Sancerre", "Soave"],
      explanation: "De fijne smaak van tong wordt verhoogd door een elegante Chardonnay of Sauvignon Blanc."
    },
    "tarbot": {
      wines: ["Bourgogne Blanc", "Meursault", "Chablis Grand Cru", "Viognier"],
      explanation: "Tarbot is de koning der vissen en verdient een volle, rijke witte wijn."
    },
    "zeebaars": {
      wines: ["Sancerre", "Vermentino", "Albarino", "Gruner Veltliner"],
      explanation: "De fijne textuur van zeebaars past bij een minerale, droge witte wijn."
    },
    "forel": {
      wines: ["Riesling", "Gruner Veltliner", "Pinot Blanc", "Muscadet"],
      explanation: "De delicate smaak van forel combineert met een lichte, frisse witte wijn."
    },
    "kibbeling": {
      wines: ["Muscadet", "Pinot Grigio", "Vinho Verde", "Prosecco"],
      explanation: "Gefrituurde vis wordt perfect gesneden door een hoog-zure, verfrissende witte wijn."
    },

    // ---- VETTE VIS ----
    "zalm": {
      wines: ["Chardonnay", "Pinot Noir", "Rose", "Viognier"],
      explanation: "De rijke smaak van zalm kan een vollere witte wijn of lichte rode wijn aan."
    },
    "tonijn": {
      wines: ["Pinot Noir", "Rose", "Vermentino", "Albarino"],
      explanation: "Tonijn is stevig genoeg voor een lichte rode of stevige rose wijn."
    },
    "gerookte zalm": {
      wines: ["Champagne", "Chablis", "Sancerre", "Riesling"],
      explanation: "De rokerigheid en ziltigheid van gerookte zalm vraagt om een frisse, minerale wijn."
    },
    "haring": {
      wines: ["Muscadet", "Vinho Verde", "Jenever", "Chablis"],
      explanation: "Hollandse Nieuwe is traditioneel met jenever, maar een minerale droge witte wijn werkt ook."
    },
    "makreel": {
      wines: ["Albarino", "Vinho Verde", "Muscadet", "Verdejo"],
      explanation: "De olieachtige textuur van makreel wordt gesneden door hoge zuurgraden."
    },
    "gerookte paling": {
      wines: ["Riesling Spatlese", "Gewurztraminer", "Pinot Gris"],
      explanation: "Gerookte paling met zijn rijke vettigheid vraagt om een aromatische, licht zoete wijn."
    },

    // ---- SCHAAL- EN SCHELPDIEREN ----
    "oesters": {
      wines: ["Champagne", "Chablis", "Muscadet", "Picpoul de Pinet"],
      explanation: "Oesters zijn een klassieke champagnepartner; de mineralen en bubbels zijn hemels."
    },
    "mosselen": {
      wines: ["Muscadet", "Pinot Grigio", "Vermentino", "Belgisch Witbier"],
      explanation: "Mosselen vragen om een frisse, lichte wijn die de zeesmaak ondersteunt."
    },
    "garnalen": {
      wines: ["Sauvignon Blanc", "Albarino", "Vermentino", "Rose"],
      explanation: "Garnalen zijn licht en zoet; een frisse witte wijn is de ideale partner."
    },
    "kreeft": {
      wines: ["Meursault", "Bourgogne Blanc", "Champagne", "Viognier"],
      explanation: "De luxe van kreeft verdient een volle, rijke Chardonnay of een feestelijke champagne."
    },
    "coquilles": {
      wines: ["Chablis", "Bourgogne Blanc", "Champagne", "Viognier"],
      explanation: "Sint-jakobsschelpen met hun botersmaak passen bij een romige Chardonnay."
    },
    "calamari": {
      wines: ["Vermentino", "Pinot Grigio", "Albarino", "Prosecco"],
      explanation: "Gefrituurde calamari wordt verrijkt door een lichte, sprankelende wijn."
    },

    // ---- PASTA ----
    "spaghetti bolognese": {
      wines: ["Chianti Classico", "Sangiovese", "Montepulciano", "Barbera"],
      explanation: "De tomatige vleessaus vraagt om een Italiaanse rode wijn met goede zuren."
    },
    "lasagne": {
      wines: ["Chianti", "Montepulciano", "Primitivo", "Nero d'Avola"],
      explanation: "De lagen van lasagne met bechamel en ragu passen bij een volle Italiaanse rode wijn."
    },
    "carbonara": {
      wines: ["Frascati", "Verdicchio", "Pinot Grigio", "Gavi"],
      explanation: "De romige ei-kaassaus van carbonara vraagt om een frisse Italiaanse witte wijn."
    },
    "pasta pesto": {
      wines: ["Vermentino", "Soave", "Gavi", "Sauvignon Blanc"],
      explanation: "De kruidige basilicumsmaak van pesto past bij een aromatische witte wijn."
    },
    "pasta arrabiata": {
      wines: ["Montepulciano d'Abruzzo", "Primitivo", "Nero d'Avola", "Zinfandel"],
      explanation: "Het pittige karakter van arrabiata heeft een fruitige, stevige rode wijn nodig."
    },
    "risotto": {
      wines: ["Gavi", "Soave", "Pinot Grigio", "Arneis"],
      explanation: "Een klassieke risotto past bij een droge, minerale Italiaanse witte wijn."
    },
    "risotto met paddenstoelen": {
      wines: ["Barolo", "Barbaresco", "Nebbiolo d'Alba", "Pinot Noir"],
      explanation: "Paddenstoelen risotto krijgt diepte door een aardse, elegante rode wijn."
    },
    "pasta vongole": {
      wines: ["Vermentino", "Falanghina", "Verdicchio", "Muscadet"],
      explanation: "De ziltige schelpdieren vragen om een minerale, maritieme witte wijn."
    },

    // ---- PIZZA ----
    "pizza margherita": {
      wines: ["Chianti", "Barbera", "Montepulciano", "Valpolicella"],
      explanation: "De eenvoud van margherita combineert met een fruitige, medium-lichte Italiaanse rode wijn."
    },
    "pizza quattro formaggi": {
      wines: ["Barbera d'Asti", "Dolcetto", "Chianti Classico", "Arneis"],
      explanation: "Vier kazen op pizza vragen om een wijn met voldoende zuur om de rijkheid te snijden."
    },
    "pizza diavola": {
      wines: ["Primitivo", "Zinfandel", "Nero d'Avola", "Aglianico"],
      explanation: "De pittige salami op diavola wordt getemperd door een fruitig-volle rode wijn."
    },

    // ---- KAAS ----
    "kaasplank": {
      wines: ["Port", "Sauternes", "Amarone", "Riesling Spatlese"],
      explanation: "Een kaasplank met diverse kazen schreeuwt om een rijke wijn of port."
    },
    "brie": {
      wines: ["Champagne", "Chardonnay", "Pinot Noir", "Beaujolais"],
      explanation: "De romige zachtheid van brie past bij een elegante bubbel of lichte rode wijn."
    },
    "oude kaas": {
      wines: ["Amarone", "Barolo", "Port", "Rioja Gran Reserva"],
      explanation: "Intense oude kaas heeft een even intense wijn nodig als tegenwicht."
    },
    "geitenkaas": {
      wines: ["Sancerre", "Sauvignon Blanc", "Pouilly-Fume", "Menetou-Salon"],
      explanation: "De klassieke combinatie: de frisheid van Sancerre snijdt door de romige geitenkaas."
    },
    "roquefort": {
      wines: ["Sauternes", "Port", "Rivesaltes", "Tokaji"],
      explanation: "Blauwe kaas en zoete wijn zijn een hemelse combinatie van contrasten."
    },
    "gorgonzola": {
      wines: ["Amarone", "Recioto", "Sauternes", "Port"],
      explanation: "De pittige, romige gorgonzola wordt perfect gebalanceerd door zoete of volle wijnen."
    },
    "fondue": {
      wines: ["Chasselas", "Gruner Veltliner", "Riesling", "Pinot Blanc"],
      explanation: "De Zwitserse klassieker fondue combineert traditioneel met een droge Zwitserse witte wijn."
    },
    "raclette": {
      wines: ["Chasselas", "Pinot Blanc", "Gruner Veltliner", "Riesling"],
      explanation: "Net als fondue past raclette het best bij een frisse, droge witte wijn."
    },

    // ---- HOLLANDSE KLASSIEKERS ----
    "stamppot boerenkool": {
      wines: ["Cotes du Rhone", "Merlot", "Beaujolais Villages", "Pinot Noir"],
      explanation: "Stevige stamppot met rookworst vraagt om een toegankelijke, fruitige rode wijn."
    },
    "hutspot": {
      wines: ["Merlot", "Beaujolais", "Cotes du Rhone", "Tempranillo"],
      explanation: "De zoete wortel en ui in hutspot passen bij een zachte, fruitige rode wijn."
    },
    "stamppot zuurkool": {
      wines: ["Riesling", "Gewurztraminer", "Gruner Veltliner", "Pinot Blanc"],
      explanation: "De zuurgraad van zuurkool wordt mooi gebalanceerd door een aromatische witte wijn."
    },
    "erwtensoep": {
      wines: ["Merlot", "Cotes du Rhone", "Beaujolais", "Zweigelt"],
      explanation: "Dikke erwtensoep met rookworst vraagt om een medium-volle, verwarmende rode wijn."
    },
    "rookworst": {
      wines: ["Beaujolais", "Gamay", "Cotes du Rhone", "Dolcetto"],
      explanation: "De rokerige smaak van rookworst combineert met een fruitige, ongecompliceerde rode wijn."
    },
    "kroket": {
      wines: ["Beaujolais", "Prosecco", "Rose", "Pinot Grigio"],
      explanation: "Kroketten bij de borrel? Een luchtige bubbel of fruitige rode wijn werkt prima."
    },
    "bitterballen": {
      wines: ["Beaujolais", "Prosecco", "Lambrusco", "Rose"],
      explanation: "De ultieme borrelsnack verdient een bubbel of lichte wijn die het frituurvet snijdt."
    },
    "pannenkoeken": {
      wines: ["Moscato d'Asti", "Riesling Kabinett", "Prosecco", "Lambrusco"],
      explanation: "Pannenkoeken zijn zoet-hartig en passen bij een licht mousserende, licht zoete wijn."
    },
    "poffertjes": {
      wines: ["Moscato d'Asti", "Asti Spumante", "Demi-sec Champagne"],
      explanation: "Zoete poffertjes met suiker en boter vragen om een zoete bubbel."
    },
    "uitsmijter": {
      wines: ["Pinot Grigio", "Gruner Veltliner", "Rose", "Prosecco"],
      explanation: "Een uitsmijter voor de lunch past bij een lichte, verfrissende wijn."
    },
    "hete bliksem": {
      wines: ["Riesling Spatlese", "Gewurztraminer", "Pinot Gris"],
      explanation: "De zoete appel in hete bliksem combineert met een halfdroge, aromatische witte wijn."
    },
    "frikandel speciaal": {
      wines: ["Lambrusco", "Rose", "Beaujolais", "Vinho Verde"],
      explanation: "De snackbarklassieker is met de curry en uitjes lekker bij een ongecompliceerde wijn."
    },
    "kapsalon": {
      wines: ["Rose", "Beaujolais", "Lambrusco", "Vinho Verde"],
      explanation: "Kapsalon is een smeltkroes van smaken; een frisse rose brengt balans."
    },

    // ---- BELGISCH ----
    "waterzooi": {
      wines: ["Bourgogne Blanc", "Chardonnay", "Viognier", "Pinot Gris"],
      explanation: "De romige Gentse waterzooi vraagt om een volle, boterrijke witte wijn."
    },
    "vol-au-vent": {
      wines: ["Chardonnay", "Pinot Gris", "Viognier", "Bourgogne Blanc"],
      explanation: "De rijke ragout in vol-au-vent past bij een volle witte wijn met body."
    },
    "mosselen met friet": {
      wines: ["Muscadet", "Chablis", "Pinot Grigio", "Albarino"],
      explanation: "De Belgische klassieker mosselen met friet is op zijn best met een strakke witte wijn."
    },
    "witlof met ham en kaas": {
      wines: ["Chardonnay", "Pinot Gris", "Gruner Veltliner", "Viognier"],
      explanation: "De bittere witlof en romige kaassaus vragen om een volle witte wijn."
    },
    "carbonade flamande": {
      wines: ["Merlot", "Cotes du Rhone", "Malbec", "Tempranillo"],
      explanation: "Vlaams stoofvlees met bier als basis past bij een zachte, fruitige rode wijn."
    },

    // ---- AZIATISCH ----
    "sushi": {
      wines: ["Champagne", "Chablis", "Sancerre", "Gruner Veltliner"],
      explanation: "De fijne smaken van sushi worden versterkt door een minerale, droge witte wijn of champagne."
    },
    "pad thai": {
      wines: ["Riesling", "Gewurztraminer", "Rose", "Gruner Veltliner"],
      explanation: "De zoet-zure-pittige smaken van pad thai passen bij een aromatische witte wijn."
    },
    "groene curry": {
      wines: ["Riesling Kabinett", "Gewurztraminer", "Viognier", "Torrontes"],
      explanation: "De hitte van groene curry wordt getemperd door een licht zoete, aromatische wijn."
    },
    "rode curry": {
      wines: ["Riesling", "Gewurztraminer", "Rose", "Viognier"],
      explanation: "Rode curry met kokosmelk past bij een aromatische wijn met restsuiker."
    },
    "rendang": {
      wines: ["Syrah", "Malbec", "Zinfandel", "Pinotage"],
      explanation: "De intense, droge specerijen van rendang vragen om een volle, kruidig-fruitige rode wijn."
    },
    "nasi goreng": {
      wines: ["Rose", "Riesling", "Gruner Veltliner", "Beaujolais"],
      explanation: "De diverse smaken van nasi goreng passen bij een veelzijdige rose of frisse witte wijn."
    },
    "bami goreng": {
      wines: ["Rose", "Riesling", "Pinot Grigio", "Beaujolais"],
      explanation: "Net als nasi is bami lekker met een verfrissende, ongecompliceerde wijn."
    },
    "sate": {
      wines: ["Gewurztraminer", "Riesling", "Viognier", "Rose"],
      explanation: "De pindasaus van sate combineert met een aromatische wijn met een vleugje zoetheid."
    },
    "gado gado": {
      wines: ["Sauvignon Blanc", "Riesling", "Gruner Veltliner", "Pinot Blanc"],
      explanation: "De frisse groenten en pindasaus passen bij een frisse, droge witte wijn."
    },
    "dim sum": {
      wines: ["Champagne", "Riesling", "Gruner Veltliner", "Prosecco"],
      explanation: "De verscheidenheid aan dim sum wordt prima begeleid door bubbels of een droge witte wijn."
    },
    "pekingeend": {
      wines: ["Pinot Noir", "Riesling Spatlese", "Gewurztraminer", "Cotes du Rhone"],
      explanation: "De zoet-rokerige Pekingeend past bij een elegante rode of aromatische witte wijn."
    },
    "tikka masala": {
      wines: ["Gewurztraminer", "Viognier", "Riesling", "Rose"],
      explanation: "De romige currysaus wordt mooi aangevuld door een aromatische, licht zoete wijn."
    },
    "tandoori": {
      wines: ["Gewurztraminer", "Rose", "Viognier", "Torrontes"],
      explanation: "Tandoori specerijen combineren met aromatische wijnen die de hitte temperen."
    },
    "ramen": {
      wines: ["Gruner Veltliner", "Riesling", "Beaujolais", "Sake"],
      explanation: "De umami-rijke bouillon van ramen past bij een frisse wijn met voldoende zuur."
    },
    "tempura": {
      wines: ["Champagne", "Chablis", "Gruner Veltliner", "Prosecco"],
      explanation: "Licht gepaneerde tempura wordt verrijkt door een frisse bubbel of strakke witte wijn."
    },
    "teriyaki": {
      wines: ["Pinot Noir", "Riesling", "Rose", "Beaujolais"],
      explanation: "De zoet-zoute teriyakisaus past bij een fruitige lichte rode of halfdroge witte wijn."
    },
    "rijsttafel": {
      wines: ["Gewurztraminer", "Riesling", "Rose", "Gruner Veltliner"],
      explanation: "De vele smaken van een rijsttafel vragen om een veelzijdige, aromatische wijn."
    },
    "bibimbap": {
      wines: ["Rose", "Riesling", "Beaujolais", "Gruner Veltliner"],
      explanation: "De variatie aan smaken en texturen in bibimbap past bij een frisse, fruitige wijn."
    },

    // ---- MEXICAANS ----
    "taco": {
      wines: ["Rose", "Malbec", "Tempranillo", "Garnacha"],
      explanation: "Taco's met hun pittige vulling passen bij een fruitige rode of stevige rose wijn."
    },
    "burrito": {
      wines: ["Malbec", "Zinfandel", "Tempranillo", "Rose"],
      explanation: "Een gevulde burrito vraagt om een fruitige, medium-volle rode wijn."
    },
    "chili con carne": {
      wines: ["Zinfandel", "Malbec", "Shiraz", "Tempranillo"],
      explanation: "De kruidige hitte van chili con carne wordt getemperd door een volle, fruitige rode wijn."
    },
    "nachos": {
      wines: ["Rose", "Prosecco", "Sauvignon Blanc", "Garnacha"],
      explanation: "Nachos met kaas en salsa passen bij een frisse, ongecompliceerde wijn."
    },
    "guacamole": {
      wines: ["Sauvignon Blanc", "Verdejo", "Vinho Verde", "Albarino"],
      explanation: "De frisheid van avocado combineert met een hoog-zure, groene witte wijn."
    },

    // ---- MIDDEN-OOSTERS ----
    "falafel": {
      wines: ["Rose", "Sauvignon Blanc", "Gruner Veltliner", "Vermentino"],
      explanation: "De kruidige kikkererwten van falafel passen bij een frisse witte of rose wijn."
    },
    "shawarma": {
      wines: ["Rose", "Syrah", "Grenache", "Tempranillo"],
      explanation: "Het geroosterde, gekruide vlees van shawarma past bij een fruitige rode of stevige rose."
    },
    "kebab": {
      wines: ["Syrah", "Grenache", "Rose", "Tempranillo"],
      explanation: "Gegrild gekruid vlees combineert met een medium-volle rode of donkere rose wijn."
    },
    "couscous": {
      wines: ["Rose", "Viognier", "Grenache Blanc", "Cotes de Provence Rose"],
      explanation: "Couscous met groenten en specerijen past bij een fruitige rose of aromatische witte wijn."
    },
    "tajine": {
      wines: ["Grenache", "Rose", "Viognier", "Gewurztraminer"],
      explanation: "De zoet-hartige smaken van tajine combineren met een aromatische, fruitige wijn."
    },
    "hummus": {
      wines: ["Sauvignon Blanc", "Verdejo", "Albarino", "Rose"],
      explanation: "De romige sesamsmaak van hummus past bij een frisse, citrusachtige witte wijn."
    },

    // ---- VEGETARISCH ----
    "caprese": {
      wines: ["Vermentino", "Soave", "Pinot Grigio", "Sauvignon Blanc"],
      explanation: "Mozzarella, tomaat en basilicum passen bij een lichte, Italiaanse witte wijn."
    },
    "paddenstoelenrisotto": {
      wines: ["Barolo", "Barbaresco", "Nebbiolo", "Pinot Noir"],
      explanation: "De aardse paddenstoelen verdienen een elegante rode wijn met aardse tonen."
    },
    "ratatouille": {
      wines: ["Rose de Provence", "Cotes du Rhone", "Grenache", "Vermentino"],
      explanation: "Dit Provencaalse groentegerecht past perfect bij een rose uit dezelfde regio."
    },
    "quiche": {
      wines: ["Chardonnay", "Pinot Blanc", "Rose", "Gruner Veltliner"],
      explanation: "Quiche met ei en room past bij een wijn met body en milde zuren."
    },
    "groentecurry": {
      wines: ["Riesling", "Gewurztraminer", "Viognier", "Torrontes"],
      explanation: "Groentecurry met kokosmelk past bij een aromatische wijn met een vleug zoetheid."
    },
    "salade": {
      wines: ["Sauvignon Blanc", "Vinho Verde", "Pinot Grigio", "Rose"],
      explanation: "Een frisse salade vraagt om een even frisse, lichte wijn."
    },
    "gazpacho": {
      wines: ["Albarino", "Verdejo", "Rose", "Sherry Fino"],
      explanation: "Koude tomatensoep past bij een koele, droge Spaanse witte wijn of fino sherry."
    },
    "french onion soup": {
      wines: ["Chardonnay", "Beaujolais", "Cotes du Rhone", "Pinot Noir"],
      explanation: "De diepe, karamelachtige uiensmaak past bij een wijn met wat body en warmte."
    },

    // ---- DESSERT ----
    "chocoladetaart": {
      wines: ["Port", "Banyuls", "Maury", "Recioto della Valpolicella"],
      explanation: "Rijke chocolade verdient een zoete rode wijn die de cacao-intensiteit matcht."
    },
    "tiramisu": {
      wines: ["Marsala", "Vin Santo", "Moscato d'Asti", "Amaretto"],
      explanation: "De koffie- en mascarponetonen van tiramisu passen bij een Italiaanse dessertklassieker."
    },
    "creme brulee": {
      wines: ["Sauternes", "Tokaji", "Muscat de Beaumes-de-Venise", "Late Harvest Riesling"],
      explanation: "De karamel en vanille van creme brulee worden versterkt door een rijke, zoete wijn."
    },
    "appeltaart": {
      wines: ["Riesling Spatlese", "Gewurztraminer Vendanges Tardives", "Cidre", "Ice Wine"],
      explanation: "De appel en kaneel smaken worden versterkt door een zoete, aromatische wijn."
    },
    "panna cotta": {
      wines: ["Moscato d'Asti", "Asti Spumante", "Prosecco", "Passito"],
      explanation: "De zachte vanillesmaak van panna cotta past bij een licht mousserende, zoete wijn."
    },
    "cheesecake": {
      wines: ["Sauternes", "Late Harvest Sauvignon Blanc", "Moscato", "Riesling Auslese"],
      explanation: "De romige rijkheid van cheesecake combineert met een fruitig-zoete wijn."
    },
    "fruit dessert": {
      wines: ["Moscato d'Asti", "Riesling Spatlese", "Prosecco", "Rose Champagne"],
      explanation: "Vers fruit wordt verrijkt door een licht zoete, fruitige wijn."
    },
    "stroopwafel": {
      wines: ["Moscato d'Asti", "Ice Wine", "Pedro Ximenez", "Tawny Port"],
      explanation: "De karameltoffee van stroopwafel past bij een zoete, ronde wijn."
    },
    "bossche bol": {
      wines: ["Banyuls", "Port", "Maury", "Recioto"],
      explanation: "De chocoladeglazuur en slagroom van een Bossche bol vragen om een zoete, volle wijn."
    },

    // ---- BORRELGERECHTEN ----
    "olijven": {
      wines: ["Sherry Fino", "Vermentino", "Albarino", "Rose"],
      explanation: "De ziltige tonen van olijven passen bij een droge, minerale wijn."
    },
    "bruschetta": {
      wines: ["Vermentino", "Soave", "Chianti", "Pinot Grigio"],
      explanation: "Knapperig brood met tomaat en basilicum past bij een frisse Italiaanse wijn."
    },
    "noten": {
      wines: ["Sherry Amontillado", "Tawny Port", "Chardonnay", "Viognier"],
      explanation: "De notensmaak wordt versterkt door een wijn met nootachtige tonen."
    },

    // ---- BBQ / GRILL ----
    "hamburger": {
      wines: ["Zinfandel", "Malbec", "Shiraz", "Primitivo"],
      explanation: "Een sappige hamburger vraagt om een fruitige, volle rode wijn."
    },
    "pulled pork": {
      wines: ["Zinfandel", "Shiraz", "Malbec", "Primitivo"],
      explanation: "De zoet-rokerige smaak van pulled pork past bij een volle, rijpe rode wijn."
    },

    // ---- SPECIALE GELEGENHEDEN ----
    "gourmet": {
      wines: ["Champagne", "Pinot Noir", "Rose", "Riesling"],
      explanation: "Bij gourmetten kies je een veelzijdige wijn; champagne werkt altijd."
    },
    "kerstdiner": {
      wines: ["Champagne", "Barolo", "Chateauneuf-du-Pape", "Meursault"],
      explanation: "Kerst is het moment voor een bijzondere fles die het diner waardig is."
    },
    "high tea": {
      wines: ["Champagne", "Prosecco", "Rose", "Moscato d'Asti"],
      explanation: "De fijne hapjes en zoete treats van high tea passen bij bubbels of lichte wijn."
    },

    // ---- SOEPEN ----
    "tomatensoep": {
      wines: ["Rose", "Beaujolais", "Vermentino", "Sauvignon Blanc"],
      explanation: "De zuurgraad van tomatensoep past bij een frisse rose of lichte witte wijn."
    },
    "pompoensoep": {
      wines: ["Chardonnay", "Viognier", "Pinot Gris", "Gewurztraminer"],
      explanation: "De zachte zoetheid van pompoensoep combineert met een volle, aromatische witte wijn."
    },
    "mosterdsoep": {
      wines: ["Gruner Veltliner", "Riesling", "Sauvignon Blanc", "Pinot Blanc"],
      explanation: "De scherpe mosterdsmaak wordt gebalanceerd door een frisse, droge witte wijn."
    },
    "aspergesoep": {
      wines: ["Sauvignon Blanc", "Gruner Veltliner", "Muscat sec", "Riesling"],
      explanation: "Asperges zijn notoir lastig bij wijn; een droge Sauvignon Blanc of Muscat werkt het best."
    },
    "bouillabaisse": {
      wines: ["Rose de Provence", "Vermentino", "Cotes de Provence Blanc", "Bandol Rose"],
      explanation: "Deze Provencaalse vissoep verdient een wijn uit dezelfde zonnige regio."
    }
  },

  /* ================================================================
   *  2. CATEGORIE-REGELS (30+)
   * ================================================================ */
  categoryRules: [

    // ---- ROOD VLEES ----
    {
      foodCategory: "vlees.roodVlees.gegrild",
      wineTypes: ["rood"],
      profiles: { body: [4, 5], tannin: [3, 5] },
      topPicks: ["Cabernet Sauvignon", "Malbec", "Syrah"],
      explanation: "Gegrild rood vlees vraagt om een volle rode wijn met stevige tannines."
    },
    {
      foodCategory: "vlees.roodVlees.gestoofd",
      wineTypes: ["rood"],
      profiles: { body: [3, 5], tannin: [2, 4], acidity: [3, 5] },
      topPicks: ["Merlot", "Cotes du Rhone", "Tempranillo", "Primitivo"],
      explanation: "Gestoofd vlees met rijke sauzen past bij een volle rode wijn met goede zuurgraad."
    },
    {
      foodCategory: "vlees.roodVlees.gebraden",
      wineTypes: ["rood"],
      profiles: { body: [3, 5], tannin: [3, 5] },
      topPicks: ["Bordeaux", "Rioja Reserva", "Cabernet Sauvignon"],
      explanation: "Gebraden rood vlees combineert met een gestructureerde, klassieke rode wijn."
    },
    {
      foodCategory: "vlees.roodVlees.rauw",
      wineTypes: ["rood"],
      profiles: { body: [1, 3], tannin: [1, 3] },
      topPicks: ["Pinot Noir", "Beaujolais", "Valpolicella"],
      explanation: "Rauw vlees zoals carpaccio vraagt om een lichte, fruitige rode wijn."
    },

    // ---- WIT VLEES ----
    {
      foodCategory: "vlees.witVlees.gegrild",
      wineTypes: ["wit", "rood", "rose"],
      profiles: { body: [2, 4], tannin: [1, 3] },
      topPicks: ["Chardonnay", "Viognier", "Pinot Noir"],
      explanation: "Gegrild wit vlees is veelzijdig en past bij volle witte of lichte rode wijnen."
    },
    {
      foodCategory: "vlees.witVlees.gestoofd",
      wineTypes: ["wit", "rood"],
      profiles: { body: [3, 4], acidity: [2, 4] },
      topPicks: ["Chardonnay", "Bourgogne Blanc", "Pinot Noir"],
      explanation: "Gestoofd wit vlees met saus past bij een volle witte of medium rode wijn."
    },
    {
      foodCategory: "vlees.witVlees.gebraden",
      wineTypes: ["wit", "rood"],
      profiles: { body: [2, 4] },
      topPicks: ["Chardonnay", "Pinot Noir", "Beaujolais"],
      explanation: "Gebraden gevogelte combineert met een elegante witte of lichte rode wijn."
    },
    {
      foodCategory: "vlees.witVlees.gepaneerd",
      wineTypes: ["wit", "rose"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Gruner Veltliner", "Riesling", "Pinot Grigio"],
      explanation: "Gepaneerd vlees wordt gesneden door frisse wijnen met hoge zuurgraad."
    },

    // ---- CHARCUTERIE ----
    {
      foodCategory: "vlees.charcuterie",
      wineTypes: ["rood", "rose", "mousserende"],
      profiles: { body: [2, 3], tannin: [1, 3] },
      topPicks: ["Beaujolais", "Chianti", "Rose", "Lambrusco"],
      explanation: "Charcuterie is op zijn best met een ongecompliceerde, fruitige wijn."
    },

    // ---- WITTE VIS ----
    {
      foodCategory: "vis.witteVis",
      wineTypes: ["wit"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Chablis", "Muscadet", "Albarino", "Pinot Grigio"],
      explanation: "Witte vis heeft een subtiele smaak die vraagt om een frisse, minerale witte wijn."
    },
    {
      foodCategory: "vis.witteVis.gebakken",
      wineTypes: ["wit", "mousserende"],
      profiles: { body: [1, 3], acidity: [4, 5] },
      topPicks: ["Muscadet", "Pinot Grigio", "Prosecco", "Vinho Verde"],
      explanation: "Gebakken vis wordt gesneden door hoge zuren en verfrissende bubbels."
    },

    // ---- VETTE VIS ----
    {
      foodCategory: "vis.vetteVis",
      wineTypes: ["wit", "rood", "rose"],
      profiles: { body: [2, 4], acidity: [3, 5] },
      topPicks: ["Chardonnay", "Rose", "Pinot Noir", "Albarino"],
      explanation: "Vette vis kan een vollere wijn aan; de vettigheid wordt door zuur in balans gehouden."
    },

    // ---- SCHAAL- EN SCHELPDIEREN ----
    {
      foodCategory: "vis.schaalEnSchelpdieren",
      wineTypes: ["wit", "mousserende"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Champagne", "Chablis", "Muscadet", "Albarino"],
      explanation: "Schaal- en schelpdieren zijn klassieke champagnepartners; mineraliteit is de sleutel."
    },

    // ---- PASTA MET TOMATENSAUS ----
    {
      foodCategory: "pasta.sauzen.tomaat",
      wineTypes: ["rood"],
      profiles: { body: [2, 4], acidity: [3, 5], tannin: [2, 3] },
      topPicks: ["Chianti", "Sangiovese", "Montepulciano", "Barbera"],
      explanation: "Tomatensaus heeft hoge zuren; kies een Italiaanse rode wijn met matchende zuurgraad."
    },

    // ---- PASTA MET ROOMSAUS ----
    {
      foodCategory: "pasta.sauzen.room",
      wineTypes: ["wit"],
      profiles: { body: [2, 4], acidity: [2, 4] },
      topPicks: ["Gavi", "Verdicchio", "Chardonnay", "Pinot Grigio"],
      explanation: "Romige pastasauzen vragen om een volle witte wijn met voldoende zuur."
    },

    // ---- PASTA MET PESTO ----
    {
      foodCategory: "pasta.sauzen.pesto",
      wineTypes: ["wit"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Vermentino", "Soave", "Gavi", "Sauvignon Blanc"],
      explanation: "De kruidige basilicum van pesto past bij een aromatische, frisse witte wijn."
    },

    // ---- PASTA MET OLIE ----
    {
      foodCategory: "pasta.sauzen.olie",
      wineTypes: ["wit"],
      profiles: { body: [1, 3], acidity: [3, 4] },
      topPicks: ["Vermentino", "Falanghina", "Greco di Tufo", "Pinot Grigio"],
      explanation: "Olijfolie-gebaseerde pasta is licht en past bij een minerale Italiaanse witte wijn."
    },

    // ---- HARDE KAAS ----
    {
      foodCategory: "kaas.types.hard",
      wineTypes: ["rood", "versterkt"],
      profiles: { body: [3, 5], tannin: [3, 5] },
      topPicks: ["Amarone", "Barolo", "Port", "Rioja Gran Reserva"],
      explanation: "Harde, gerijpte kazen hebben een intense smaak die stevige wijnen nodig heeft."
    },

    // ---- ZACHTE KAAS ----
    {
      foodCategory: "kaas.types.zacht",
      wineTypes: ["wit", "mousserende", "rood"],
      profiles: { body: [2, 4] },
      topPicks: ["Champagne", "Chardonnay", "Pinot Noir", "Beaujolais"],
      explanation: "Zachte kazen zijn romig en passen bij elegante wijnen met finesse."
    },

    // ---- BLAUWE KAAS ----
    {
      foodCategory: "kaas.types.blauw",
      wineTypes: ["zoet", "versterkt"],
      profiles: { sweetness: [3, 5], body: [3, 5] },
      topPicks: ["Sauternes", "Port", "Tokaji", "Recioto"],
      explanation: "De intense, zoute smaak van blauwe kaas wordt gebalanceerd door zoetheid in de wijn."
    },

    // ---- GEITENKAAS ----
    {
      foodCategory: "kaas.types.geit",
      wineTypes: ["wit"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Sancerre", "Sauvignon Blanc", "Pouilly-Fume"],
      explanation: "De klassieke combinatie van geitenkaas en Sancerre is een ware match made in heaven."
    },

    // ---- BORRELHAPJES - GEFRITUURD ----
    {
      foodCategory: "borrelhapjes.types.gefrituurde",
      wineTypes: ["mousserende", "wit", "rose"],
      profiles: { acidity: [3, 5], body: [1, 3] },
      topPicks: ["Prosecco", "Champagne", "Rose", "Lambrusco"],
      explanation: "Gefrituurd eten wordt gesneden door bubbels en hoge zuren."
    },

    // ---- BORRELHAPJES - NOTEN ----
    {
      foodCategory: "borrelhapjes.types.noten",
      wineTypes: ["versterkt", "wit"],
      profiles: { body: [2, 4] },
      topPicks: ["Sherry Amontillado", "Tawny Port", "Viognier"],
      explanation: "Noten hebben een nootachtige smaak die past bij sherry of volle witte wijnen."
    },

    // ---- VEGETARISCH LICHT ----
    {
      foodCategory: "vegetarisch.types.licht",
      wineTypes: ["wit", "rose"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Sauvignon Blanc", "Pinot Grigio", "Rose", "Vinho Verde"],
      explanation: "Lichte groentegerechten vragen om een frisse, lichte wijn."
    },

    // ---- VEGETARISCH ZWAAR ----
    {
      foodCategory: "vegetarisch.types.zwaar",
      wineTypes: ["rood", "wit"],
      profiles: { body: [3, 5] },
      topPicks: ["Pinot Noir", "Barolo", "Chardonnay", "Viognier"],
      explanation: "Stevige groentegerechten met paddenstoelen of truffel verdienen een volle wijn."
    },

    // ---- AZIATISCH JAPANS ----
    {
      foodCategory: "aziatisch.types.japans",
      wineTypes: ["wit", "mousserende"],
      profiles: { body: [1, 3], acidity: [3, 5] },
      topPicks: ["Champagne", "Chablis", "Gruner Veltliner", "Riesling"],
      explanation: "Japanse gerechten met subtiele umami passen bij minerale, frisse wijnen."
    },

    // ---- AZIATISCH THAIS ----
    {
      foodCategory: "aziatisch.types.thais",
      wineTypes: ["wit", "rose"],
      profiles: { body: [1, 3], sweetness: [1, 3], acidity: [3, 5] },
      topPicks: ["Riesling", "Gewurztraminer", "Rose", "Viognier"],
      explanation: "De zoet-zuur-pittige balans van Thais eten past bij aromatische, licht zoete wijnen."
    },

    // ---- AZIATISCH INDISCH ----
    {
      foodCategory: "aziatisch.types.indisch",
      wineTypes: ["wit", "rose"],
      profiles: { body: [2, 4], sweetness: [1, 3] },
      topPicks: ["Gewurztraminer", "Viognier", "Rose", "Torrontes"],
      explanation: "Indiase kruiden en hitte worden getemperd door aromatische wijnen met restsuiker."
    },

    // ---- AZIATISCH INDONESISCH ----
    {
      foodCategory: "aziatisch.types.indonesisch",
      wineTypes: ["wit", "rose", "rood"],
      profiles: { body: [2, 4] },
      topPicks: ["Gewurztraminer", "Rose", "Riesling", "Beaujolais"],
      explanation: "Indonesische gerechten met sambal en specerijen passen bij veelzijdige wijnen."
    },

    // ---- PIZZA ----
    {
      foodCategory: "pizza",
      wineTypes: ["rood"],
      profiles: { body: [2, 4], acidity: [3, 5], tannin: [1, 3] },
      topPicks: ["Chianti", "Barbera", "Montepulciano", "Valpolicella"],
      explanation: "Pizza met tomatensaus past bij een Italiaanse rode wijn met frisse zuren."
    },

    // ---- DESSERT CHOCOLADE ----
    {
      foodCategory: "dessert.types.chocolade",
      wineTypes: ["versterkt", "zoet"],
      profiles: { body: [4, 5], sweetness: [3, 5] },
      topPicks: ["Port", "Banyuls", "Maury", "Recioto"],
      explanation: "Chocoladedesserts verdienen een zoete, volle wijn die de bitterheid balanceert."
    },

    // ---- DESSERT FRUIT ----
    {
      foodCategory: "dessert.types.fruit",
      wineTypes: ["mousserende", "zoet"],
      profiles: { sweetness: [2, 4], acidity: [3, 5] },
      topPicks: ["Moscato d'Asti", "Riesling Spatlese", "Prosecco"],
      explanation: "Fruitdesserts passen bij licht zoete wijnen met frisse zuren."
    },

    // ---- DESSERT ROOM ----
    {
      foodCategory: "dessert.types.room",
      wineTypes: ["zoet", "mousserende"],
      profiles: { sweetness: [3, 5], body: [3, 5] },
      topPicks: ["Sauternes", "Tokaji", "Muscat de Beaumes-de-Venise"],
      explanation: "Romige desserts vragen om een rijke, zoete wijn die de textuur matcht."
    },

    // ---- HOLLANDS KLASSIEK - STAMPPOTTEN ----
    {
      foodCategory: "hollandsKlassiek.types.stamppotten",
      wineTypes: ["rood", "wit"],
      profiles: { body: [2, 4] },
      topPicks: ["Merlot", "Beaujolais", "Cotes du Rhone", "Riesling"],
      explanation: "Stevige stamppotten passen bij toegankelijke, fruitige wijnen."
    },

    // ---- HOLLANDS KLASSIEK - SNACKS ----
    {
      foodCategory: "hollandsKlassiek.types.snacks",
      wineTypes: ["mousserende", "rose"],
      profiles: { acidity: [3, 5], body: [1, 3] },
      topPicks: ["Prosecco", "Champagne", "Rose", "Lambrusco"],
      explanation: "Hollandse snacks worden perfect begeleid door bubbels die het vet snijden."
    },

    // ---- MEXICAANS ----
    {
      foodCategory: "mexicaans",
      wineTypes: ["rood", "rose"],
      profiles: { body: [2, 4], acidity: [3, 5] },
      topPicks: ["Malbec", "Zinfandel", "Rose", "Tempranillo"],
      explanation: "Mexicaans eten met pittige smaken past bij fruitige, stevige wijnen."
    },

    // ---- MIDDEN-OOSTERS ----
    {
      foodCategory: "middenOosters",
      wineTypes: ["rose", "wit", "rood"],
      profiles: { body: [2, 4] },
      topPicks: ["Rose", "Viognier", "Grenache", "Syrah"],
      explanation: "Midden-Oosterse gerechten met kruiden en specerijen passen bij rose of aromatische wijnen."
    },

    // ---- BBQ / GRILL ----
    {
      foodCategory: "grillBbq",
      wineTypes: ["rood"],
      profiles: { body: [3, 5], tannin: [3, 5] },
      topPicks: ["Malbec", "Zinfandel", "Shiraz", "Cabernet Sauvignon"],
      explanation: "BBQ- en grillgerechten met hun rokerige smaken vragen om krachtige rode wijnen."
    }
  ],

  /* ================================================================
   *  3. BEREIDINGSWIJZE-MODIFIERS
   *     Passen het wijnprofiel aan op basis van hoe het gerecht is bereid.
   *     Positieve waarden = zwaarder/intenser, negatieve = lichter/frisser.
   * ================================================================ */
  cookingMethodModifiers: {
    "gegrild": { body: 1, tannin: 1 },
    "gerookt": { body: 1, tannin: 1 },
    "gestoofd": { acidity: 1, body: 1 },
    "gebraden": { body: 1 },
    "gebakken": { acidity: 1 },
    "gefrituurd": { acidity: 2 },
    "gepaneerd": { acidity: 1 },
    "rauw": { body: -1, tannin: -1 },
    "gestoomd": { body: -1 },
    "gepocheerd": { body: -1, acidity: 1 },
    "gemarineerd": { acidity: 1 },
    "gekaramelliseerd": { sweetness: 1 },
    "geflambeerd": { body: 1 },
    "gewok": { acidity: 1 },
    "sous vide": { body: 0 },
    "in de oven": { body: 1 },
    "op de plancha": { body: 1, tannin: 1 }
  },

  /* ================================================================
   *  4. SAUS-MODIFIERS
   *     Passen het wijnprofiel aan op basis van de saus.
   * ================================================================ */
  sauceModifiers: {
    "roomsaus": { body: 1, sweetness: 1 },
    "tomatensaus": { acidity: 1 },
    "rode wijnsaus": { tannin: 1, body: 1 },
    "witte wijnsaus": { acidity: 1 },
    "jus": { body: 1 },
    "pepersaus": { tannin: 1, body: 1 },
    "champignonsaus": { body: 1 },
    "bearnaisesaus": { body: 1, acidity: -1 },
    "hollandaisesaus": { body: 1, acidity: -1 },
    "chimichurri": { acidity: 1 },
    "bbq saus": { sweetness: 1, body: 1 },
    "teriyakisaus": { sweetness: 1 },
    "hoisinsaus": { sweetness: 1, body: 1 },
    "sojasaus": { body: 1 },
    "vissaus": { body: 1 },
    "currysaus": { sweetness: 1, body: 1 },
    "pestosaus": { acidity: 1 },
    "citroenboter": { acidity: 1 },
    "truffelolie": { body: 1 },
    "sambal": { body: 1, sweetness: 1 },
    "pindasaus": { sweetness: 1, body: 1 },
    "kokossaus": { sweetness: 1, body: 1 },
    "mosterdsaus": { acidity: 1 },
    "knoflooksaus": { body: 1 },
    "salsa verde": { acidity: 1 },
    "kruidenboter": { body: 1 },
    "beurre blanc": { acidity: 1, body: 1 },
    "gravy": { body: 1 },
    "cranberrysaus": { sweetness: 1, acidity: 1 },
    "appelmoes": { sweetness: 1 }
  }
};
