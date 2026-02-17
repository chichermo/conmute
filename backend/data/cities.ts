/**
 * Información detallada por ciudad: transportes, compañías, apps, enlaces, QR
 */

export interface TransportOperator {
  id: string;
  name: string;
  nameNl?: string;
  nameFr?: string;
  types: ("bus" | "tram" | "metro" | "train")[];
  region: string;
  website: string;
  appStore: string;
  playStore: string;
  ticketUrl?: string;
  planUrl?: string;
  apiDocs?: string;
}

export interface CityUsefulLink {
  id: string;
  purposeKey: string; // Para i18n: registration, tickets, population, housing, etc.
  label: string;
  url: string;
  description?: string;
}

export interface CityDetail {
  id: string;
  nameEn: string;
  nameNl: string;
  nameFr: string;
  region: "brussels" | "flanders" | "wallonia";
  transportOperators: string[]; // ids de TransportOperator
  usefulLinks: CityUsefulLink[];
  website: string;
  registrationUrl?: string;
  contactPhone?: string;
  postalCodes: string[];
  communeCode: string;
}

export const TRANSPORT_OPERATORS: TransportOperator[] = [
  {
    id: "sncb",
    name: "SNCB/NMBS",
    nameNl: "NMBS",
    nameFr: "SNCB",
    types: ["train"],
    region: "Bélgica",
    website: "https://www.belgiantrain.be",
    appStore: "https://apps.apple.com/app/sncb/id336084004",
    playStore: "https://play.google.com/store/apps/details?id=be.belgiumrail.mobile",
    ticketUrl: "https://www.belgiantrain.be/en/tickets",
    planUrl: "https://www.belgiantrain.be/en/tickets/search",
    apiDocs: "https://docs.irail.be",
  },
  {
    id: "stib",
    name: "STIB/MIVB",
    nameNl: "MIVB",
    nameFr: "STIB",
    types: ["metro", "tram", "bus"],
    region: "Bruselas",
    website: "https://www.stib-mivb.be",
    appStore: "https://apps.apple.com/app/stib-mivb/id377183098",
    playStore: "https://play.google.com/store/apps/details?id=be.stib.mivb",
    ticketUrl: "https://www.stib-mivb.be/en/tickets.html",
    planUrl: "https://www.stib-mivb.be/en/timetables.html",
    apiDocs: "https://data.stib-mivb.brussels",
  },
  {
    id: "delijn",
    name: "De Lijn",
    types: ["bus", "tram"],
    region: "Flandes",
    website: "https://www.delijn.be",
    appStore: "https://apps.apple.com/app/de-lijn/id383597402",
    playStore: "https://play.google.com/store/apps/details?id=be.delijn.android",
    ticketUrl: "https://www.delijn.be/en/tickets/",
    planUrl: "https://www.delijn.be/en/routeplanner/",
    apiDocs: "https://data.delijn.be",
  },
  {
    id: "tec",
    name: "TEC",
    types: ["bus", "tram"],
    region: "Valonia",
    website: "https://www.letec.be",
    appStore: "https://apps.apple.com/app/tec/id418932896",
    playStore: "https://play.google.com/store/apps/details?id=be.letec.letec",
    ticketUrl: "https://www.letec.be/fr/titres-et-tarifs",
    planUrl: "https://www.letec.be/fr/itineraire",
    apiDocs: "https://transportdata.be",
  },
  {
    id: "charleroi-metro",
    name: "Métro de Charleroi",
    nameFr: "Métro de Charleroi",
    types: ["metro"],
    region: "Valonia (Charleroi)",
    website: "https://www.letec.be",
    appStore: "https://apps.apple.com/app/tec/id418932896",
    playStore: "https://play.google.com/store/apps/details?id=be.letec.letec",
    ticketUrl: "https://www.letec.be/fr/titres-et-tarifs",
    planUrl: "https://www.letec.be/fr/itineraire",
  },
];

