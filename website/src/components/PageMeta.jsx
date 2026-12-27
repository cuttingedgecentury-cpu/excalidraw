import { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "Cutting Edge Century is an architecture, interior design and design-build studio in Muscat, Oman.";

const upsert = (selector, attributes) => {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
    document.head.appendChild(tag);
  }
  return tag;
};

/** Per-page title and description, applied without a full reload. */
export default function PageMeta({ title, description }) {
  useEffect(() => {
    const desc = description || DEFAULT_DESCRIPTION;
    document.title = title
      ? `${title} — Cutting Edge Century`
      : "Cutting Edge Century — Architecture & Interior Design, Muscat";

    const metaDescription = document.head.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", desc);

    upsert('meta[property="og:title"]', { property: "og:title" }).setAttribute(
      "content",
      document.title,
    );
    upsert('meta[property="og:description"]', {
      property: "og:description",
    }).setAttribute("content", desc);
  }, [title, description]);

  return null;
}
