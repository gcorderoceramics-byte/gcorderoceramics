// French and German for everything that comes from works.js.
// The names of the pieces are not translated: they stay in English in every language.
// The left side is the English text, in lower case. A text with no entry here is shown in English.
const TRANSLATIONS = {
  // Materials
  "stoneware form in cobalt-black glaze": ["Forme en grès, émail noir cobalt", "Steinzeugform mit kobaltschwarzer Glasur"],
  "stoneware form in cobalt-black exterior and red interior glaze": ["Forme en grès, émail noir cobalt à l’extérieur et rouge à l’intérieur", "Steinzeugform, aussen kobaltschwarz und innen rot glasiert"],
  "stoneware vessel in cobalt black glaze": ["Vase en grès, émail noir cobalt", "Steinzeuggefäss mit kobaltschwarzer Glasur"],
  "stoneware jar in cobalt black glaze and red interior glaze": ["Jarre en grès, émail noir cobalt et intérieur rouge", "Deckelgefäss aus Steinzeug, kobaltschwarz glasiert, innen rot"],
  "stoneware vessel in wood-ash glaze": ["Vase en grès, émail à la cendre de bois", "Steinzeuggefäss mit Holzascheglasur"],
  "stoneware form in wood-ash glaze": ["Forme en grès, émail à la cendre de bois", "Steinzeugform mit Holzascheglasur"],
  "up-cycled stoneware and porcelain form in wood-ash glaze": ["Forme en grès et porcelaine de réemploi, émail à la cendre de bois", "Form aus wiederverwertetem Steinzeug und Porzellan mit Holzascheglasur"],
  "porcelain vessel in wood-ash glaze": ["Vase en porcelaine, émail à la cendre de bois", "Porzellangefäss mit Holzascheglasur"],
  "stoneware vessel with unglazed exterior and wood-ash glaze interior": ["Vase en grès, extérieur non émaillé, intérieur émaillé à la cendre de bois", "Steinzeuggefäss, aussen unglasiert, innen mit Holzascheglasur"],
  "dancing bottle is a stoneware jar that is unglazed on the outside, lined with an sg20 and wood-ash glaze inside.": ["Bouteille dansante est une jarre en grès, non émaillée à l’extérieur et revêtue d’un émail SG20 et cendre de bois à l’intérieur.", "Tanzende Flasche ist ein Steinzeuggefäss, aussen unglasiert und innen mit einer SG20- und Holzascheglasur überzogen."],
  "dancing jar is a stoneware jar that is unglazed on the outside, and lined with an sg20 and wood-ash glaze on the inside.": ["Jarre dansante est une jarre en grès, non émaillée à l’extérieur et revêtue d’un émail SG20 et cendre de bois à l’intérieur.", "Tanzendes Deckelgefäss ist aus Steinzeug, aussen unglasiert und innen mit einer SG20- und Holzascheglasur überzogen."],
  "stoneware form in shino glaze": ["Forme en grès, émail shino", "Steinzeugform mit Shino-Glasur"],
  "stoneware vessel in shino glaze": ["Vase en grès, émail shino", "Steinzeuggefäss mit Shino-Glasur"],
  "stoneware bucket in shino glaze": ["Seau en grès, émail shino", "Steinzeugeimer mit Shino-Glasur"],
  "stoneware jar in shino glaze": ["Jarre en grès, émail shino", "Deckelgefäss aus Steinzeug mit Shino-Glasur"],
  "stoneware vessel in shino and wood-ash glaze": ["Vase en grès, émail shino et cendre de bois", "Steinzeuggefäss mit Shino- und Holzascheglasur"],
  "stoneware jar in shino and wood-ash glaze": ["Jarre en grès, émail shino et cendre de bois", "Deckelgefäss aus Steinzeug mit Shino- und Holzascheglasur"],
  "vessel in sg20 glaze": ["Vase, émail SG20", "Gefäss mit SG20-Glasur"],
  "vessel in sg20, wood-ash, and red glaze": ["Vase, émaux SG20, cendre de bois et rouge", "Gefäss mit SG20-, Holzasche- und roter Glasur"],
  "stoneware jar in sg20 glaze and red interior glaze": ["Jarre en grès, émail SG20 et intérieur rouge", "Deckelgefäss aus Steinzeug mit SG20-Glasur, innen rot"],
  "porcelain form in red glaze": ["Forme en porcelaine, émail rouge", "Porzellanform mit roter Glasur"],
  "porcelain jar in natural wood-ash glaze": ["Jarre en porcelaine, émail naturel de cendre de bois", "Deckelgefäss aus Porzellan mit natürlicher Holzascheglasur"],
  "porcelain in natural ash glaze": ["Porcelaine, émail naturel de cendre", "Porzellan mit natürlicher Ascheglasur"],
  "stoneware sake bottle and three sake cups in natural ash glaze": ["Bouteille à saké et trois coupes à saké en grès, émail naturel de cendre", "Sakeflasche und drei Sakebecher aus Steinzeug mit natürlicher Ascheglasur"],
  "stoneware vessel in natural ash glaze": ["Vase en grès, émail naturel de cendre", "Steinzeuggefäss mit natürlicher Ascheglasur"],
  "stoneware jar in natural ash glaze": ["Jarre en grès, émail naturel de cendre", "Deckelgefäss aus Steinzeug mit natürlicher Ascheglasur"],
  "stoneware jar with natural ash glaze": ["Jarre en grès, émail naturel de cendre", "Deckelgefäss aus Steinzeug mit natürlicher Ascheglasur"],

  // Firing
  "firing: cone 10 gas reduction": ["Cuisson : gaz, réduction, cône 10", "Brand: Gas, Reduktion, Kegel 10"],
  "firing: cone 6 anagama": ["Cuisson : anagama, cône 6", "Brand: Anagama, Kegel 6"],
  "firing: anagama wood-fire": ["Cuisson : au bois, anagama", "Brand: Holzbrand, Anagama"],
  "firing: anagama wood-fire cone 10 reduction": ["Cuisson : au bois, anagama, réduction, cône 10", "Brand: Holzbrand, Anagama, Reduktion, Kegel 10"],
  "firing: wood-fire anagama reduction, cone 10": ["Cuisson : au bois, anagama, réduction, cône 10", "Brand: Holzbrand, Anagama, Reduktion, Kegel 10"],
  "firing: wood-fire anagama reduction cone 10/11": ["Cuisson : au bois, anagama, réduction, cône 10/11", "Brand: Holzbrand, Anagama, Reduktion, Kegel 10/11"],

  // Use and care
  "food safe, dishwasher safe, microwave safe, and water-tight vessel.": ["Convient aux aliments, au lave-vaisselle et au micro-ondes ; étanche.", "Lebensmittelecht, spülmaschinenfest, mikrowellengeeignet und wasserdicht."],
  "this cup is a food safe, dishwasher safe, microwave safe, and water-tight vessel.": ["Cette tasse convient aux aliments, au lave-vaisselle et au micro-ondes, et elle est étanche.", "Diese Tasse ist lebensmittelecht, spülmaschinenfest, mikrowellengeeignet und wasserdicht."],
  "this bucket is dishwasher safe and food safe.": ["Ce seau convient au lave-vaisselle et aux aliments.", "Dieser Eimer ist spülmaschinenfest und lebensmittelecht."],
  "this bucket is a food-safe and water-tight vessel.": ["Ce seau convient aux aliments et il est étanche.", "Dieser Eimer ist lebensmittelecht und wasserdicht."],
  "this vessel is non-toxic and water-tight": ["Ce vase est non toxique et étanche.", "Dieses Gefäss ist ungiftig und wasserdicht."],
  "this vessel is water-tight and non-toxic": ["Ce vase est étanche et non toxique.", "Dieses Gefäss ist wasserdicht und ungiftig."],
  "this vessel is non-toxic, but is not water-tight": ["Ce vase est non toxique, mais il n’est pas étanche.", "Dieses Gefäss ist ungiftig, aber nicht wasserdicht."],
  "this piece is food-safe and water-tight": ["Cette pièce convient aux aliments et elle est étanche.", "Dieses Stück ist lebensmittelecht und wasserdicht."],
  "this jar is non-toxic and food-safe": ["Cette jarre est non toxique et convient aux aliments.", "Dieses Gefäss ist ungiftig und lebensmittelecht."],
  "this jar is non-toxic and water-tight": ["Cette jarre est non toxique et étanche.", "Dieses Gefäss ist ungiftig und wasserdicht."],
  "this jar is food safe, microwave safe, and dishwasher safe.": ["Cette jarre convient aux aliments, au micro-ondes et au lave-vaisselle.", "Dieses Deckelgefäss ist lebensmittelecht, mikrowellengeeignet und spülmaschinenfest."],
  "this pitcher is a food safe, dishwasher safe and water-tight vessel.": ["Ce pichet convient aux aliments et au lave-vaisselle, et il est étanche.", "Dieser Krug ist lebensmittelecht, spülmaschinenfest und wasserdicht."],
  "\"stoneware jar in natural ash glaze\" is non-toxic and not water-tight": ["« Jarre en grès, émail naturel de cendre » est non toxique et n’est pas étanche.", "«Deckelgefäss aus Steinzeug mit natürlicher Ascheglasur» ist ungiftig und nicht wasserdicht."],
  "\"stoneware jar in natural ash glaze\" is a food safe, water-tight vessel. hand-wash only and not recommended for cooking.": ["« Jarre en grès, émail naturel de cendre » convient aux aliments et est étanche. Lavage à la main uniquement ; déconseillé pour la cuisson.", "«Deckelgefäss aus Steinzeug mit natürlicher Ascheglasur» ist lebensmittelecht und wasserdicht. Nur von Hand abwaschen; zum Kochen nicht empfohlen."],
  "\"wood-fired porcelain vessel\" is a food safe, water-tight vessel. hand-wash only and not recommended for cooking.": ["« Wood-fired Porcelain Vessel » convient aux aliments et est étanche. Lavage à la main uniquement ; déconseillé pour la cuisson.", "«Wood-fired Porcelain Vessel» ist lebensmittelecht und wasserdicht. Nur von Hand abwaschen; zum Kochen nicht empfohlen."],
  "\"cylindrical wood-fired jar\" is a food safe, water-tight vessel. hand-wash recommended": ["« Cylindrical Wood-fired Jar » convient aux aliments et est étanche. Lavage à la main recommandé.", "«Cylindrical Wood-fired Jar» ist lebensmittelecht und wasserdicht. Handwäsche empfohlen."],
  "\"shino bucket\" is non-toxic and water-tight": ["« Shino Bucket » est non toxique et étanche.", "«Shino Bucket» ist ungiftig und wasserdicht."],
  "\"shino bucket\" is non-toxic and not water-tight": ["« Shino Bucket » est non toxique et n’est pas étanche.", "«Shino Bucket» ist ungiftig und nicht wasserdicht."],
};

