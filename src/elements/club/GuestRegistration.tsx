import ArrowLink from "../../components/links/ArrowLink.tsx";
import AppLink from "../../components/links/AppLink.tsx";
import Heading from "../../components/texts/Heading.tsx";
import {documents, guestRegistrationText} from "../../data/clubData.ts";
import webPaths from "../../config/webPaths.ts";
const GuestRegistration = () => <section>
    <Heading level={2} id="gast-training" tabIndex={-1}>Als Gast am Training teilnehmen</Heading>
    <p>{guestRegistrationText}</p>
    <p><AppLink href={documents.guestRegistration.url} target="_blank">{documents.guestRegistration.title}</AppLink></p>
    <ArrowLink to={webPaths.contactFormSite}>Besuch anfragen</ArrowLink>
</section>;
export default GuestRegistration;
