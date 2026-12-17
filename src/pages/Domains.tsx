import { areas, images } from "@/data/content";
import { DomainContent } from "@/components/DomainContent";
import { Icon } from "@/components/Icon";
import { NotFound } from "@/components/NotFound";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function Domains({ id }: { id?: string }) {
  const selected = areas.find((area) => area.id === id);
  if (id) {
    if (!selected) return <NotFound />;
    return (
      <>
        <section className="py-16 bg-forest text-white">
          <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
            <Reveal>
              <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
                Domaine d’intervention
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
                {selected.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
                {selected.description}
              </p>
            </Reveal>
          </div>
        </section>
        <section className="py-20">
          <div className="mx-auto w-full max-w-5xl px-6">
            <div className="mb-8 flex items-center justify-between">
              <a
                href={linkHref("/domaines")}
                className="text-sm font-semibold text-forest no-underline hover:no-underline flex items-center gap-1"
              >
                ← Tous les domaines <Icon name="arrow" size={16} />
              </a>
            </div>
            <Reveal>
              <Photo
                src={selected.image}
                alt={selected.title}
                className="w-full rounded-lg shadow-lg mb-8"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <DomainContent area={selected} />
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="py-16 bg-forest text-white">
        <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
              Nos engagements
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Domaines d’intervention
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              De la conservation à la formation, découvrez les objectifs et les activités qui
              structurent notre démarche.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="space-y-12">
              {areas.map((area, index) => (
                <div key={area.id} className="grid md:grid-cols-2 gap-12 items-center">
                  <Photo
                    src={area.image}
                    alt={area.title}
                    className="w-full rounded-lg shadow-lg"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold text-forest mb-3">
                      Domaine {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="text-2xl font-bold text-ink mb-4">{area.title}</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">{area.description}</p>
                    <DomainContent area={area} />
                    <a
                      href={linkHref(`/domaines/${area.id}`)}
                      className="text-sm font-semibold text-forest no-underline hover:no-underline inline-flex items-center gap-1"
                    >
                      Ouvrir la fiche <Icon name="arrow" size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
