import type { Article, Project } from "@/types";
import { formatDate } from "@/utils";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";

const linkHref = (path: string) => `/asbl${path}`;

export function EntryCard({
  item,
  kind,
  featured = false,
}: {
  item: Article | Project;
  kind: string;
  featured?: boolean;
}) {
  return (
    <article
      className={`border border-line rounded-lg p-6 hover:bg-gray-50 transition-colors ${featured ? "grid md:grid-cols-2 gap-6 items-center" : ""}`}
    >
      {item.image && (
        <Photo
          src={item.image.src}
          alt={item.image.alt}
          className={`w-full rounded-lg ${featured ? "aspect-[4/3]" : "aspect-[16/9] object-cover"}`}
        />
      )}
      <div className={`p-0 ${featured ? "p-6" : ""}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
          <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-forest uppercase tracking-wider">
            {item.category}
          </span>
          {"date" in item ? (
            <time dateTime={item.date} className="text-[10px] text-gray-400">
              {formatDate(item.date)}
            </time>
          ) : (
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                item.status === "En cours"
                  ? "bg-green-100 text-green-700"
                  : item.status === "Terminé"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {item.status}
            </span>
          )}
        </div>
        <h3 className={`text-xl font-bold text-ink mb-2 ${featured ? "text-2xl" : ""}`}>
          {item.title}
        </h3>
        {"location" in item && (
          <p className="flex items-center gap-1 text-sm text-gray-600 mb-2">
            <Icon name="pin" size={16} /> {item.location}
          </p>
        )}
        <p className="text-gray-600 mb-4 leading-relaxed">{item.summary}</p>
        <a
          href={linkHref(`/${kind}/${item.id}`)}
          className="text-sm font-semibold text-forest no-underline hover:no-underline inline-flex items-center gap-1"
        >
          Lire la suite <Icon name="arrow" size={16} />
        </a>
      </div>
    </article>
  );
}

export function Entries({ items, kind }: { items: (Article | Project)[]; kind: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <EntryCard key={item.id} item={item} kind={kind} />
      ))}
    </div>
  );
}
