import { useState } from "react";

export function Share() {
  const [status, setStatus] = useState("");
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href);
            setStatus("Lien copié.");
          } catch {
            setStatus("Vous pouvez copier le lien depuis la barre d’adresse.");
          }
        }}
      >
        Copier le lien
      </button>
      <a
        className="rounded border border-forest px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition-colors"
        href={`mailto:?body=${encodeURIComponent(location.href)}`}
      >
        Partager par e-mail
      </a>
      {status && <span className="text-sm text-gray-600">{status}</span>}
    </div>
  );
}
