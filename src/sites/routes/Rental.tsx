import type {ReactNode} from "react";

import BigBox from "../../components/boxes/BigBox.tsx";
import MediumBox from "../../components/boxes/MediumBox.tsx";
import Heading from "../../components/texts/Heading.tsx";
import ArrowLink from "../../components/links/ArrowLink.tsx";
import webPaths from "../../config/webPaths.ts";
import {club, rentalHostNote, rentalNotes, rentalOffers, shootingEventIncludes, shootingEvents} from "../../data/clubData.ts";
import {formatDeposit, formatEuro, formatParticipants, formatRentalPrice} from "../../logic/pricing/formatPrice.ts";

const Rental = (): ReactNode => (
    <div className="page-stack">
        <BigBox>
            <Heading level={1}>Vermietung & Schießevents</Heading>
            <p>
                Unser Schützenhaus und der Saloon mit Grillplatz können von Privatpersonen, Firmen,
                Hotels und Vereinen gemietet werden. Für Gruppen bieten wir außerdem Schießevents
                mit Kleinkaliber und Luftgewehr an.
            </p>
        </BigBox>

        <MediumBox>
            <Heading level={2}>Räume mieten</Heading>
            {rentalOffers.map(offer => (
                <section key={offer.title} aria-label={offer.title}>
                    <Heading level={3}>{offer.title}</Heading>
                    <dl className="fact-list">
                        {offer.prices.map(price => (
                            <div key={price.group}>
                                <dt>{price.group}</dt>
                                <dd>{formatRentalPrice(price)}{price.deposit && <><br/>{formatDeposit(price.deposit)}</>}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
            <p>{rentalHostNote}</p>
            <ul>{rentalNotes.map(note => <li key={note}>{note}</li>)}</ul>
        </MediumBox>

        <MediumBox>
            <Heading level={2}>Schießevents für Gruppen</Heading>
            {shootingEvents.map(event => (
                <section key={event.discipline} aria-label={event.discipline}>
                    <Heading level={3}>{event.discipline}</Heading>
                    <dl className="fact-list">
                        {event.tiers.map(tier => (
                            <div key={tier.from}>
                                <dt>{formatParticipants(tier.from, tier.to)}</dt>
                                <dd>{formatEuro(tier.pricePerPerson)} pro Person</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
            <Heading level={3}>Im Preis enthalten</Heading>
            <ul>{shootingEventIncludes.map(item => <li key={item}>{item}</li>)}</ul>
        </MediumBox>

        <MediumBox>
            <Heading level={2}>Anfrage</Heading>
            <p>
                Anfragen zur Vermietung und zu Schießevents beantwortet die Vorstandschaft. Nennen Sie
                uns am besten Datum, Dauer und die ungefähre Personenzahl.
            </p>
            <p><ArrowLink to={webPaths.contactFormSite}>Anfrage über das Kontaktformular senden</ArrowLink></p>
            <p>E-Mail: <a href={`mailto:${club.email}`}>{club.email}</a></p>
        </MediumBox>
    </div>
);

export default Rental;
