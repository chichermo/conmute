/**
 * Buses a aeropuertos en Bélgica: Brussels Airport (BRU) y Charleroi (CRL)
 */

export interface AirportBusRoute {
  id: string;
  operator: string;
  operatorWebsite: string;
  from: string;
  to: string;
  fromCode?: string;
  toCode?: string;
  line?: string;
  description: string;
  duration: string; // "30 min" | "55 min" etc
  frequency: string; // "Every 20 min" | "Every 15 min"
  priceFrom: string; // "€3" | "€14.99"
  ticketUrl?: string;
  plannerUrl?: string;
  coords?: { from: [number, number]; to: [number, number] };
}

export const AIRPORT_BUSES: AirportBusRoute[] = [
  {
    id: "sncb-bru",
    operator: "SNCB/NMBS",
    operatorWebsite: "https://www.belgiantrain.be",
    from: "Brussels-North / Brussels-Central / Brussels-South",
    to: "Brussels Airport (Zaventem)",
    fromCode: "BRU",
    toCode: "BRU",
    line: "Train",
    description: "Tren directo a Brussels Airport. La estación del aeropuerto está debajo de la terminal.",
    duration: "17–25 min",
    frequency: "Every 15–20 min",
    priceFrom: "€9.10",
    ticketUrl: "https://www.belgiantrain.be/en/tickets",
    plannerUrl: "https://www.belgiantrain.be/en/tickets/search",
    coords: { from: [50.8503, 4.3517], to: [50.9014, 4.4844] },
  },
  {
    id: "stib-12-bru",
    operator: "STIB/MIVB",
    operatorWebsite: "https://www.stib-mivb.be",
    from: "Brussels (European quarter)",
    to: "Brussels Airport (Zaventem)",
    line: "Bus 12",
    description: "Express bus. Paradas: Da Vinci, Bourget, Brussels Airport. Hasta las 20h laborables.",
    duration: "~30 min",
    frequency: "Every 30 min",
    priceFrom: "€7",
    ticketUrl: "https://www.stib-mivb.be/en/tickets.html",
    plannerUrl: "https://www.stib-mivb.be/en/route-planner.html",
    coords: { from: [50.8503, 4.3517], to: [50.9014, 4.4844] },
  },
  {
    id: "stib-21-bru",
    operator: "STIB/MIVB",
    operatorWebsite: "https://www.stib-mivb.be",
    from: "Brussels (European quarter)",
    to: "Brussels Airport (Zaventem)",
    line: "Bus 21",
    description: "Bus nocturno y fines de semana. Todas las paradas. Sustituye al 12 después de las 20h.",
    duration: "~30 min",
    frequency: "Every 30 min",
    priceFrom: "€7",
    ticketUrl: "https://www.stib-mivb.be/en/tickets.html",
    coords: { from: [50.8503, 4.3517], to: [50.9014, 4.4844] },
  },
  {
    id: "delijn-272-bru",
    operator: "De Lijn",
    operatorWebsite: "https://www.delijn.be",
    from: "Brussels-North / NATO",
    to: "Brussels Airport (Zaventem)",
    line: "Bus 272",
    description: "Conecta Brussels-North y NAVO con el aeropuerto. Sale de plataforma A.",
    duration: "~30 min",
    frequency: "Every 30 min",
    priceFrom: "€3",
    ticketUrl: "https://www.delijn.be/en/tickets/",
    plannerUrl: "https://www.delijn.be/en/routeplanner/",
    coords: { from: [50.8614, 4.3603], to: [50.9014, 4.4844] },
  },
  {
    id: "delijn-bru-region",
    operator: "De Lijn",
    operatorWebsite: "https://www.delijn.be",
    from: "Leuven, Mechelen, Antwerp, etc.",
    to: "Brussels Airport (Zaventem)",
    line: "Various",
    description: "Buses desde Flandes a Brussels Airport. Usa la app De Lijn para planificar.",
    duration: "Varies",
    frequency: "Varies",
    priceFrom: "€3",
    plannerUrl: "https://www.delijn.be/en/routeplanner/",
    coords: { from: [51.0227, 4.4779], to: [50.9014, 4.4844] },
  },
  {
    id: "flibco-crl",
    operator: "Flibco",
    operatorWebsite: "https://www.flibco.com",
    from: "Brussels-South (Midi)",
    to: "Brussels South Charleroi Airport",
    fromCode: "CRL",
    toCode: "CRL",
    line: "Shuttle",
    description: "Shuttle directo Brussels Midi ↔ Charleroi Airport. Reserva online.",
    duration: "55–60 min",
    frequency: "Every 20 min",
    priceFrom: "€14.99",
    ticketUrl: "https://www.flibco.com/en/shuttle/bus-brussels-charleroi-airport",
    plannerUrl: "https://www.flibco.com/en/shuttle/bus-brussels-charleroi-airport",
    coords: { from: [50.8357, 4.3365], to: [50.4592, 4.4538] },
  },
  {
    id: "tec-crl",
    operator: "TEC",
    operatorWebsite: "https://www.letec.be",
    from: "Charleroi-South station",
    to: "Brussels South Charleroi Airport",
    line: "Bus A1, A2, A3",
    description: "TEC buses desde Charleroi-South a Charleroi Airport. Combinar con tren desde Bruselas.",
    duration: "~25 min",
    frequency: "Every 30 min",
    priceFrom: "€3.30",
    ticketUrl: "https://www.letec.be/fr/titres-et-tarifs",
    plannerUrl: "https://www.letec.be/fr/itineraire",
    coords: { from: [50.4189, 4.4404], to: [50.4592, 4.4538] },
  },
  {
    id: "sncb-tec-crl",
    operator: "SNCB + TEC",
    operatorWebsite: "https://www.belgiantrain.be",
    from: "Brussels-South (Midi)",
    to: "Brussels South Charleroi Airport",
    line: "Train + TEC A",
    description: "Tren Brussels Midi → Charleroi-South, luego TEC A1/A2/A3 al aeropuerto.",
    duration: "~75 min",
    frequency: "Hourly",
    priceFrom: "€16.80",
    plannerUrl: "https://www.belgiantrain.be/en/tickets/search",
    coords: { from: [50.8357, 4.3365], to: [50.4592, 4.4538] },
  },
];
