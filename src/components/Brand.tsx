import logo from "@/assets/logo.jpeg";

const linkHref = (path: string) => `/asbl${path}`;

export function Brand({ inverse = false }: { inverse?: boolean }) {
  const textColor = inverse ? "text-white" : "text-forest";
  const leafColor = inverse ? "text-leaf" : "text-moss";

  return (
    <a
      href={linkHref("/")}
      aria-label="INPE-RDC — Accueil"
      className={`inline-flex items-center gap-2 ${textColor} font-bold text-xl no-underline hover:no-underline`}
    >
      <img src={logo} alt="INPE-RDC Logo" className="size-8 object-contain" />
      <span className="block">
        INPE<span className={leafColor}>-RDC</span>
      </span>
      <span className="mt-0.5 block text-[10px] uppercase tracking-wider opacity-70">
        ONG environnementale
      </span>
    </a>
  );
}
