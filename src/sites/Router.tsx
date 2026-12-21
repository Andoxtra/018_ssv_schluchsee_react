import {lazy, Suspense} from "react";
import NotFound from "./routes/NotFound.tsx";
import RouteFocus from "../elements/RouteFocus.tsx";
import PageMeta from "../elements/PageMeta.tsx";
import type {ComponentType, ReactNode} from "react";

import {createBrowserRouter, createRoutesFromElements, RouterProvider, Outlet, Route} from 'react-router-dom';
import Header from "../elements/Header.tsx";
import Footer from "../elements/Footer.tsx";
import Home from "./routes/Home.tsx";
import Body from "../elements/Body.tsx";

import webPaths from "../config/webPaths.ts";


// Content pages load on demand so the first visit only downloads the shell and the
// home page. Router-level `lazy` keeps the current page visible until the next one
// has loaded, so the location (and RouteFocus) only changes once it can render.
const page = (load: () => Promise<{default: ComponentType}>) => async () => ({Component: (await load()).default});

const Admin = lazy(() => import("./routes/Admin.tsx"));
const Test = lazy(() => import("./routes/Test.tsx"));

const Layout = (): ReactNode => <>
    <RouteFocus/><PageMeta/><Header/><Body><Outlet/></Body><Footer/>
</>;
// Shown while a lazily loaded page is fetched on a direct visit, so the site frame
// appears immediately instead of a blank page.
const LoadingShell = (): ReactNode => <>
    <Header/><Body><p role="status">Seite wird geladen …</p></Body><Footer/>
</>;
const router = createBrowserRouter(createRoutesFromElements(<Route element={<Layout/>} hydrateFallbackElement={<LoadingShell/>}>

    <Route path="/admin" element={<Suspense fallback={<p role="status">Verwaltung wird geladen …</p>}><Admin/></Suspense>}/>
    <Route path={webPaths.contactFormSite} lazy={page(() => import("./routes/ContactForm.tsx"))}/>
    <Route path="*" element={<NotFound/>}/>
    {(import.meta.env.DEV || import.meta.env.VITE_ENABLE_SHOWCASE === "true") && <Route path={webPaths.testingSite} element={<Suspense fallback={<p>Lädt …</p>}><Test/></Suspense>}/>}
    <Route path={webPaths.homeSite} element={<Home/>}/>
    <Route path={webPaths.aboutSite} lazy={page(() => import("./routes/About.tsx"))}/>
    <Route path={webPaths.contactSite} lazy={page(() => import("./routes/Contact.tsx"))}/>
    <Route path={webPaths.locationSite} lazy={page(() => import("./routes/Location.tsx"))}/>
    <Route path={webPaths.newsSite} lazy={page(() => import("./routes/News.tsx"))}/>
    <Route path={`${webPaths.newsDetailSite}/:id`} lazy={page(() => import("./routes/NewsDetail.tsx"))}/>
    <Route path={webPaths.downloadSite} lazy={page(() => import("./routes/Download.tsx"))}/>
    <Route path={webPaths.imprintSite} lazy={page(() => import("./routes/Imprint.tsx"))}/>
    <Route path={webPaths.privacySite} lazy={page(() => import("./routes/Privacy.tsx"))}/>
    <Route path={webPaths.termsSite} lazy={page(() => import("./routes/Terms.tsx"))}/>
    <Route path={webPaths.records} lazy={page(() => import("./routes/Records.tsx"))}/>
    <Route path={webPaths.rwk} lazy={page(() => import("./routes/Competitions.tsx"))}/>
    <Route path={webPaths.achievements} lazy={page(() => import("./routes/Achievements.tsx").then(m => ({default: m.Achievements})))}/>
    <Route path={webPaths.links} lazy={page(() => import("./routes/Links.tsx"))}/>
    <Route path={webPaths.faqSite} lazy={page(() => import("./routes/FAQ.tsx"))}/>
    <Route path={webPaths.lawSite} lazy={page(() => import("./routes/Law.tsx"))}/>
    <Route path={webPaths.shootingLocation} lazy={page(() => import("./routes/ShootingRanges.tsx"))}/>
    <Route path={webPaths.youthSite} lazy={page(() => import("./routes/Youth.tsx"))}/>
    <Route path={webPaths.danielKhanLeonhard} lazy={page(() => import("./routes/DanielKhanLeonhard.tsx"))}/>
    <Route path={webPaths.positionSite} lazy={page(() => import("./routes/Position.tsx"))}/>
    <Route path={webPaths.rentalSite} lazy={page(() => import("./routes/Rental.tsx"))}/>

</Route>));
const Router = (): ReactNode => <RouterProvider router={router}/>;
export default Router;
