"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

type Photo = { src: string | StaticImageData };

export function BackgroundCarousel({
  photos,
  interval = 5000,
}: {
  photos: Photo[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(
      () => setIndex((i) => (i + 1) % photos.length),
      interval,
    );
    return () => clearInterval(id);
  }, [photos.length, interval]);

  if (photos.length === 0) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    >
      {photos.map((photo, i) => (
        <Image
          key={i}
          src={photo.src}
          alt=""
          fill
          sizes="100vw"
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory/30 via-ivory/10 to-ivory" />
    </div>
  );
}
