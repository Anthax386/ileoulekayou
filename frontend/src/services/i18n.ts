import { computed, ref } from 'vue'

export type Locale = 'fr' | 'en'
const locale = ref<Locale>((localStorage.getItem('ileoulekayou-locale') as Locale) || 'fr')

const messages = {
  fr: {
    overview: 'Vue d ensemble', ores: 'Minerais', locations: 'Localisations', refining: 'Raffinage', ready: 'Données prêtes', version: 'Version 0.1', live: 'Stanton · Live',
    reference: 'Référence', exploration: 'Exploration', optimization: 'Optimisation', center: 'Centre de préparation', prepareStart: 'Prépare ta prochaine', prepareEnd: 'expédition minière.', explore: 'Explore les minerais, repère les meilleures zones et compare les rendements avant de décoller.',
    oresCount: 'ressources référencées dans la base locale.', oresReferenced: 'Minerais référencés', miningZones: 'Zones de minage', refiningStations: 'Stations de raffinage', quickAccess: 'Accès rapide', minerTools: 'Outils du mineur', oreBase: 'Base des minerais', oreBaseDesc: 'Signatures, rareté et valeur de base.', locationFinder: 'Finder de localisations', locationFinderDesc: 'Trouve les zones adaptées à ton objectif.', refiningAdvisor: 'Conseiller raffinage', refiningAdvisorDesc: 'Compare les méthodes et les stations.',
    searchOre: 'Rechercher un minerai…', radarSignature: 'Signature radar…', searchLocation: 'Planète, station ou système…', mining: 'Minage', systems: 'Systèmes', locationType: 'Localisation', rarity: 'Rareté', refiningLabel: 'Raffinage', sort: 'Tri', name: 'Nom', result: 'résultat', results: 'résultats', asteroids: 'Astéroïdes', planets: 'Planètes', required: 'Requis', noRefining: 'Sans raffinage', noOre: 'Aucun minerai trouvé', tryAnother: 'Essaie une autre recherche ou méthode.', resourceSheet: 'Fiche ressource', knownLocations: 'Localisations connues', unknownRarity: 'Rareté inconnue', sellingStations: 'Voir les stations de vente sur UEX →',
    knownZones: 'zones connues dans la base locale.', searchZone: 'Rechercher une zone ou un minerai…', allSystems: 'Tous les systèmes', noLocation: 'Aucune localisation trouvée', tryLocation: 'Essaie une autre recherche ou un autre filtre.', asteroid: 'Astéroïde', planet: 'Planète', minerals: 'minerais', legendary: 'Légendaire', epic: 'Épique', rare: 'Rare', uncommon: 'Peu commune', common: 'Commune',
    refiningDesc: 'Compare les bonus de rendement disponibles selon le minerai choisi.', method: 'Méthode', stationsReferenced: 'stations référencées', averagePrice: 'Prix UEX moyen', unavailable: 'Indisponible', bestPrice: 'Meilleur prix', station: 'Station', bonus: 'Bonus de rendement', loading: '…', disclaimerTitle: 'Application en bêta test', disclaimerBody: 'Les données présentées peuvent être incomplètes ou incorrectes. Vérifie toujours les informations en jeu et partage tes retours pour nous aider à améliorer l outil.', 
  },
  en: {
    overview: 'Overview', ores: 'Ores', locations: 'Locations', refining: 'Refining', ready: 'Data ready', version: 'Version 0.1', live: 'Stanton · Live',
    reference: 'Reference', exploration: 'Exploration', optimization: 'Optimization', center: 'Preparation center', prepareStart: 'Prepare your next', prepareEnd: 'mining expedition.', explore: 'Explore ores, find the best areas and compare yields before taking off.',
    oresCount: 'resources listed in the local database.', oresReferenced: 'Ores listed', miningZones: 'Mining zones', refiningStations: 'Refining stations', quickAccess: 'Quick access', minerTools: 'Mining tools', oreBase: 'Ore database', oreBaseDesc: 'Signatures, rarity and base value.', locationFinder: 'Location finder', locationFinderDesc: 'Find areas that match your objective.', refiningAdvisor: 'Refining advisor', refiningAdvisorDesc: 'Compare methods and stations.',
    searchOre: 'Search for an ore…', radarSignature: 'Radar signature…', searchLocation: 'Planet, station or system…', mining: 'Mining', systems: 'Systems', locationType: 'Location type', rarity: 'Rarity', refiningLabel: 'Refining', sort: 'Sort', name: 'Name', result: 'result', results: 'results', asteroids: 'Asteroids', planets: 'Planets', required: 'Required', noRefining: 'No refining', noOre: 'No ore found', tryAnother: 'Try another search or method.', resourceSheet: 'Resource sheet', knownLocations: 'Known locations', unknownRarity: 'Unknown rarity', sellingStations: 'View selling stations on UEX →',
    knownZones: 'known zones in the local database.', searchZone: 'Search for a zone or ore…', allSystems: 'All systems', noLocation: 'No location found', tryLocation: 'Try another search or filter.', asteroid: 'Asteroid', planet: 'Planet', minerals: 'ores', legendary: 'Legendary', epic: 'Epic', rare: 'Rare', uncommon: 'Uncommon', common: 'Common',
    refiningDesc: 'Compare available yield bonuses for the selected ore.', method: 'Method', stationsReferenced: 'stations listed', averagePrice: 'Average UEX price', unavailable: 'Unavailable', bestPrice: 'Best price', station: 'Station', bonus: 'Yield bonus', loading: '…', disclaimerTitle: 'Beta test application', disclaimerBody: 'The data shown may be incomplete or inaccurate. Always verify information in-game and share your feedback to help improve the tool.',
  },
} as const

export const currentLocale = computed(() => locale.value)
export function translate(key: keyof typeof messages.fr) { return messages[locale.value][key] }
export function toggleLocale() { locale.value = locale.value === 'fr' ? 'en' : 'fr'; localStorage.setItem('ileoulekayou-locale', locale.value) }



