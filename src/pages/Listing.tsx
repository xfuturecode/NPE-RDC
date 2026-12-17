import { useState } from "react";
import { areas, projects, articles, images } from "@/data/content";
import { sortedArticles } from "@/utils";
import { Empty } from "@/components/Empty";
import { Entries } from "@/components/Entries";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function Listing({ kind }: { kind: "projets" | "actualites" }) {
  const news = kind === "actualites";
  const items = news ? sortedArticles(articles) : projects;
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const categories = news
    ? [...new Set(articles.map((item) => item.category))].sort()
    : [...new Set([...areas.map((area) => area.title), ...projects.map((item) => item.category)])];
  const query = search.trim().toLocaleLowerCase("fr");
  const results = items.filter(
    (item) =>
      (!filter || item.category === filter) &&
      `${item.title} ${item.summary} ${item.category}`.toLocaleLowerCase("fr").includes(query),
  );
  const featured = news && !filter && !query && results.length > 0 ? results[0] : undefined;
  const remaining = featured ? results.slice(1) : results;
  const pages = Math.max(1, Math.ceil(remaining.length / 6));

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-5xl px-6">
        <Reveal>
          <div className="mb-12 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-forest">
                {news ? "Le journal de l’initiative" : "Sur le terrain"}
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-2 leading-tight">
                {news ? "Actualités" : "Nos projets"}
              </h1>
              <p className="text-gray-600">
                {news
                  ? "Les publications et nouvelles de l’INPE-RDC."
                  : "Découvrez les initiatives de l’INPE-RDC et les objectifs qui les orientent."}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <section className="mb-12">
            <div className="mb-7 flex flex-wrap items-end gap-4 sm:flex-nowrap sm:items-center">
              {news && (
                <div className="w-full sm:w-auto relative">
                  <Icon
                    name="search"
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="search"
                    className="pl-9 pr-4 py-2 w-full rounded border border-line bg-white text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                    placeholder="Titre ou mot-clé"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>
              )}
              <div className="w-full sm:w-auto">
                <label className="block text-xs font-semibold text-forest mb-1 uppercase tracking-wider">
                  {news ? "Catégorie" : "Domaine d’intervention"}
                </label>
                <select
                  value={filter}
                  onChange={(event) => {
                    setFilter(event.target.value);
                    setPage(1);
                  }}
                  className="pl-3 pr-10 py-2 w-full rounded border border-line bg-white text-sm focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                >
                  <option value="">{news ? "Toutes les catégories" : "Tous les domaines"}</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>
              {(filter || search) && (
                <button
                  type="button"
                  className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
                  onClick={() => {
                    setFilter("");
                    setSearch("");
                    setPage(1);
                  }}
                >
                  Réinitialiser
                </button>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mb-6 text-sm font-medium text-gray-600">
            {results.length} {news ? "publication" : "projet"}
            {results.length !== 1 ? "s" : ""}
          </p>
          {!results.length && (
            <Empty
              headline={
                items.length
                  ? "Aucun résultat"
                  : news
                    ? "Aucune actualité publiée"
                    : "Aucun projet publié"
              }
              detail={
                items.length
                  ? "Essayez un autre mot-clé ou réinitialisez les filtres."
                  : news
                    ? "Les publications de l’INPE-RDC seront affichées ici dès leur parution."
                    : "Cette page est réservée aux fiches de projets validées par l’organisation."
              }
            />
          )}
          {featured && (
            <div className="mb-10">
              <h3 className="text-xl font-bold text-ink mb-4">À la une</h3>
              <Entries items={[featured]} kind={kind} />
            </div>
          )}
          {!!remaining.length && (
            <Entries items={remaining.slice((page - 1) * 6, page * 6)} kind={kind} />
          )}
        </Reveal>

        {pages > 1 && (
          <Reveal delay={0.3}>
            <nav
              aria-label="Pagination"
              className="mt-12 flex flex-wrap items-center justify-between gap-3"
            >
              <button
                type="button"
                disabled={page === 1}
                className="disabled:cursor-not-allowed disabled:opacity-50 rounded border border-line px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                onClick={() => setPage(page - 1)}
              >
                Précédent
              </button>
              <p className="text-sm font-medium text-gray-600">
                Page {page} sur {pages}
              </p>
              <button
                type="button"
                disabled={page === pages}
                className="disabled:cursor-not-allowed disabled:opacity-50 rounded border border-line px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                onClick={() => setPage(page + 1)}
              >
                Suivant
              </button>
            </nav>
          </Reveal>
        )}
      </div>
    </section>
  );
}
