import type { Area } from "@/types";
import { Bullet } from "./Bullet";

export function DomainContent({ area }: { area: Area }) {
  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-2">
      <div>
        <h3 className="text-lg font-extrabold text-forest">Objectifs</h3>
        <Bullet items={area.objectives} />
      </div>
      <div>
        <h3 className="text-lg font-extrabold text-forest">Activités concernées</h3>
        <Bullet items={area.activities} />
      </div>
    </div>
  );
}
