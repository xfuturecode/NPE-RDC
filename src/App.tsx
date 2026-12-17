import { useEffect, useRef, useState, type ReactNode } from "react";
import { currentPath } from "@/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Domains } from "@/pages/Domains";
import { Listing } from "@/pages/Listing";
import { Detail } from "@/pages/Detail";
import { Contact } from "@/pages/Contact";
import { Legal } from "@/pages/Legal";
import { NotFound } from "@/components/NotFound";

export default function App() {
  const [path, setPath] = useState(currentPath);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const heading = main.current?.querySelector("h1")?.textContent;
    document.title =
      path === "/" || !heading
        ? "INPE-RDC — Initiative Nationale pour la Protection de l’Environnement"
        : `${heading} | INPE-RDC`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [path]);

  const [, page, id, extra] = path.split("/");
  let view: ReactNode;
  if (extra) {
    view = <NotFound />;
  } else if (!page) {
    view = <Home />;
  } else if (page === "a-propos" && !id) {
    view = <About />;
  } else if (page === "domaines") {
    view = <Domains id={id} />;
  } else if (page === "projets" || page === "actualites") {
    view = id ? <Detail kind={page} id={id} /> : <Listing key={page} kind={page} />;
  } else if (page === "contact" && !id) {
    view = <Contact />;
  } else if (page === "mentions-legales" && !id) {
    view = <Legal />;
  } else {
    view = <NotFound />;
  }

  return (
    <>
      <a
        href="#contenu"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3 focus:text-forest"
      >
        Aller au contenu
      </a>
      <Header key={path} path={path} />
      <main ref={main} id="contenu" tabIndex={-1}>
        {view}
      </main>
      <Footer />
    </>
  );
}
