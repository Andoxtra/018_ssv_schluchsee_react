export const club = {
    name: "SSV Schluchsee e. V.",
    street: "Faulenfürster Eck",
    city: "79859 Schluchsee",
    email: "info@ssv-schluchsee.de",
    coordinates: "47.82422, 8.20847",
    mapUrl: "https://www.openstreetmap.org/?mlat=47.82422&mlon=8.20847#map=17/47.82422/8.20847",
    mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=8.2050%2C47.8230%2C8.2120%2C47.8260&layer=mapnik&marker=47.82422%2C8.20847",
};

export const documents = {
    guestRegistration: {title: "Anmeldeformular für Gastschützen (PDF)", url: "/documents/gastanmeldung.pdf"},
    statutes: {title: "Vereinssatzung", url: "/documents/satzung.pdf"},
};

export const guestRegistrationText = "Gastschützen können nach vorheriger Anmeldung und Bestätigung durch den SSV Schluchsee am Training teilnehmen. Bitte füllen Sie das Anmeldeformular aus und stimmen Sie Ihren Besuch mit dem Verein ab.";

export const shootingRanges = [
    {name: "Luftdruckwaffen", lanes: 8, distance: "10 Meter", location: "Halle"},
    {name: "Präzisionsstände", lanes: 5, distance: "25 Meter", location: "begehbar"},
    {name: "Duellstände", lanes: 5, distance: "25 Meter", location: ""},
    {name: "Elektronische Stände", lanes: 6, distance: "50 Meter", location: ""},
    {name: "Großkaliberstände", lanes: 3, distance: "100 Meter", location: ""},
];
export const totalLanes = shootingRanges.reduce((sum, range) => sum + range.lanes, 0);
export const trainingTimes = [
    {label: "Auflageschießen", day: "Mittwoch", time: "14:00–16:00 Uhr"},
    {label: "Schießbetrieb", day: "Freitag", time: "19:00–21:00 Uhr"},
    {label: "Schießbetrieb", day: "Sonntag", time: "10:00–12:00 Uhr"},
    {label: "Jugendtraining", day: "Freitag", time: "19:00–20:00 Uhr"},
];

// Guide prices from the notices in the Schützenhaus ("Richtwerte für Mietanfragen" and
// "Richtwerte für Anfragen Schießevents"). Amounts are in euros; a missing amount means
// "auf Anfrage". `withHost`: a club member ("Pate") must be present during the rental.
export type RentalPrice = {
    group: string;
    amount?: number;
    vat?: "zzgl." | "inkl.";
    deposit?: {amount: number; vat?: "zzgl."};
    withHost?: boolean;
};
// Photos are referenced by key; src/config/imagePaths.ts maps each key to its file.
// This module stays free of image imports because the backend loads it in plain Node.
// Without a `photo`, the page shows a placeholder.
export type PhotoKey = "schuetzenhaus" | "saloon" | "saloonEveningSun" | "saloonEvening" | "danielKhanLeonhard";
export type ClubImage = {alt: string; photo?: PhotoKey};
export const clubhouseImage: ClubImage = {alt: "Das Vereinsheim des SSV Schluchsee am Faulenfürster Eck", photo: "schuetzenhaus"};
export const rentalImages: Record<"hero" | "teaser" | "shootingEvent", ClubImage> = {
    hero: {alt: "Abendstimmung am Saloon mit Grillplatz", photo: "saloonEvening"},
    teaser: {alt: "Der Saloon mit Grillplatz in der Abendsonne", photo: "saloonEveningSun"},
    shootingEvent: {alt: "Eine Gruppe beim Schießevent am Kleinkaliberstand"},
};
export const rentalOffers: {title: string; image: ClubImage; prices: RentalPrice[]}[] = [
    {title: "Schützenhaus", image: {alt: "Der Gastraum im Schützenhaus"}, prices: [
        {group: "Privatpersonen, Firmen und Hotels", amount: 150, vat: "zzgl.", withHost: true},
        {group: "Vereine", withHost: true},
        {group: "Vereinsmitglieder", amount: 70, vat: "inkl."},
    ]},
    {title: "Anbau (Saloon) mit Grillplatz und WC", image: {alt: "Der Saloon mit Grillplatz", photo: "saloon"}, prices: [
        {group: "Privatpersonen, Firmen und Hotels", amount: 150, vat: "zzgl.", deposit: {amount: 250}, withHost: true},
        {group: "Vereine", withHost: true},
        {group: "Vereinsmitglieder", amount: 70, vat: "inkl."},
    ]},
    {title: "Schützenhaus mit Anbau (Saloon) komplett", image: {alt: "Schützenhaus und Saloon von außen", photo: "schuetzenhaus"}, prices: [
        {group: "Privatpersonen, Vereine, Firmen und Hotels", amount: 250, vat: "zzgl.", deposit: {amount: 500, vat: "zzgl."}, withHost: true},
        {group: "Vereinsmitglieder", amount: 140, vat: "inkl."},
    ]},
];
export const rentalNotes = [
    "Die Preise sind Richtwerte. Sie hängen unter anderem von der Personenzahl und der Dauer der Veranstaltung ab.",
    "Auch eine stundenweise Vermietung ist möglich, zum Beispiel für Sitzungen oder Versammlungen.",
    "Für jede Vermietung wird eine individuelle Vereinbarung getroffen.",
];
export const rentalHostNote = "„Mit Pate“ bedeutet: Während der Vermietung ist ein Vereinsmitglied als Pate anwesend und verantwortlich.";

export type ShootingEventTier = {from: number; to: number; pricePerPerson: number};
export const shootingEvents: {discipline: string; tiers: ShootingEventTier[]}[] = [
    {discipline: "Schießen mit Kleinkaliber", tiers: [
        {from: 1, to: 10, pricePerPerson: 12},
        {from: 11, to: 20, pricePerPerson: 11},
        {from: 21, to: 50, pricePerPerson: 10},
    ]},
    {discipline: "Schießen mit Luftgewehr", tiers: [
        {from: 1, to: 50, pricePerPerson: 8},
    ]},
];
const allEventTiers = shootingEvents.flatMap(event => event.tiers);
export const shootingEventMinPrice = Math.min(...allEventTiers.map(tier => tier.pricePerPerson));
export const shootingEventMaxParticipants = Math.max(...allEventTiers.map(tier => tier.to));
export const shootingEventIncludes = [
    "10 Schuss und 3 Probeschüsse pro Teilnehmer",
    "Waffen, Munition und Scheiben werden gestellt",
    "Auswertung der Ergebnisse",
    "Kleine Siegerehrung",
    "Alle Teilnehmer sind versichert",
];
