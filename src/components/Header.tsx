import { useState, useRef } from "react";
import { Brand } from "@/components/Brand";
import { Icon } from "@/components/Icon";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/domaines", label: "Nos domaines" },
  { href: "/projets", label: "Nos projets" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

const linkHref = (path: string) => `/asbl${path}`;

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  const isActive = (url: string) => {
    if (url === "/") return path === "/";
    return path === url || path.startsWith(`${url}/`);
  };

  const activeClass = (url: string) => (isActive(url) ? "text-forest font-medium" : "text-muted");

  return (
    <header className="border-b border-line bg-white sticky top-0 z-20">
      <div className="mx-auto w-full max-w-7xl px-6 py-4 flex items-center justify-between">
        <Brand />
        <nav className="hidden lg:flex items-center gap-10" aria-label="Navigation principale">
          {nav.map((item) => (
            <a
              key={item.href}
              href={linkHref(item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-medium transition-colors hover:text-forest ${activeClass(item.href)}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={linkHref("/contact")}
            className="inline-flex items-center justify-center rounded border border-forest px-5 py-2.5 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
          >
            Collaborer avec nous <Icon name="diagonal" size={16} className="ml-1.5" />
          </a>
        </nav>
        <button
          ref={menuRef}
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded border border-line px-3 py-2 text-forest hover:bg-forest/5 lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Navigation mobile"
        hidden={!open}
        className="border-t border-line lg:hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={linkHref(item.href)}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block py-3.5 text-sm transition-colors hover:text-forest ${activeClass(item.href)}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={linkHref("/contact")}
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex items-center justify-center rounded border border-forest px-4 py-2.5 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
          >
            Collaborer avec nous <Icon name="diagonal" size={16} className="ml-1.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
