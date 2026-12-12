import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { pastYears } from '../index';
import content from './content';
import './Page.css';

const ease = [0.2, 0.8, 0.2, 1];

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease } }),
};

// The film: poster + a big "record label" play button. Tapping starts it WITH sound
// (a user gesture, so browsers allow it); native controls take over after that.
function Film({ film, title }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    const attempt = video.play();
    if (attempt) attempt.catch(() => {});
    setStarted(true);
  };

  return (
    <div className={`tm-film${started ? ' is-started' : ''}`}>
      <video
        ref={ref}
        className="tm-film__video"
        src={film.src}
        poster={film.poster}
        playsInline
        preload="metadata"
        controls={started}
        aria-label={title}
      />
      {!started && (
        <button type="button" className="tm-film__play" onClick={play} aria-label={`Play ${title} with sound`}>
          <span className="tm-film__disc" aria-hidden="true">
            <span className="tm-film__label">
              <span className="tm-film__triangle" />
            </span>
          </span>
          <span className="tm-film__cta">
            Play the film <small>{film.runtime} · sound on</small>
          </span>
        </button>
      )}
    </div>
  );
}

function Hero() {
  return (
    <header className="tm-hero">
      <nav className="tm-nav">
        <span className="tm-nav__cat">{content.catalog}</span>
        {pastYears.length > 0 && (
          <span className="tm-nav__archive">
            Past years
            {pastYears.map((y) => (
              <a key={y.year} href={y.path}>
                {y.year}
              </a>
            ))}
          </span>
        )}
      </nav>

      <div className="tm-hero__head">
        <Motion.p className="tm-eyebrow" variants={rise} initial="hidden" animate="show" custom={0}>
          Merry Christmas · Holiday {content.year}
        </Motion.p>
        <h1 className="tm-hero__title">
          <Motion.span variants={rise} initial="hidden" animate="show" custom={1}>
            Zoe&rsquo;s
          </Motion.span>
          <Motion.span variants={rise} initial="hidden" animate="show" custom={2}>
            Time Machine
          </Motion.span>
        </h1>
        <Motion.span
          className="tm-sticker"
          initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 12 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
          aria-hidden="true"
        >
          <small>Vol. 02</small>
          {content.year}
        </Motion.span>
      </div>

      <Motion.div variants={rise} initial="hidden" animate="show" custom={3}>
        <Film film={content.film} title={content.title} />
      </Motion.div>

      <Motion.p className="tm-hero__intro" variants={rise} initial="hidden" animate="show" custom={4}>
        {content.intro}
      </Motion.p>
    </header>
  );
}

function Snapshots({ photos }) {
  const items = photos.length > 0 ? photos : Array.from({ length: 6 }, () => null);
  return (
    <section className="tm-snaps" aria-label="Snapshots">
      <div className="tm-snaps__strip">
        {items.map((photo, i) =>
          photo ? (
            <img key={photo.src} className="tm-snap" src={photo.src} alt={photo.alt} loading="lazy" />
          ) : (
            <div key={i} className="tm-snap tm-snap--placeholder">
              Photo {String(i + 1).padStart(2, '0')}
            </div>
          ),
        )}
      </div>
    </section>
  );
}

// A short looping clip in place of a still: muted, plays only while on screen,
// with the still as its poster so there's never a blank frame.
function Clip({ src, poster, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const attempt = video.play();
          if (attempt) attempt.catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="tm-track__img"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
    />
  );
}

// The picture (or clip) inside the viewer. Album tracks with an `original` cover
// swap between Zoe's version and the real one when the picture is clicked.
// Keyed by track, so it always opens on Zoe's version.
function LightboxFigure({ track }) {
  const [showOriginal, setShowOriginal] = useState(false);
  const alt = `${content.name} — ${track.title}`;
  const canSwap = Boolean(track.original);

  const media = track.video ? (
    <video
      className="tm-lightbox__media"
      src={track.video}
      poster={track.image}
      autoPlay
      muted
      loop
      playsInline
      aria-label={alt}
    />
  ) : (
    <img className="tm-lightbox__media" src={track.image} alt={alt} />
  );

  return (
    <Motion.figure
      className="tm-lightbox__figure"
      onClick={(e) => e.stopPropagation()}
      initial={{ scale: 0.96, y: 12 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.96, y: 12 }}
      transition={{ duration: 0.3, ease }}
    >
      {canSwap ? (
        <button
          type="button"
          className={`tm-lightbox__swap${showOriginal ? ' is-original' : ''}`}
          onClick={() => setShowOriginal((v) => !v)}
          aria-label={showOriginal ? 'Show Zoe’s version' : 'Show the original cover'}
        >
          {media}
          <img className="tm-lightbox__original" src={track.original} alt={`${track.title} — original cover`} />
        </button>
      ) : (
        media
      )}
      <figcaption className="tm-lightbox__caption">
        <span className="tm-track__no">{track.no}</span>
        <strong>{track.title}</strong>
        <span className="tm-lightbox__credit">{track.credit}</span>
      </figcaption>
      {canSwap && (
        <div className="tm-lightbox__toggle" role="group" aria-label="Which cover">
          <button type="button" aria-pressed={!showOriginal} onClick={() => setShowOriginal(false)}>
            Zoe’s version
          </button>
          <button type="button" aria-pressed={showOriginal} onClick={() => setShowOriginal(true)}>
            The original
          </button>
        </div>
      )}
    </Motion.figure>
  );
}

