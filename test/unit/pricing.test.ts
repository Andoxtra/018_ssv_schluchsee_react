import {describe, expect, test} from "vitest";
import {rentalOffers, shootingEventMaxParticipants, shootingEventMinPrice, shootingEvents} from "../../src/data/clubData.ts";
import {formatDeposit, formatEuro, formatParticipants, formatRentalPrice} from "../../src/logic/pricing/formatPrice.ts";

// Intl puts a non-breaking space before the euro sign.
const plain = (text: string): string => text.replace(/\u00a0/g, " ");

describe("price formatting", () => {
    test("formats euro amounts the German way", () => {
        expect(plain(formatEuro(150))).toBe("150,00 €");
        expect(plain(formatEuro(8))).toBe("8,00 €");
    });

    test("describes rental prices with VAT, host and on-request cases", () => {
        expect(plain(formatRentalPrice({group: "Privat", amount: 150, vat: "zzgl.", withHost: true}))).toBe("150,00 € zzgl. MwSt., mit Pate");
        expect(plain(formatRentalPrice({group: "Mitglieder", amount: 70, vat: "inkl."}))).toBe("70,00 € inkl. MwSt.");
        expect(formatRentalPrice({group: "Vereine", withHost: true})).toBe("auf Anfrage, mit Pate");
    });

    test("describes deposits with and without VAT", () => {
        expect(plain(formatDeposit({amount: 250}))).toBe("zuzüglich Kaution 250,00 €");
        expect(plain(formatDeposit({amount: 500, vat: "zzgl."}))).toBe("zuzüglich Kaution 500,00 € zzgl. MwSt.");
    });

    test("formats participant ranges", () => {
        expect(formatParticipants(11, 20)).toBe("11–20 Teilnehmer");
    });
});

describe("rental and shooting-event data", () => {
    test("every rental offer lists unique groups and positive amounts", () => {
        for (const offer of rentalOffers) {
            const groups = offer.prices.map(price => price.group);
            expect(new Set(groups).size, offer.title).toBe(groups.length);
            for (const price of offer.prices) {
                if (price.amount !== undefined) expect(price.amount).toBeGreaterThan(0);
                if (price.amount !== undefined) expect(price.vat, `${offer.title}: ${price.group}`).toBeDefined();
            }
        }
    });

    test("shooting-event group sizes start at one and neither overlap nor leave gaps", () => {
        for (const event of shootingEvents) {
            expect(event.tiers[0].from, event.discipline).toBe(1);
            event.tiers.forEach((tier, index) => {
                expect(tier.to).toBeGreaterThanOrEqual(tier.from);
                expect(tier.pricePerPerson).toBeGreaterThan(0);
                if (index > 0) expect(tier.from, event.discipline).toBe(event.tiers[index - 1].to + 1);
            });
        }
    });

    test("derives the home-page teaser values from the event tiers", () => {
        expect(shootingEventMinPrice).toBe(8);
        expect(shootingEventMaxParticipants).toBe(50);
    });

    test("every rental offer describes its picture", () => {
        for (const offer of rentalOffers) expect(offer.image.alt.length, offer.title).toBeGreaterThan(0);
    });
});
