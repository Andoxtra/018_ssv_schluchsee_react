import type {AnchorHTMLAttributes} from "react";
import {Link} from "react-router-dom";

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {href: string; state?: unknown};
const AppLink = ({href, children, state, ...props}: AppLinkProps) => {
    // A tab opening unannounced disorients screen-reader users (WCAG 3.2.5), so say so.
    const content = props.target === "_blank" ? <>{children}<span className="sr-only"> (öffnet in neuem Tab)</span></> : children;
    if (href.startsWith("/") && !href.startsWith("//")) {
        return <Link to={href} state={state} {...props}>{content}</Link>;
    }
    return <a href={href} {...props} rel={props.target === "_blank" ? "noopener noreferrer" : props.rel}>{content}</a>;
};
export default AppLink;