// Full-size view of a track's picture or clip. Esc, the close button or a click on
// the backdrop closes it; page scroll is locked while it's open.
function Lightbox({ track, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!track) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [track, onClose]);

  return (
    <AnimatePresence>
      {track && (
        <Motion.div
          className="tm-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={track.title}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button ref={closeRef} type="button" className="tm-lightbox__close" onClick={onClose} aria-label="Close">
            &times;
          </button>
          <LightboxFigure key={track.no} track={track} />
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

function Track({ track, flip, wide, onOpen }) {
  const discShift = flip ? '-26%' : '26%';
  return (
    <article className={`tm-track${flip ? ' tm-track--flip' : ''}${wide ? ' tm-track--wide' : ''}`}>
      <Motion.div
        className="tm-track__sleeve"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease }}
      >
        {!wide && (
          <Motion.span
            className="tm-track__disc"
            aria-hidden="true"
            initial={{ x: 0 }}
            whileInView={{ x: discShift }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
          />
        )}
        <button
          type="button"
          className="tm-track__open"
          onClick={() => onOpen(track)}
          aria-label={`View ${track.title} full size`}
        >
          {track.video ? (
            <Clip src={track.video} poster={track.image} alt={`${content.name} — ${track.title}`} />
          ) : (
            <img className="tm-track__img" src={track.image} alt={`${content.name} — ${track.title}`} loading="lazy" />
          )}
        </button>
      </Motion.div>
      <Motion.div
        className="tm-track__text"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.15, ease }}
      >
        <span className="tm-track__no">{track.no}</span>
        <h3>{track.title}</h3>
        <p className="tm-track__credit">{track.credit}</p>
        <p className="tm-track__desc">{track.description}</p>
      </Motion.div>
    </article>
  );
}

function Side({ label, title, items, wide, offset = 0, onOpen }) {
  return (
    <section className="tm-side">
      <div className="tm-side__head">
        <span className="tm-eyebrow tm-eyebrow--red">{label}</span>
        <h2>{title}</h2>
      </div>
      {items.map((track, i) => (
        <Track key={track.no} track={track} flip={(i + offset) % 2 === 1} wide={wide} onOpen={onOpen} />
      ))}
    </section>
  );
}

function Footer() {
  return (
    <footer className="tm-footer">
      <p className="tm-footer__big">{content.signoff}</p>
      <p className="tm-footer__line">{content.signoffLine}</p>
      {pastYears.length > 0 && (
        <ul className="tm-footer__archive">
          {pastYears.map((y) => (
            <li key={y.year}>
              <a href={y.path}>
                <span>{y.year}</span> {y.tagline} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="tm-footer__fine">
        © {content.year} Zoe Records. Recorded in the living room. Unauthorised naps prohibited.
      </p>
    </footer>
  );
}

export default function Page2026() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    document.title = `${content.title} — Holiday ${content.year}`;
  }, []);

  return (
    <div className="tm">
      <Hero />
      <main>
        <Snapshots photos={content.photos} />
        <Side label="The album" title="Liner notes" items={content.tracks} onOpen={setOpen} />
        <Side label="Side B" title="Odd jobs" items={content.sideB} wide offset={content.tracks.length} onOpen={setOpen} />
        <Side
          label="Bonus tracks"
          title="Also this year"
          items={content.bonus}
          wide
          offset={content.tracks.length + content.sideB.length}
          onOpen={setOpen}
        />
      </main>
      <Footer />
      <Lightbox track={open} onClose={close} />
    </div>
  );
}
