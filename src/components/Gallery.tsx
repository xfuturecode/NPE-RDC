export function Gallery({ images: media }: { images?: { src: string; alt: string }[] }) {
  return media?.length ? (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {media.map((photo) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          className="aspect-[4/3] w-full object-cover rounded-lg shadow-sm"
        />
      ))}
    </div>
  ) : null;
}
