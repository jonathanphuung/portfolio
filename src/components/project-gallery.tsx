"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/data/portfolio";

export function ProjectGallery({ images, title, priority }: { images: ProjectImage[]; title: string; priority?: boolean }) {
  const [active, setActive] = useState(0);
  const image = images[active];

  return (
    <figure className="gallery">
      <div className="gallery-frame">
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={1920}
          height={1080}
          sizes="(max-width: 900px) 100vw, 58vw"
          priority={priority}
          className="gallery-image"
        />
      </div>
      <figcaption className="gallery-bar">
        <span>{image.caption}</span>
        {images.length > 1 && (
          <span className="gallery-tabs" role="group" aria-label={`${title} screenshots`}>
            {images.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Show ${item.caption}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                {index + 1}
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
