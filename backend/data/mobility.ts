/**
 * Servicios de movilidad: bicis compartidas, aparcamientos P+R, info útil
 */

export interface BikeSharingService {
  id: string;
  name: string;
  nameNl?: string;
  nameFr?: string;
  region: string;
  website: string;
  appStore?: string;
  playStore?: string;
  description: string;
  coverage: string[];
}

export interface PRParking {
  id: string;
  name: string;
  city: string;
  region: string;
  stations: string[];
  capacity?: string;
  price?: string;
  website?: string;
}

export const BIKE_SHARING: BikeSharingService[] = [
  {
    id: "villo",
    name: "Villo!",
    region: "Brussels",
    website: "https://www.villo.be",
    appStore: "https://apps.apple.com/app/villo/id406525695",
    playStore: "https://play.google.com/store/apps/details?id=be.villo",
    description: "Bicicletas públicas de Bruselas. Estaciones en toda la capital.",
    coverage: ["Brussels"],
  },
  {
    id: "blue-bike",
    name: "Blue-bike",
    region: "Flanders",
    website: "https://www.blue-bike.be",
    appStore: "https://apps.apple.com/app/blue-bike/id1196172910",
    playStore: "https://play.google.com/store/apps/details?id=be.bluebike",
    description: "Bicicletas compartidas en Flandes. Integrado con transporte público.",
    coverage: ["Antwerp", "Ghent", "Leuven", "Mechelen", "Bruges", "Hasselt"],
  },
  {
    id: "trotti",
    name: "Trotti",
    region: "Belgium",
    website: "https://www.trotti.be",
    description: "Patinetes eléctricos compartidos en varias ciudades.",
    coverage: ["Brussels", "Antwerp", "Ghent"],
  },
];

export const PR_PARKINGS: PRParking[] = [
  { id: "brussels-south", name: "P+R Brussels-South", city: "Brussels", region: "brussels", stations: ["Brussels-South"], capacity: "~1200", price: "Parking gratuito con billete SNCB", website: "https://www.belgiantrain.be" },
  { id: "antwerp", name: "P+R Antwerp", city: "Antwerp", region: "flanders", stations: ["Antwerp-Central", "Antwerp-Berchem"], capacity: "Varios", price: "Con billete De Lijn/SNCB" },
  { id: "ghent", name: "P+R Ghent", city: "Ghent", region: "flanders", stations: ["Ghent-Sint-Pieters"], price: "Con billete transporte" },
  { id: "charleroi", name: "P+R Charleroi Airport", city: "Charleroi", region: "wallonia", stations: ["Charleroi-South"], price: "Parking aeropuerto" },
];