// Categories: [name, introduction] in each language. A category with no piece in works.js is not shown.
const CATEGORIES = {
  "anagama-wood-fired-pieces": {
    en: ["Anagama fired", "This selection collects all the pieces that are currently available that have been fired through Anagama. This is a traditional Japanese wood-fired kiln that can reach temperatures around 1300 °C, often over several days of continuous stoking. The ash and flame naturally interact with the clay surfaces, creating unpredictable, glassy deposits and earthy color variations. This process is highly prized for its ability to produce unique, organic surfaces that reflect the dynamics of fire, ash, and atmosphere."],
    fr: ["Cuisson anagama", "Cette sélection réunit toutes les pièces actuellement disponibles qui ont été cuites en anagama. Ce four à bois traditionnel japonais peut atteindre environ 1300 °C, souvent après plusieurs jours d’alimentation continue du feu. La cendre et la flamme agissent naturellement sur la surface de l’argile et y créent des dépôts vitreux imprévisibles et des variations de couleurs terreuses. Ce procédé est très apprécié pour ses surfaces uniques et organiques, qui reflètent la dynamique du feu, de la cendre et de l’atmosphère."],
    de: ["Anagama-Brand", "Diese Auswahl umfasst alle derzeit erhältlichen Stücke, die im Anagama gebrannt wurden. Dieser traditionelle japanische Holzofen kann rund 1300 °C erreichen, oft nach mehreren Tagen ununterbrochenen Feuerns. Asche und Flamme wirken auf natürliche Weise auf die Tonoberfläche ein und schaffen unvorhersehbare, glasige Ablagerungen und erdige Farbvariationen. Das Verfahren wird sehr geschätzt, weil es einzigartige, organische Oberflächen hervorbringt, in denen sich die Dynamik von Feuer, Asche und Atmosphäre spiegelt."],
  },
  "gas-fired-pieces": {
    en: ["Gas fired", "This section collects all the cone 10 reduction, gas-fired pieces currently available. Gas-fired reduction is a high-temperature ceramic firing process reaching about 1300 °C, where the supply of oxygen in the kiln atmosphere is deliberately restricted. This reduction atmosphere alters how clays and glazes mature, producing effects such as deep iron reds, celadons, and copper reds. It is especially valued for creating rich, varied glaze colors and textures that differ from those in oxidation firings."],
    fr: ["Cuisson au gaz", "Cette section réunit toutes les pièces actuellement disponibles cuites au gaz, en réduction, au cône 10. La réduction au gaz est une cuisson céramique à haute température, à environ 1300 °C, où l’apport d’oxygène dans le four est volontairement limité. Cette atmosphère réductrice modifie la maturation des argiles et des émaux et produit notamment des rouges de fer profonds, des céladons et des rouges de cuivre. Elle est particulièrement appréciée pour la richesse et la variété de ses couleurs et de ses textures, différentes de celles des cuissons en oxydation."],
    de: ["Gasbrand", "Dieser Bereich umfasst alle derzeit erhältlichen Stücke aus dem Gasbrand, in Reduktion bei Kegel 10. Der reduzierende Gasbrand ist ein Hochtemperaturbrand bei etwa 1300 °C, bei dem die Sauerstoffzufuhr im Ofen bewusst eingeschränkt wird. Diese Atmosphäre verändert, wie Tone und Glasuren ausreifen, und bringt Effekte wie tiefe Eisenrottöne, Seladon und Kupferrot hervor. Geschätzt wird sie besonders für reiche, vielfältige Glasurfarben und Texturen, die sich von jenen im Oxidationsbrand unterscheiden."],
  },
  "drinking-wares": {
    en: ["Drinkware", "Drinking vessels that are available for purchase. Each piece has its materials, dimensions, and firing process listed in the description."],
    fr: ["Pour boire", "Pièces à boire disponibles à la vente. La description de chaque pièce indique ses matériaux, ses dimensions et sa cuisson."],
    de: ["Trinkgefässe", "Trinkgefässe, die zum Verkauf stehen. Material, Masse und Brand stehen in der Beschreibung jedes Stücks."],
  },
  "pitchers": {en: ["Pitchers"], fr: ["Pichets"], de: ["Krüge"]},
  "bowls": {en: ["Bowls and platters"], fr: ["Bols et plats"], de: ["Schalen und Platten"]},
  "jars": {en: ["Jars", "Lidded jars that are available for purchase."], fr: ["Jarres", "Jarres à couvercle disponibles à la vente."], de: ["Deckelgefässe", "Gefässe mit Deckel, die zum Verkauf stehen."]},
  "buckets": {en: ["Buckets"], fr: ["Seaux"], de: ["Eimer"]},
  "small-vessels": {en: ["Small vessels"], fr: ["Petits vases"], de: ["Kleine Gefässe"]},
  "large-vessels": {en: ["Large vessels"], fr: ["Grands vases"], de: ["Grosse Gefässe"]},
  "sculptural": {en: ["Sculptural"], fr: ["Sculptures"], de: ["Skulpturales"]},
};
// Shown for the categories that have no introduction of their own.
const DEFAULT_INTRO = {
  en: "Each piece has its materials, dimensions, and firing process listed in the description, along with whether it is food-safe or non-toxic.",
  fr: "La description de chaque pièce indique ses matériaux, ses dimensions et sa cuisson, et précise si elle convient aux aliments ou si elle est non toxique.",
  de: "Material, Masse und Brand stehen in der Beschreibung jedes Stücks, ebenso ob es lebensmittelecht oder ungiftig ist.",
};
