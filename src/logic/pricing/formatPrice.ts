import type {RentalPrice} from "../../data/clubData.ts";

const euro = new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"});

export const formatEuro = (amount: number): string => euro.format(amount);

export const formatRentalPrice = (price: RentalPrice): string => {
    const base = price.amount === undefined ? "auf Anfrage" : `${formatEuro(price.amount)}${price.vat ? ` ${price.vat} MwSt.` : ""}`;
    return price.withHost ? `${base}, mit Pate` : base;
};

export const formatDeposit = (deposit: NonNullable<RentalPrice["deposit"]>): string =>
    `zuzüglich Kaution ${formatEuro(deposit.amount)}${deposit.vat ? ` ${deposit.vat} MwSt.` : ""}`;

export const formatParticipants = (from: number, to: number): string => `${from}–${to} Teilnehmer`;
