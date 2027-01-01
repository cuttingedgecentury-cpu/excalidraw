import { useState } from "react";
import { ArrowLeft, ArrowRight } from "./Icons.jsx";

export default function GallerySlider({ images, label }) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  if (!total) return null;

  const current = images[index];
  const go = (direction) =>
    setIndex((value) => (value + direction + total) % total);
  const pad = (value) => String(value).padStart(2, "0");

  return (
    <div
      className="gallery-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <figure className="gallery-slider__figure">
        <div className="media media--ratio-32">
          <img src={current.src} alt={current.alt} loading="lazy" />
        </div>

        <div className="gallery-slider__bar">
          <span className="gallery-slider__count" aria-live="polite">
            {pad(index + 1)} / {pad(total)}
          </span>

          <div className="gallery-slider__controls">
            <button
              type="button"
              className="icon-btn"
              onClick={() => go(-1)}
              aria-label="Previous image"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => go(1)}
              aria-label="Next image"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </figure>
    </div>
  );
}
