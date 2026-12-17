import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function NotFound() {
  return (
    <section className="py-24 text-center">
      <div className="mx-auto w-full max-w-2xl px-6">
        <Reveal>
          <h1 className="text-6xl font-bold text-forest mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-10">Page introuvable</p>
          <a
            href={linkHref("/")}
            className="inline-flex items-center justify-center rounded border border-forest px-6 py-3 text-sm font-bold text-forest hover:bg-forest/5 transition-colors"
          >
            Retour à l’accueil <Icon name="arrow" size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