export const CITY_DETAILS: CityDetail[] = [
  {
    id: "brussels",
    nameEn: "Brussels",
    nameNl: "Brussel",
    nameFr: "Bruxelles",
    region: "brussels",
    transportOperators: ["sncb", "stib", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Registro de población", url: "https://www.bruxelles.be/ma-demarche-administrative-0", description: "Inscripción en el ayuntamiento" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes STIB", url: "https://www.stib-mivb.be/en/tickets.html" },
      { id: "brupass", purposeKey: "seasonPass", label: "Brussels Pass / MOBIB", url: "https://www.stib-mivb.be/en/tickets.html" },
      { id: "housing", purposeKey: "housing", label: "Vivienda y urbanismo", url: "https://www.bruxelles.be/logement" },
    ],
    website: "https://www.bruxelles.be",
    registrationUrl: "https://www.bruxelles.be/ma-demarche-administrative-0",
    contactPhone: "+32 2 279 22 11",
    postalCodes: ["1000", "1020", "1120"],
    communeCode: "21004",
  },
  {
    id: "antwerp",
    nameEn: "Antwerp",
    nameNl: "Antwerpen",
    nameFr: "Anvers",
    region: "flanders",
    transportOperators: ["sncb", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Registro de población", url: "https://www.antwerpen.be/diensten/aangifte-van-verblijf", description: "Aangifte van verblijf" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes De Lijn", url: "https://www.delijn.be/en/tickets/" },
      { id: "de-lijn-antwerp", purposeKey: "planner", label: "Planificador De Lijn Antwerp", url: "https://www.delijn.be/en/gemeente/antwerpen/" },
      { id: "housing", purposeKey: "housing", label: "Wonen in Antwerpen", url: "https://www.antwerpen.be/wonen" },
    ],
    website: "https://www.antwerpen.be",
    registrationUrl: "https://www.antwerpen.be/diensten/aangifte-van-verblijf",
    contactPhone: "+32 3 338 22 11",
    postalCodes: ["2000", "2018", "2020"],
    communeCode: "11002",
  },
  {
    id: "ghent",
    nameEn: "Ghent",
    nameNl: "Gent",
    nameFr: "Gand",
    region: "flanders",
    transportOperators: ["sncb", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Verhuisnaar Gent", url: "https://stad.gent/verhuisnaar-gent", description: "Registro al mudarte a Gante" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes De Lijn", url: "https://www.delijn.be/en/tickets/" },
      { id: "de-lijn-ghent", purposeKey: "planner", label: "Planificador De Lijn Gent", url: "https://www.delijn.be/en/gemeente/gent/" },
      { id: "housing", purposeKey: "housing", label: "Wonen in Gent", url: "https://stad.gent/wonen" },
    ],
    website: "https://stad.gent",
    registrationUrl: "https://stad.gent/verhuisnaar-gent",
    contactPhone: "+32 9 266 51 11",
    postalCodes: ["9000", "9030", "9050"],
    communeCode: "44021",
  },
  {
    id: "charleroi",
    nameEn: "Charleroi",
    nameNl: "Charleroi",
    nameFr: "Charleroi",
    region: "wallonia",
    transportOperators: ["sncb", "tec", "charleroi-metro"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "État civil et population", url: "https://www.charleroi.be/ma-commune/services-communaux/etat-civil-et-population" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes TEC", url: "https://www.letec.be/fr/titres-et-tarifs" },
      { id: "metro", purposeKey: "planner", label: "Métro de Charleroi", url: "https://www.letec.be/fr/itineraire" },
      { id: "housing", purposeKey: "housing", label: "Logement", url: "https://www.charleroi.be/logement" },
    ],
    website: "https://www.charleroi.be",
    registrationUrl: "https://www.charleroi.be/ma-commune/services-communaux/etat-civil-et-population",
    contactPhone: "+32 71 86 86 86",
    postalCodes: ["6000", "6001"],
    communeCode: "52011",
  },
  {
    id: "liege",
    nameEn: "Liège",
    nameNl: "Luik",
    nameFr: "Liège",
    region: "wallonia",
    transportOperators: ["sncb", "tec"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "État civil", url: "https://www.liege.be/fr/vie-communale/services-communaux/etat-civil" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes TEC", url: "https://www.letec.be/fr/titres-et-tarifs" },
      { id: "tec-liege", purposeKey: "planner", label: "Planificador TEC Liège", url: "https://www.letec.be/fr/itineraire" },
      { id: "housing", purposeKey: "housing", label: "Logement Liège", url: "https://www.liege.be/fr/logement" },
    ],
    website: "https://www.liege.be",
    registrationUrl: "https://www.liege.be/fr/vie-communale/services-communaux/etat-civil",
    contactPhone: "+32 4 221 83 33",
    postalCodes: ["4000", "4020"],
    communeCode: "62063",
  },
  {
    id: "leuven",
    nameEn: "Leuven",
    nameNl: "Leuven",
    nameFr: "Louvain",
    region: "flanders",
    transportOperators: ["sncb", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Verhuizing", url: "https://www.leuven.be/verhuizing" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes De Lijn", url: "https://www.delijn.be/en/tickets/" },
      { id: "de-lijn-leuven", purposeKey: "planner", label: "Planificador De Lijn Leuven", url: "https://www.delijn.be/en/gemeente/leuven/" },
    ],
    website: "https://www.leuven.be",
    registrationUrl: "https://www.leuven.be/verhuizing",
    contactPhone: "+32 16 27 27 27",
    postalCodes: ["3000", "3010"],
    communeCode: "24062",
  },
  {
    id: "namur",
    nameEn: "Namur",
    nameNl: "Namen",
    nameFr: "Namur",
    region: "wallonia",
    transportOperators: ["sncb", "tec"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Registre de la population", url: "https://www.namur.be/fr/ma-demarche/inscription-au-registre-de-la-population" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes TEC", url: "https://www.letec.be/fr/titres-et-tarifs" },
    ],
    website: "https://www.namur.be",
    registrationUrl: "https://www.namur.be/fr/ma-demarche/inscription-au-registre-de-la-population",
    contactPhone: "+32 81 24 64 64",
    postalCodes: ["5000", "5002"],
    communeCode: "92094",
  },
  {
    id: "mechelen",
    nameEn: "Mechelen",
    nameNl: "Mechelen",
    nameFr: "Malines",
    region: "flanders",
    transportOperators: ["sncb", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Verhuizing", url: "https://www.mechelen.be/verhuizing" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes De Lijn", url: "https://www.delijn.be/en/tickets/" },
    ],
    website: "https://www.mechelen.be",
    registrationUrl: "https://www.mechelen.be/verhuizing",
    contactPhone: "+32 15 29 75 00",
    postalCodes: ["2800", "2801"],
    communeCode: "12025",
  },
  {
    id: "bruges",
    nameEn: "Bruges",
    nameNl: "Brugge",
    nameFr: "Bruges",
    region: "flanders",
    transportOperators: ["sncb", "delijn"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Verhuisnaar Brugge", url: "https://www.brugge.be/verhuisnaarbrugge" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes De Lijn", url: "https://www.delijn.be/en/tickets/" },
    ],
    website: "https://www.brugge.be",
    registrationUrl: "https://www.brugge.be/verhuisnaarbrugge",
    contactPhone: "+32 50 44 40 40",
    postalCodes: ["8000", "8200"],
    communeCode: "31005",
  },
  {
    id: "mons",
    nameEn: "Mons",
    nameNl: "Bergen",
    nameFr: "Mons",
    region: "wallonia",
    transportOperators: ["sncb", "tec"],
    usefulLinks: [
      { id: "reg", purposeKey: "registration", label: "Ma démarche", url: "https://www.mons.be/ma-demarche" },
      { id: "tickets", purposeKey: "tickets", label: "Billetes TEC", url: "https://www.letec.be/fr/titres-et-tarifs" },
    ],
    website: "https://www.mons.be",
    registrationUrl: "https://www.mons.be/ma-demarche",
    contactPhone: "+32 65 40 50 50",
    postalCodes: ["7000", "7011"],
    communeCode: "53053",
  },
];
