import type {ReactNode} from "react";

import BigBox from "../../components/boxes/BigBox.tsx";
import MediumBox from "../../components/boxes/MediumBox.tsx";
import Heading from "../../components/texts/Heading.tsx";
import ArrowLink from "../../components/links/ArrowLink.tsx";
import webPaths from "../../config/webPaths.ts";

const vdbUrl = "https://www.vdb-waffen.de/";

const Position = (): ReactNode => {
    return (
        <div className="page-stack">
            <BigBox>
                <Heading level={1}>Warum wir den VDB unterstützen</Heading>
                <p>
                    Als Schießsportverein sind wir auf ein Waffenrecht angewiesen, das im Alltag
                    funktioniert. Dafür setzt sich der Verband Deutscher Büchsenmacher und
                    Waffenfachhändler (VDB) ein. Wir sind nicht Mitglied im VDB, teilen aber seine
                    Anliegen und Ziele.
                </p>
            </BigBox>

            <MediumBox>
                <Heading level={2}>Warum der VDB für uns wichtig ist</Heading>

                <Heading level={3}>Der Nachweis des Bedürfnisses</Heading>
                <p>
                    Wer bei uns mit einer eigenen Sportwaffe schießen möchte, braucht dafür eine
                    Erlaubnis und muss sein Bedürfnis nachweisen. Grundlage dafür ist das regelmäßige
                    Training im Verein. Wie dieser Nachweis aussieht und wie oft er erbracht werden
                    muss, legt das Waffengesetz fest. Jede Änderung daran betrifft unsere Mitglieder
                    und den Verein, der das Training bestätigt, unmittelbar.
                </p>
                <p><ArrowLink to={webPaths.lawSite}>Gesetzestexte zum Waffenrecht, darunter § 14 WaffG</ArrowLink></p>

                <Heading level={3}>Anträge, Auflagen und Behörden</Heading>
                <p>
                    Waffenbesitzkarte, Aufbewahrung, Kauf von Munition: Für jeden Schritt gibt es
                    Vorschriften und Anträge bei der Waffenbehörde. Je verständlicher diese Regeln
                    sind, desto leichter lassen sie sich einhalten, von unseren Mitgliedern genauso
                    wie von den Behörden. Der VDB setzt sich für ein Waffenrecht ein, das klar und
                    praktisch umsetzbar ist und unnötige Bürokratie vermeidet.
                </p>

                <Heading level={3}>Büchsenmacher und Fachhandel</Heading>
                <p>
                    Ob beim Kauf einer Sportwaffe, beim Kauf von Munition oder bei Wartung und
                    Reparatur: Sportschützen sind auf den Fachhandel und den Büchsenmacher angewiesen.
                    Dort bekommen sie nicht nur die Ware, sondern auch fachkundige Beratung. Der VDB
                    ist der Verband dieser Betriebe und vertritt sie gegenüber Politik und Verwaltung.
                </p>
            </MediumBox>

            <MediumBox>
                <Heading level={2}>Sicherheit gehört dazu</Heading>
                <p>
                    Ein einfacheres Waffenrecht heißt für uns nicht weniger Verantwortung. Bei jedem
                    Training ist eine ausgebildete Standaufsicht anwesend, die auf die Einhaltung der
                    Schießstandordnung achtet. Neue Mitglieder und Gäste erhalten vor dem ersten Schuss
                    eine Sicherheitseinweisung. Auch der VDB tritt für einen verantwortungsvollen Umgang
                    mit Waffen ein und wendet sich gegen jeden Missbrauch.
                </p>
            </MediumBox>

            <MediumBox>
                <Heading level={2}>Mehr zum VDB</Heading>
                <p>
                    Der VDB hat seine Vorschläge für ein neues Waffengesetz in 25 Forderungen
                    zusammengefasst. Sie stehen vollständig auf der Website des Verbands.
                </p>
                <ArrowLink href={vdbUrl} target="_blank">Zur Website des VDB</ArrowLink>
            </MediumBox>
        </div>
    );
};

export default Position;
