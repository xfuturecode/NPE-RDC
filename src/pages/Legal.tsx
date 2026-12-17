import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function Legal() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-5xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-widest font-bold text-forest mb-6">
            Informations
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-10 leading-tight">Mentions légales</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="max-w-2xl text-gray-600 leading-relaxed space-y-6">
            <h2 className="text-xl font-bold text-ink">Éditeur du site</h2>
            <p>
              Initiative Nationale pour la Protection de l’Environnement en RDC (INPE-RDC),
              organisation à but non lucratif.
            </p>
            <p>
              Les paysages et scènes présentés à titre d’illustration sont des visuels générés. Ils
              ne documentent pas des activités de l’INPE-RDC.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
