import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "./Icons.jsx";

export default function GallerySlider({ images, label }) {
  const [index, setIndex] = useState(0);
  const [ratio, setRatio] = useState(null);
  const activeRef = useRef(null);
  const total = images.length;

  useEffect(() => {
    const image = activeRef.current;
    if (!image) return;

    const apply = () => {
      if (image.naturalWidth && image.naturalHeight) {
        setRatio(image.naturalWidth / image.naturalHeight);
      }
    };

    if (image.complete) apply();
    else image.addEventListener("load", apply, { once: true });
  }, [index]);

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
      <div
        className="media gallery-slider__stage"
        style={ratio ? { "--gallery-ratio": ratio } : undefined}
      >
        {images.map((image, position) => (
          <img
            key={image.src}
            ref={position === index ? activeRef : undefined}
            src={image.src}
            alt={image.alt}
            className={`gallery-slider__slide${
              position === index ? " is-active" : ""
            }`}
            aria-hidden={position !== index}
            loading={position === 0 ? "eager" : "lazy"}
          />
        ))}

        <button
          type="button"
          className="icon-btn gallery-slider__nav gallery-slider__nav--prev"
          onClick={() => go(-1)}
          aria-label="Previous image"
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          className="icon-btn gallery-slider__nav gallery-slider__nav--next"
          onClick={() => go(1)}
          aria-label="Next image"
        >
          <ArrowRight />
        </button>
      </div>

      <div className="gallery-slider__foot">
        <div
          className="gallery-slider__thumbs"
          style={{ "--thumb-count": total }}
        >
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

        <span className="gallery-slider__count" aria-live="polite">
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
    </div>
  );
}
