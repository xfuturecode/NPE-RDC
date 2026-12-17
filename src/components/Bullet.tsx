export function Bullet({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-3 text-sm text-gray-600 leading-relaxed list-disc list-inside">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
