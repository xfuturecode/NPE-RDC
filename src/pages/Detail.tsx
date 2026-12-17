import { projects, articles } from "@/data/content";
import { sortedArticles } from "@/utils";
import { Bullet } from "@/components/Bullet";
import { EntryCard } from "@/components/EntryCard";
import { Entries } from "@/components/Entries";
import { Gallery } from "@/components/Gallery";
import { Icon } from "@/components/Icon";
import { NotFound } from "@/components/NotFound";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Share } from "@/components/Share";

const linkHref = (path: string) => `/asbl${path}`;

export function Detail({ kind, id }: { kind: "projets" | "actualites"; id: string }) {
  const entry = (kind === "projets" ? projects : articles).find((item) => item.id === id);
  if (!entry) return <NotFound />;
  const news = "body" in entry;
  const related = news
    ? sortedArticles(articles)
        .filter((item) => item.id !== entry.id && item.category === entry.category)
        .slice(0, 3)
    : [];

  return (
    <>
      <section className="py-20 bg-forest text-white">
        <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
              {entry.category}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">{entry.title}</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              {entry.summary}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <article>
            <Reveal>
              <a
                href={linkHref(`/${kind}`)}
                className="text-sm font-semibold text-forest no-underline hover:no-underline inline-flex items-center gap-1 mb-6"
              >
                ← {news ? "Toutes les actualités" : "Tous les projets"}
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`${news ? "mb-6" : "mb-4"} text-sm text-gray-600`}>
                {news ? (
                  <time dateTime={entry.date}>
                    {new Intl.DateTimeFormat("fr-FR", {
                      dateStyle: "long",
                      timeZone: "UTC",
                    }).format(new Date(entry.date))}
                  </time>
                ) : (
                  `${entry.location} · ${entry.status}`
                )}
              </p>
            </Reveal>
            {entry.image && (
              <Reveal delay={0.2}>
                <Photo
                  src={entry.image.src}
                  alt={entry.image.alt}
                  className="mt-6 w-full max-h-[640px] object-cover rounded-lg shadow-lg"
                  eager
                />
              </Reveal>
            )}
            {news ? (
              <>
                <Reveal delay={0.3}>
                  <div className="mt-10 max-w-2xl space-y-6 text-gray-600 leading-relaxed">
                    {entry.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
                {entry.gallery?.length && (
                  <Reveal delay={0.4}>
                    <section className="mt-12">
                      <h2 className="text-2xl font-bold text-ink mb-6">Galerie photographique</h2>
                      <Gallery images={entry.gallery} />
                    </section>
                  </Reveal>
                )}
                <Reveal delay={0.5}>
                  <Share />
                </Reveal>
                {related.length > 0 && (
                  <Reveal delay={0.6}>
                    <section className="mt-16">
                      <h2 className="text-2xl font-bold text-ink mb-6">Articles similaires</h2>
                      <Entries items={related} kind="actualites" />
                    </section>
                  </Reveal>
                )}
              </>
            ) : (
              <>
                <Reveal delay={0.3}>
                  <div className="mt-10 max-w-2xl space-y-8 text-gray-600 leading-relaxed">
                    {entry.presentation && (
                      <section key="presentation">
                        <h3 className="text-xl font-bold text-ink mb-2">Présentation</h3>
                        <p>{entry.presentation}</p>
                      </section>
                    )}
                    {entry.context && (
                      <section key="context">
                        <h3 className="text-xl font-bold text-ink mb-2">Contexte et objectifs</h3>
                        <p>{entry.context}</p>
                      </section>
                    )}
                    {entry.impact && (
                      <section key="impact">
                        <h3 className="text-xl font-bold text-ink mb-2">Résultats et impact</h3>
                        <p>{entry.impact}</p>
                      </section>
                    )}
                    {entry.activities.length > 0 && (
                      <section className="mt-8">
                        <h3 className="text-xl font-bold text-ink mb-4">Activités</h3>
                        <Bullet items={entry.activities} />
                      </section>
                    )}
                    {!!entry.gallery?.length && (
                      <section className="mt-10">
                        <h3 className="text-xl font-bold text-ink mb-6">Galerie photographique</h3>
                        <Gallery images={entry.gallery} />
                      </section>
                    )}
                  </div>
                </Reveal>
              </>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
