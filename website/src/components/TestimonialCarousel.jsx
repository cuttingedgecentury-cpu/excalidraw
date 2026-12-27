import { useState } from "react";
import { testimonials } from "../data/site.js";
import { ArrowLeft, ArrowRight } from "./Icons.jsx";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[index];

  const go = (direction) =>
    setIndex((value) => (value + direction + total) % total);

  return (
    <section className="testimonial" aria-label="Client reflections">
      <div className="testimonial__bg" aria-hidden="true">
        <img src="/images/detail-pool.jpg" alt="" loading="lazy" />
      </div>

      <div className="container testimonial__inner">
        <p className="eyebrow">
          <span className="eyebrow__index">06</span>
          Client reflections
        </p>

        <div aria-live="polite">
          <blockquote className="testimonial__quote" key={current.quote}>
            {current.quote}
          </blockquote>
        </div>

        <div className="testimonial__meta">
          <div>
            <p className="testimonial__who">{current.name}</p>
            <span className="testimonial__project">
              {current.project} · {current.location}
            </span>
          </div>

          <div className="testimonial__controls">
            <span className="testimonial__count">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => go(1)}
              aria-label="Next testimonial"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <p className="testimonial__note">
          Placeholder reflections — to be replaced with approved client quotes.
        </p>
      </div>
    </section>
  );
}
