import { areas, featuredAreas, images, projects, articles, partners, vision } from "@/data/content";
import { sortedArticles } from "@/utils";
import { Brand } from "@/components/Brand";
import { Bullet } from "@/components/Bullet";
import { Callout } from "@/components/Callout";
import { Carousel } from "@/components/Carousel";
import { DomainContent } from "@/components/DomainContent";
import { Empty } from "@/components/Empty";
import { Entries } from "@/components/Entries";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

function AreaCard({
  area,
  label,
  index,
}: {
  area: (typeof areas)[number];
  label: string;
  index: number;
}) {
  return (
    <article className="border border-line rounded-lg p-6 hover:bg-gray-50 transition-colors">
      <div className="relative mb-4">
        <Photo src={area.image} className="aspect-[4/3] w-full rounded" />
        <span className="absolute top-2 left-2 bg-white px-2 py-0.5 rounded text-xs font-semibold text-forest shadow-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="text-lg font-bold text-ink mb-2">{label}</h3>
      <p className="text-sm text-muted mb-4">{area.description}</p>
      <a
        href={linkHref(`/domaines/${area.id}`)}
        className="text-sm font-semibold text-forest no-underline hover:no-underline flex items-center gap-1"
      >
        En savoir plus <Icon name="arrow" size={16} />
      </a>
    </article>
  );
}

export function Home() {
  return (
    <>
      <section className="relative py-24 sm:py-32 lg:py-40 overflow-hidden bg-forest">
        <div className="absolute inset-0 -z-10">
          <Carousel />
        </div>
        <div className="absolute inset-0 -z-5 bg-gradient-to-r from-forest/90 to-forest/30" />
        <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
          <Reveal delay={0}>
            <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
              République démocratique du Congo
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Protéger la biodiversité, <span className="text-leaf">préserver notre avenir.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              L’INPE-RDC agit pour la protection de l’environnement, la conservation de la
              biodiversité et le développement durable, aux côtés des communautés locales.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={linkHref("/domaines")}
                className="inline-flex items-center justify-center rounded bg-leaf px-6 py-3 text-sm font-bold text-forest hover:bg-leaf/90 transition-colors"
              >
                Découvrir nos actions <Icon name="arrow" size={16} />
              </a>
              <a
                href={linkHref("/a-propos")}
                className="inline-flex items-center justify-center rounded border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                Qui sommes-nous ?
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                  Notre organisation
                </p>
                <h2 className="text-3xl font-bold text-ink mb-6">
                  Agir aujourd’hui pour un environnement durable
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  L’Initiative Nationale pour la Protection de l’Environnement en RDC est une
                  organisation à but non lucratif engagée pour la préservation du patrimoine naturel
                  congolais.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Nous plaçons les communautés locales au cœur de notre démarche : protéger les
                  écosystèmes va de pair avec l’amélioration durable des conditions de vie.
                </p>
                <a
                  href={linkHref("/a-propos")}
                  className="text-sm font-semibold text-forest no-underline hover:no-underline flex items-center gap-1"
                >
                  En savoir plus sur l’INPE-RDC <Icon name="arrow" size={16} />
                </a>
              </div>
              <div className="relative">
                <Photo
                  src={images.river}
                  alt="Forêt traversée par un cours d’eau"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="mb-12 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-forest">
                  Nos domaines d’intervention
                </p>
                <h2 className="text-3xl font-bold text-ink mb-4">
                  Des champs d’action complémentaires
                </h2>
                <p className="text-gray-600">
                  Pour protéger la nature et soutenir les communautés.
                </p>
              </div>
              <a
                href={linkHref("/domaines")}
                className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
              >
                Explorer tous les domaines
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featuredAreas.map((item) => {
                const area = areas.find((a) => a.id === item.area);
                return area ? (
                  <AreaCard key={item.area} area={area} label={item.title} index={0} />
                ) : null;
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto w-full max-w-5xl px-6 text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
              Notre vision
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-8">« {vision} »</h2>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-forest">
                  Nos projets
                </p>
                <h2 className="text-3xl font-bold text-ink mb-2">Sur le terrain</h2>
              </div>
              <a
                href={linkHref("/projets")}
                className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
              >
                Voir tous les projets
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {projects.length ? (
              <Entries items={projects.slice(0, 3)} kind="projets" />
            ) : (
              <Empty
                headline="Aucun projet publié"
                detail="Les fiches des projets seront présentées ici dès leur publication."
              />
            )}
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-forest">
                  Dernières actualités
                </p>
                <h2 className="text-3xl font-bold text-ink mb-2">Le journal de l’initiative</h2>
              </div>
              <a
                href={linkHref("/actualites")}
                className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
              >
                Toutes les actualités
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {articles.length ? (
              <Entries items={sortedArticles(articles).slice(0, 3)} kind="actualites" />
            ) : (
              <Empty
                headline="Aucune actualité publiée"
                detail="Retrouvez ici les prochaines publications de l’INPE-RDC."
              />
            )}
          </Reveal>
        </div>
      </section>

      <Callout />
    </>
  );
}
