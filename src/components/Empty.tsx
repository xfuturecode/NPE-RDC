import { Icon } from "./Icon";

export function Empty({ headline, detail }: { headline: string; detail: string }) {
  return (
    <div className="rounded-md border border-dashed border-[#b6c6b7] bg-white px-6 py-10 text-center">
      <span className="mx-auto mb-4 grid size-11 place-items-center rounded-full bg-paper text-moss">
        <Icon name="document" />
      </span>
      <h3 className="text-lg font-extrabold text-forest">{headline}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">{detail}</p>
    </div>
  );
}
