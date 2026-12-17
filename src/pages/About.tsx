import { images, vision, governance } from "@/data/content";
import { Bullet } from "@/components/Bullet";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function About() {
  return (
    <>
      <section className="py-20 bg-forest text-white">
        <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
              L’initiative
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">Qui sommes-nous ?</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Une organisation congolaise à but non lucratif, engagée pour la nature et les
              communautés.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                  Présentation
                </p>
                <h2 className="text-3xl font-bold text-ink mb-6">Une mission ancrée en RDC</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  L’Initiative Nationale pour la Protection de l’Environnement en RDC relie la
                  conservation de la biodiversité, l’éducation environnementale et le développement
                  durable. L’organisation inscrit son action dans une démarche de coopération avec
                  les communautés locales.
                </p>
                <h3 className="text-xl font-bold text-ink mb-3 mt-8">
                  Historique et contexte de création
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  La diversité des milieux naturels congolais et les pressions qui s’exercent sur
                  eux rendent nécessaire une approche qui associe protection des écosystèmes et
                  développement local. C’est dans ce contexte que s’inscrit l’initiative. Son
                  historique détaillé pourra être ajouté ici.
                </p>
              </div>
              <div className="relative">
                <Photo
                  src={images.river}
                  alt="Paysage de forêt et de rivière"
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto w-full max-w-5xl px-6 grid md:grid-cols-2 gap-12">
          <Reveal>
            <div className="p-6 bg-white rounded-lg border border-line">
              <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                Mission
              </p>
              <h3 className="text-xl font-bold text-ink mb-4">Préserver et transmettre</h3>
              <p className="text-gray-600 leading-relaxed">
                Contribuer à la protection de l’environnement et de la biodiversité en RDC, en
                favorisant la sensibilisation, le partage des connaissances et des pratiques
                durables adaptées aux besoins locaux.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="p-6 bg-white rounded-lg border border-line">
              <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">Vision</p>
              <h3 className="text-xl font-bold text-ink mb-4">Vivre en harmonie avec la nature</h3>
              <p className="text-gray-600 leading-relaxed">{vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6 grid md:grid-cols-2 gap-12">
          <Reveal>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                Nos repères
              </p>
              <h3 className="text-xl font-bold text-ink mb-6">Valeurs institutionnelles</h3>
              <Bullet
                items={[
                  "Respect de la nature et des droits humains",
                  "Participation et inclusion des communautés",
                  "Transparence et responsabilité",
                  "Coopération et transmission des savoirs",
                ]}
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                Nos priorités
              </p>
              <h3 className="text-xl font-bold text-ink mb-6">Objectifs</h3>
              <Bullet
                items={[
                  "Préserver les milieux naturels et la faune sauvage.",
                  "Renforcer les compétences et l’éducation environnementale.",
                  "Soutenir la prévention des risques et la cohabitation pacifique.",
                  "Encourager des conditions de vie compatibles avec la gestion durable des ressources.",
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <div className="p-8 bg-white rounded-lg border border-line">
              <p className="text-xs uppercase tracking-widest font-bold text-forest mb-4">
                Organisation institutionnelle
              </p>
              <h2 className="text-3xl font-bold text-ink mb-6">Notre gouvernance</h2>
              <p className="text-gray-600 mb-6">
                Les cinq organes prévus dans les statuts de l’INPE-RDC.
              </p>
              <ol className="space-y-3 text-sm text-gray-600 list-decimal list-inside">
                {governance.map((name, index) => (
                  <li key={name} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-forest font-bold text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {name}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
