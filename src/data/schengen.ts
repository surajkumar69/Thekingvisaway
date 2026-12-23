/**
 * SCHENGEN AREA — ALL 29 MEMBER COUNTRIES & KEY CITIES
 * (Includes Bulgaria & Romania as full Schengen members as of 2025/2026)
 */

export interface SchengenCountry {
  name: string;
  code: string;
  region: "Western Europe" | "Southern Europe" | "Northern Europe" | "Central & Eastern Europe";
  cities: string[];
  capital: string;
}

export const SCHENGEN_COUNTRIES: SchengenCountry[] = [
  { name: "Austria", code: "AT", region: "Central & Eastern Europe", capital: "Vienna", cities: ["Vienna", "Salzburg", "Innsbruck", "Graz"] },
  { name: "Belgium", code: "BE", region: "Western Europe", capital: "Brussels", cities: ["Brussels", "Bruges", "Antwerp", "Ghent"] },
  { name: "Bulgaria", code: "BG", region: "Central & Eastern Europe", capital: "Sofia", cities: ["Sofia", "Plovdiv", "Varna", "Burgas"] },
  { name: "Croatia", code: "HR", region: "Southern Europe", capital: "Zagreb", cities: ["Zagreb", "Dubrovnik", "Split", "Zadar"] },
  { name: "Czechia (Czech Republic)", code: "CZ", region: "Central & Eastern Europe", capital: "Prague", cities: ["Prague", "Brno", "Karlovy Vary", "Český Krumlov"] },
  { name: "Denmark", code: "DK", region: "Northern Europe", capital: "Copenhagen", cities: ["Copenhagen", "Aarhus", "Odense", "Aalborg"] },
  { name: "Estonia", code: "EE", region: "Northern Europe", capital: "Tallinn", cities: ["Tallinn", "Tartu", "Pärnu"] },
  { name: "Finland", code: "FI", region: "Northern Europe", capital: "Helsinki", cities: ["Helsinki", "Tampere", "Turku", "Rovaniemi"] },
  { name: "France", code: "FR", region: "Western Europe", capital: "Paris", cities: ["Paris", "Nice", "Lyon", "Marseille"] },
  { name: "Germany", code: "DE", region: "Western Europe", capital: "Berlin", cities: ["Berlin", "Munich", "Frankfurt", "Hamburg"] },
  { name: "Greece", code: "GR", region: "Southern Europe", capital: "Athens", cities: ["Athens", "Santorini", "Thessaloniki", "Mykonos"] },
  { name: "Hungary", code: "HU", region: "Central & Eastern Europe", capital: "Budapest", cities: ["Budapest", "Debrecen", "Szeged", "Pécs"] },
  { name: "Iceland", code: "IS", region: "Northern Europe", capital: "Reykjavik", cities: ["Reykjavik", "Akureyri", "Vík"] },
  { name: "Italy", code: "IT", region: "Southern Europe", capital: "Rome", cities: ["Rome", "Milan", "Venice", "Florence"] },
  { name: "Latvia", code: "LV", region: "Northern Europe", capital: "Riga", cities: ["Riga", "Jurmala", "Liepāja"] },
  { name: "Liechtenstein", code: "LI", region: "Western Europe", capital: "Vaduz", cities: ["Vaduz", "Schaan", "Triesenberg"] },
  { name: "Lithuania", code: "LT", region: "Northern Europe", capital: "Vilnius", cities: ["Vilnius", "Kaunas", "Klaipėda"] },
  { name: "Luxembourg", code: "LU", region: "Western Europe", capital: "Luxembourg City", cities: ["Luxembourg City", "Esch-sur-Alzette", "Vianden"] },
  { name: "Malta", code: "MT", region: "Southern Europe", capital: "Valletta", cities: ["Valletta", "St. Julian's", "Sliema", "Mdina"] },
  { name: "Netherlands", code: "NL", region: "Western Europe", capital: "Amsterdam", cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht"] },
  { name: "Norway", code: "NO", region: "Northern Europe", capital: "Oslo", cities: ["Oslo", "Bergen", "Tromsø", "Stavanger"] },
  { name: "Poland", code: "PL", region: "Central & Eastern Europe", capital: "Warsaw", cities: ["Warsaw", "Kraków", "Gdańsk", "Wrocław"] },
  { name: "Portugal", code: "PT", region: "Southern Europe", capital: "Lisbon", cities: ["Lisbon", "Porto", "Faro", "Sintra"] },
  { name: "Romania", code: "RO", region: "Central & Eastern Europe", capital: "Bucharest", cities: ["Bucharest", "Cluj-Napoca", "Brașov", "Timișoara"] },
  { name: "Slovakia", code: "SK", region: "Central & Eastern Europe", capital: "Bratislava", cities: ["Bratislava", "Košice", "Žilina"] },
  { name: "Slovenia", code: "SI", region: "Southern Europe", capital: "Ljubljana", cities: ["Ljubljana", "Bled", "Maribor", "Piran"] },
  { name: "Spain", code: "ES", region: "Southern Europe", capital: "Madrid", cities: ["Madrid", "Barcelona", "Seville", "Valencia"] },
  { name: "Sweden", code: "SE", region: "Northern Europe", capital: "Stockholm", cities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala"] },
  { name: "Switzerland", code: "CH", region: "Western Europe", capital: "Bern", cities: ["Zurich", "Geneva", "Interlaken", "Lucerne"] },
];
