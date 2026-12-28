import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SOCIETY_EVENTS } from "@/lib/data";
import "@/styles/society-events.css";

const plural = (n, word) => `${n} ${word}${n > 1 ? "s" : ""}`;

const mediaLabel = ({ photos, videos }) =>
  [photos.length && plural(photos.length, "photo"), videos.length && plural(videos.length, "video")]
    .filter(Boolean)
    .join(" · ");

const Lightbox = ({ event, onClose }) => {
  const [active, setActive] = useState(0);
  const media = [
    ...event.photos.map((src) => ({ src })),
    ...event.videos.map((src) => ({ src, video: true })),
  ];
  const current = media[active];

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div id="ev-lightbox" className="open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div id="ev-lightbox-dialog" role="dialog" aria-modal="true" aria-label={event.title} data-lenis-prevent>
        <div id="ev-lightbox-header">
          <div id="ev-lightbox-title">{event.title}</div>
          <button id="ev-lightbox-close" aria-label="Close" onClick={onClose} autoFocus>✕</button>
        </div>
        <div id="ev-lightbox-body">
          <div id="ev-lb-main-wrap">
            {current.video ? (
              <video key={current.src} className="ev-lb-main-video" src={current.src} controls autoPlay />
            ) : (
              <img className="ev-lb-main" src={current.src} alt={event.title} />
            )}
          </div>
          <div className="ev-lb-thumbs" id="ev-lb-thumbs">
            {media.map((m, i) =>
              m.video ? (
                <div
                  key={m.src}
                  className={`ev-lb-thumb-video${i === active ? " active" : ""}`}
                  title="Play video"
                  onClick={() => setActive(i)}
                >
                  <video src={`${m.src}#t=0.5`} preload="metadata" muted />
                  <div className="ev-play-icon">
                    <svg viewBox="0 0 24 24" fill="white">
                      <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.4)" />
                      <polygon points="10,8 17,12 10,16" fill="white" />
                    </svg>
                  </div>
                </div>
              ) : (
                <img
                  key={m.src}
                  src={m.src}
                  alt={`${event.title}, photo ${i + 1}`}
                  className={`ev-lb-thumb${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export const SocietyEvents = () => {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="society-events-section">
      <div className="ev-inner">
        <p className="ev-eyebrow">SOCIETY LIFE</p>
        <h2>Events & Celebrations</h2>
        <p className="ev-subtitle">Moments that bring the Exente community together.</p>
        <div className="ev-cards">
          {SOCIETY_EVENTS.map((ev) => (
            <div
              key={ev.title}
              className="ev-card"
              role="button"
              tabIndex={0}
              onClick={() => setOpen(ev)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                setOpen(ev);
              }}
            >
              <div className="ev-card-thumb">
                <img src={ev.photos[0]} alt={ev.title} loading="lazy" />
                <span className="ev-media-count">{mediaLabel(ev)}</span>
              </div>
              <div className="ev-card-body">
                <div className="ev-card-date">{ev.date}</div>
                <h3 className="ev-card-title">{ev.title}</h3>
                <p className="ev-card-desc">{ev.desc}</p>
                <span className="ev-card-view">
                  View photos & videos
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {open && <Lightbox event={open} onClose={close} />}
    </section>
  );
};
