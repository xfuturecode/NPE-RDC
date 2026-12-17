export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export const sortedArticles = <T extends { date: string }>(articles: T[]): T[] =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const currentPath = () => {
  const pathname = window.location.pathname;
  const prefix = "/asbl";
  if (pathname.startsWith(prefix)) {
    const rest = pathname.slice(prefix.length);
    return rest === "" || rest === "/" ? "/" : rest.split("?")[0];
  }
  return "/";
};
