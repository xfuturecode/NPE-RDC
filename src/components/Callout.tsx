import { Icon } from "@/components/Icon";

const linkHref = (path: string) => `/asbl${path}`;

export function Callout() {
  return (
    <section className="py-20 bg-forest text-white">
      <div className="mx-auto w-full max-w-5xl px-6 text-center">
        <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">Agir ensemble</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 leading-tight">
          Ensemble, construisons un avenir plus durable.
        </h2>
        <a
          href={linkHref("/contact")}
          className="inline-flex items-center justify-center rounded bg-leaf px-8 py-4 text-sm font-bold text-forest hover:bg-leaf/90 transition-colors"
        >
          Entrer en contact <Icon name="diagonal" size={18} />
        </a>
      </div>
    </section>
  );
}
