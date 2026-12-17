import { Brand } from "@/components/Brand";
import { ContactLinks } from "@/components/ContactLinks";

const nav = [
  { href: "/a-propos", label: "À propos" },
  { href: "/domaines", label: "Nos domaines" },
  { href: "/projets", label: "Nos projets" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

const linkHref = (path: string) => `/asbl${path}`;

export function Footer() {
  return (
    <footer className="border-t border-line bg-white py-10 mt-auto">
      <div className="mx-auto w-full max-w-5xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Brand inverse />
            <p className="mt-4 max-w-xs text-sm text-muted leading-relaxed">
              Initiative Nationale pour la Protection de l’Environnement en RDC. Pour la nature et
              les communautés.
            </p>
          </div>
          <nav aria-label="Navigation de pied de page">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Explorer</h2>
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={linkHref(item.href)} className="text-sm text-muted hover:no-underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Coordonnées</h2>
            <div className="text-sm text-muted leading-relaxed">
              <p>République démocratique du Congo</p>
              <ContactLinks />
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} INPE-RDC.</p>
          <a href={linkHref("/mentions-legales")} className="hover:no-underline">
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  );
}
