import { useState } from "react";

export function Photo({
  src,
  alt = "",
  className = "",
  eager = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div
      className={`flex items-center justify-center bg-gray-100 p-4 text-center text-sm font-medium text-gray-600 ${className}`}
    >
      Visuel indisponible
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(true)}
      className={`block object-cover ${className}`}
    />
  );
}
