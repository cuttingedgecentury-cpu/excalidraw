import { useState } from "react";
import { ArrowLeft, ArrowRight } from "./Icons.jsx";

export default function GallerySlider({ images, label }) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  if (!total) return null;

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
      <div className="media media--ratio-32 gallery-slider__stage">
        {images.map((image, position) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={`gallery-slider__slide${
              position === index ? " is-active" : ""
            }`}
            aria-hidden={position !== index}
            loading={position === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="gallery-slider__foot">
        <div className="gallery-slider__thumbs">
          {images.map((image, position) => (
            <button
              type="button"
              key={image.src}
              className={`gallery-slider__thumb${
                position === index ? " is-active" : ""
              }`}
              onClick={() => setIndex(position)}
              aria-label={`Show image ${position + 1} of ${total}`}
              aria-current={position === index}
            >
              <img src={image.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>

        <div className="gallery-slider__controls">
          <span className="gallery-slider__count" aria-live="polite">
            {pad(index + 1)} / {pad(total)}
          </span>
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
    </div>
  );
}
