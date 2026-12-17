import { contact } from "@/data/content";
import { ContactLinks } from "@/components/ContactLinks";
import { Reveal } from "@/components/Reveal";

const linkHref = (path: string) => `/asbl${path}`;

export function Contact() {
  return (
    <>
      <section className="py-20 bg-forest text-white">
        <div className="mx-auto w-full max-w-5xl px-6 text-center relative z-10">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-bold text-leaf mb-6">
              Collaboration
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">Contact</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Vous souhaitez collaborer avec l’INPE-RDC ? Écrivez-nous, nous vous répondrons dans
              les meilleurs délais.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto w-full max-w-5xl px-6 grid md:grid-cols-2 gap-16">
          <Reveal>
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-ink mb-6">Nous contacter</h2>
                <ContactLinks />
              </div>
              <div className="p-8 bg-gray-50 rounded-lg border border-line">
                <h3 className="text-xl font-bold text-ink mb-4">Adresse</h3>
                <p className="text-gray-600 leading-relaxed">
                  République démocratique du Congo
                  <br />
                  Initiative Nationale pour la Protection de l’Environnement (INPE-RDC)
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="space-y-4 p-8 bg-white rounded-lg border border-line shadow-sm">
              <h3 className="text-xl font-bold text-ink mb-6">Envoyez-nous un message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1">Votre nom</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 rounded border border-line focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                    placeholder="Nom et prénom"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1">Votre e-mail</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 rounded border border-line focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                    placeholder="vous@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 rounded border border-line focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                    placeholder="Votre message..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="rounded bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-forest/90 transition-colors"
                >
                  Envoyer
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
