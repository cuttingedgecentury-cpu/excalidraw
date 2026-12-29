import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "./Icons.jsx";

/**
 * Scroll-scrubbed hero film.
 *
 * The film is never played. It stays paused for its whole life and the page
 * scroll position drives `video.currentTime`, so scrolling *is* the camera
 * move: down runs it forward, up runs it backward, stopping holds the exact
 * frame, and the last scroll pixel of the track lands on the last frame.
 *
 * Encoding (public/videos/hero-scrub-*.mp4)
 * The supplied master was 3840×2132, 39 Mbps, 8 s. It is re-encoded to
 * 1440×800 (desktop, ~7 MB) and 960×534 (mobile, ~3 MB), H.264, 24 fps,
 * with every frame a keyframe (`-g 1`, all-intra) and the moov atom first
 * (`+faststart`). That is what makes random-access seeking instant: the
 * decoder never has to walk forward from an earlier keyframe. Any replacement
 * film needs the same recipe — short GOP (ideally all-intra), moderate
 * bitrate, ≤1440 px wide, MP4/H.264, faststart. A long-GOP or 4K file will
 * stutter on every seek no matter how the scrubbing code is written. A VP9
 * WebM variant was measured at ~3× the size of the all-intra H.264 at equal
 * quality, so only the MP4 is shipped.
 *
 * Performance contract
 * - one passive scroll listener; it only recomputes the *target* progress
 * - all seeking happens inside requestAnimationFrame
 * - current progress eases toward the target so a wheel notch never jumps
 * - seeks are coalesced: never while the previous seek is still decoding, and
 *   never for a change smaller than half a frame
 * - no React state is touched while scrolling (only on ready / failure)
 */

const DESKTOP_SRC = "/videos/hero-scrub-1440.mp4";
const MOBILE_SRC = "/videos/hero-scrub-960.mp4";
const POSTER_SRC = "/images/hero-poster.jpg";

const FRAME = 1 / 24; // the film is 24 fps
const SMOOTHING = 0.22; // easing applied per frame between scroll target and film time
const EPSILON = 0.0004; // progress delta small enough to settle on

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The lighter encode for small screens or data-saver connections. */
const pickSource = () => {
  if (typeof window === "undefined") return DESKTOP_SRC;
  const connection = window.navigator.connection;
  if (connection?.saveData) return MOBILE_SRC;
  return window.matchMedia("(max-width: 820px)").matches
    ? MOBILE_SRC
    : DESKTOP_SRC;
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export default function HeroFilm() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const reduced = useReducedMotion();
  const [source] = useState(pickSource);
  const [status, setStatus] = useState("loading");

  // Leaving the scrub mid-way and turning reduced motion on must not leave the
  // copy faded out; the static hero always shows it.
  useEffect(() => {
    if (!reduced || !overlayRef.current) return;
    overlayRef.current.style.opacity = "";
    overlayRef.current.style.transform = "";
    overlayRef.current.style.pointerEvents = "";
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;

    const track = trackRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!track || !stage || !video) return undefined;

    let start = 0; // scrollY at which the stage pins
    let distance = 1; // scroll pixels that carry the film from 0 to 100%
    let duration = 0;
    let ready = false;
    let current = 0;
    let lastSeek = -1;
    let pendingSeek = null;
    let rafId = 0;
    let looping = false;

    const measure = () => {
      const rect = track.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      start = rect.top + window.scrollY - stickyTop;
      distance = Math.max(1, track.offsetHeight - stage.offsetHeight);
    };

    const readProgress = () => {
      const raw = (window.scrollY - start) / distance;
      return raw <= 0 ? 0 : raw >= 1 ? 1 : raw;
    };

    const seek = (time) => {
      const clamped = Math.max(
        0,
        Math.min(time, Math.max(0, duration - FRAME)),
      );
      if (video.seeking) {
        pendingSeek = clamped;
        return;
      }
      if (lastSeek >= 0 && Math.abs(clamped - lastSeek) < FRAME / 2) return;
      lastSeek = clamped;
      video.currentTime = clamped;
    };

    const paint = (progress) => {
      if (overlayRef.current) {
        const fade = Math.min(1, Math.max(0, (progress - 0.03) / 0.3));
        overlayRef.current.style.opacity = fade ? String(1 - fade) : "";
        overlayRef.current.style.transform = fade
          ? `translate3d(0, ${(-fade * 26).toFixed(2)}px, 0)`
          : "";
        overlayRef.current.style.pointerEvents = fade > 0.55 ? "none" : "";
      }
      if (ready && duration) seek(progress * duration);
    };

    const loop = () => {
      const target = readProgress();
      const delta = target - current;
      if (Math.abs(delta) < EPSILON) current = target;
      else current += delta * SMOOTHING;
      paint(current);
      if (current !== target) {
        rafId = requestAnimationFrame(loop);
      } else {
        looping = false;
        rafId = 0;
      }
    };

    const kick = () => {
      if (looping) return;
      looping = true;
      rafId = requestAnimationFrame(loop);
    };

    const onReady = () => {
      if (ready) return;
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      if (!duration) return;
      ready = true;
      measure();
      current = readProgress();
      lastSeek = -1;
      paint(current);
      setStatus("ready");
    };

    const onError = () => setStatus("error");

    const onSeeked = () => {
      if (pendingSeek === null) return;
      const next = pendingSeek;
      pendingSeek = null;
      seek(next);
    };

    const onResize = () => {
      measure();
      kick();
    };

    const onScroll = () => kick();

    if (video.readyState >= 3) onReady();
    video.addEventListener("canplay", onReady);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("error", onError);
    video.addEventListener("seeked", onSeeked);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    measure();
    current = readProgress();
    paint(current);
    kick();

    if (document.fonts?.ready) document.fonts.ready.then(measure);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onError);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [reduced]);

  return (
    <div
      ref={trackRef}
      className={`hero-film${reduced ? " hero-film--static" : ""}`}
    >
      <section
        ref={stageRef}
        className={`hero hero--video hero--film${
          status === "ready" ? " is-ready" : ""
        }`}
      >
        {!reduced && (
          <video
            ref={videoRef}
            className={`hero__video${status === "error" ? " is-failed" : ""}`}
            src={source}
            poster={POSTER_SRC}
            preload="auto"
            muted
            playsInline
            aria-hidden="true"
            tabIndex={-1}
          />
        )}

        {status !== "error" && (
          <img
            className="hero__poster"
            src={POSTER_SRC}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
        )}

        <div className="hero__overlay" ref={overlayRef}>
          <div className="container">
            <div className="hero__top">
              <p className="eyebrow">
                <span className="eyebrow__index">01</span>
                Architecture &amp; design — Muscat, Oman
              </p>
              <p className="micro">Designing spaces. Building experiences.</p>
            </div>

            <div className="hero__body">
              <h1 className="hero__title">
                Spaces.
                <br />
                Designed with
                <br />
                <em>Purpose.</em>
              </h1>

              <div className="hero__aside">
                <p className="lede">
                  We design and deliver exceptional spaces through thoughtful
                  architecture, refined interiors and precision-driven
                  execution.
                </p>
                <div className="hero__actions">
                  <Link to="/portfolio" className="btn btn--solid">
                    Explore our work
                    <ArrowUpRight className="btn__arrow" />
                  </Link>
                  <Link to="/about" className="btn btn--outline">
                    Discover our studio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!reduced && (
          <p
            className={`hero__loading${status === "loading" ? "" : " is-done"}`}
            role="status"
          >
            <span className="hero__loading-line" aria-hidden="true" />
            Preparing the film
          </p>
        )}
      </section>
    </div>
  );
}
