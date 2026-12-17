import type { Article, Project } from "@/types";
import { EntryCard } from "./EntryCard";

export function Entries({ items, kind }: { items: (Article | Project)[]; kind: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <EntryCard key={item.id} item={item} kind={kind} />
      ))}
    </div>
  );
}
