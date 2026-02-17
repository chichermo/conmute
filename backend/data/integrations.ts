/**
 * Integraciones oficiales: apps, APIs, ayuntamientos, comunidades
 * Datos reales enlazando a fuentes oficiales belgas
 */

export interface TransportApp {
  id: string;
  name: string;
  operator: string;
  region: string;
  appStore: string;
  playStore: string;
  website: string;
  apiDocs?: string;
}

export interface Municipality {
  id: string;
  nameNl: string;
  nameFr: string;
  nameEn: string;
  communeCode: string;
  region: "flanders" | "wallonia" | "brussels";
  website: string;
  registrationUrl?: string;
  contactPhone?: string;
  postalCodes: string[];
}

export interface CommunityLink {
  id: string;
  name: string;
  url: string;
  type: "forum" | "facebook" | "reddit" | "discord" | "meetup";
  language: string;
  description: string;
}

export const TRANSPORT_APPS: TransportApp[] = [
  {
    id: "sncb",
    name: "SNCB/NMBS",
    operator: "Société Nationale des Chemins de fer Belges",
    region: "Bélgica",
    appStore: "https://apps.apple.com/app/sncb/id336084004",
    playStore: "https://play.google.com/store/apps/details?id=be.belgiumrail.mobile",
    website: "https://www.belgiantrain.be",
    apiDocs: "https://docs.irail.be",
  },
  {
    id: "stib",
    name: "STIB/MIVB",
    operator: "Bruselas",
    region: "Bruselas",
    appStore: "https://apps.apple.com/app/stib-mivb/id377183098",
    playStore: "https://play.google.com/store/apps/details?id=be.stib.mivb",
    website: "https://www.stib-mivb.be",
    apiDocs: "https://data.stib-mivb.brussels",
  },
  {
    id: "delijn",
    name: "De Lijn",
    operator: "Flandes",
    region: "Flandes",
    appStore: "https://apps.apple.com/app/de-lijn/id383597402",
    playStore: "https://play.google.com/store/apps/details?id=be.delijn.android",
    website: "https://www.delijn.be",
    apiDocs: "https://data.delijn.be",
  },
  {
    id: "tec",
    name: "TEC",
    operator: "Valonia",
    region: "Valonia",
    appStore: "https://apps.apple.com/app/tec/id418932896",
    playStore: "https://play.google.com/store/apps/details?id=be.letec.letec",
    website: "https://www.letec.be",
    apiDocs: "https://transportdata.be",
  },
];

export const MUNICIPALITIES: Municipality[] = [
  { id: "brussels", nameNl: "Brussel", nameFr: "Bruxelles", nameEn: "Brussels", communeCode: "21004", region: "brussels", website: "https://www.bruxelles.be", registrationUrl: "https://www.bruxelles.be/ma-demarche-administrative-0", postalCodes: ["1000", "1020", "1120"], contactPhone: "+32 2 279 22 11" },
  { id: "antwerp", nameNl: "Antwerpen", nameFr: "Anvers", nameEn: "Antwerp", communeCode: "11002", region: "flanders", website: "https://www.antwerpen.be", registrationUrl: "https://www.antwerpen.be/diensten/aangifte-van-verblijf", postalCodes: ["2000", "2018", "2020"], contactPhone: "+32 3 338 22 11" },
  { id: "ghent", nameNl: "Gent", nameFr: "Gand", nameEn: "Ghent", communeCode: "44021", region: "flanders", website: "https://stad.gent", registrationUrl: "https://stad.gent/verhuisnaar-gent", postalCodes: ["9000", "9030", "9050"], contactPhone: "+32 9 266 51 11" },
  { id: "charleroi", nameNl: "Charleroi", nameFr: "Charleroi", nameEn: "Charleroi", communeCode: "52011", region: "wallonia", website: "https://www.charleroi.be", registrationUrl: "https://www.charleroi.be/ma-commune/services-communaux/etat-civil-et-population", postalCodes: ["6000", "6001"], contactPhone: "+32 71 86 86 86" },
  { id: "liege", nameNl: "Luik", nameFr: "Liège", nameEn: "Liège", communeCode: "62063", region: "wallonia", website: "https://www.liege.be", registrationUrl: "https://www.liege.be/fr/vie-communale/services-communaux/etat-civil", postalCodes: ["4000", "4020"], contactPhone: "+32 4 221 83 33" },
  { id: "leuven", nameNl: "Leuven", nameFr: "Louvain", nameEn: "Leuven", communeCode: "24062", region: "flanders", website: "https://www.leuven.be", registrationUrl: "https://www.leuven.be/verhuizing", postalCodes: ["3000", "3010"], contactPhone: "+32 16 27 27 27" },
  { id: "namur", nameNl: "Namen", nameFr: "Namur", nameEn: "Namur", communeCode: "92094", region: "wallonia", website: "https://www.namur.be", registrationUrl: "https://www.namur.be/fr/ma-demarche/inscription-au-registre-de-la-population", postalCodes: ["5000", "5002"], contactPhone: "+32 81 24 64 64" },
  { id: "mechelen", nameNl: "Mechelen", nameFr: "Malines", nameEn: "Mechelen", communeCode: "12025", region: "flanders", website: "https://www.mechelen.be", registrationUrl: "https://www.mechelen.be/verhuizing", postalCodes: ["2800", "2801"], contactPhone: "+32 15 29 75 00" },
  { id: "bruges", nameNl: "Brugge", nameFr: "Bruges", nameEn: "Bruges", communeCode: "31005", region: "flanders", website: "https://www.brugge.be", registrationUrl: "https://www.brugge.be/verhuisnaarbrugge", postalCodes: ["8000", "8200"], contactPhone: "+32 50 44 40 40" },
  { id: "mons", nameNl: "Bergen", nameFr: "Mons", nameEn: "Mons", communeCode: "53053", region: "wallonia", website: "https://www.mons.be", registrationUrl: "https://www.mons.be/ma-demarche", postalCodes: ["7000", "7011"], contactPhone: "+32 65 40 50 50" },
];

export const COMMUNITY_LINKS: CommunityLink[] = [
  { id: "expatica", name: "Expatica Belgium", url: "https://www.expatica.com/be/", type: "forum", language: "en", description: "Expat guides, forums, news" },
  { id: "fb-expats-brussels", name: "Expats in Brussels", url: "https://www.facebook.com/groups/expatsinbrussels", type: "facebook", language: "en", description: "Facebook community for Brussels expats" },
  { id: "reddit-belgium", name: "r/belgium", url: "https://www.reddit.com/r/belgium/", type: "reddit", language: "en", description: "Belgium Reddit community" },
  { id: "inter nations", name: "InterNations Belgium", url: "https://www.internations.org/belgium-expats", type: "meetup", language: "en", description: "Expat events and networking" },
  { id: "expatica-moving", name: "Expatica Moving to Belgium", url: "https://www.expatica.com/be/moving/", type: "forum", language: "en", description: "Moving guides and relocation tips" },
];
