import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { pastYears } from '../index';
import content from './content';
import './Page.css';

const ease = [0.2, 0.8, 0.2, 1];

// What the full-size viewer steps through: the photos among themselves, and every
// album, Side B and bonus track as one run in page order.
const photoItems = content.photos.map((p) => ({ no: p.src, image: p.src, title: p.alt, alt: p.alt, photo: true }));
const albumItems = [...content.tracks, ...content.sideB, ...content.bonus];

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

// In-page link that glides to a section (instant if the visitor prefers reduced
// motion). The href still works on its own if JS is slow to load.
const jumpTo = (id) => (e) => {
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  history.replaceState(null, '', `#${id}`);
};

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

      <Motion.p className="tm-hero__scroll" variants={rise} initial="hidden" animate="show" custom={3.2}>
        <a href="#more" onClick={jumpTo('more')}>
          Scroll for the photos and liner notes
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 9l7 7 7-7" />
          </svg>
        </a>
      </Motion.p>

      {content.faq?.length > 0 && (
        <Motion.p className="tm-hero__faq" variants={rise} initial="hidden" animate="show" custom={3.5}>
          <a href="#ai-faq" onClick={jumpTo('ai-faq')}>
            How was this made? Read the AI FAQ <span aria-hidden="true">↓</span>
          </a>
        </Motion.p>
      )}

      <Motion.p className="tm-hero__intro" variants={rise} initial="hidden" animate="show" custom={4}>
        {content.intro}
      </Motion.p>
    </header>
  );
}

// The real photos. Each one opens in the full-size viewer, picture only.
function Snapshots({ photos, onOpen }) {
  const items = photos.length > 0 ? photos : Array.from({ length: 6 }, () => null);
  return (
    <section className="tm-snaps" id="more" aria-label="Snapshots">
      <div className="tm-snaps__strip">
        {items.map((photo, i) =>
          photo ? (
            <button
              key={photo.src}
              type="button"
              className="tm-snap__open"
              onClick={() => onOpen(photoItems, i)}
              aria-label={`View photo full size: ${photo.alt}`}
            >
              <img className="tm-snap" src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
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
  const alt = track.alt ?? `${content.name} — ${track.title}`;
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
      {!track.photo && (
        <figcaption className="tm-lightbox__caption">
          <span className="tm-track__no">{track.no}</span>
          <strong>{track.title}</strong>
          <span className="tm-lightbox__credit">{track.credit}</span>
        </figcaption>
      )}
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
function Chevron({ dir }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

// Full-size view. Arrow keys, the side arrows or a swipe step to the previous or
// next picture (wrapping round); Esc, the close button or a backdrop click close it.
function Lightbox({ track, position, onClose, onStep }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const isOpen = Boolean(track);
  const canStep = position && position.total > 1;

  useEffect(() => {
    if (!isOpen) return undefined;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'ArrowRight') onStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onStep]);

  const onTouchStart = (e) => {
    touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null || !canStep) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
  };

  const step = (d) => (e) => {
    e.stopPropagation();
    onStep(d);
  };

  return (
    <AnimatePresence>
      {track && (
        <Motion.div
          className="tm-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={track.title}
          onClick={onClose}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button ref={closeRef} type="button" className="tm-lightbox__close" onClick={onClose} aria-label="Close">
            &times;
          </button>
          {canStep && (
            <>
              <span className="tm-lightbox__count" aria-live="polite">
                {position.index + 1} / {position.total}
              </span>
              <button type="button" className="tm-lightbox__nav tm-lightbox__nav--prev" onClick={step(-1)} aria-label="Previous">
                <Chevron dir="prev" />
              </button>
              <button type="button" className="tm-lightbox__nav tm-lightbox__nav--next" onClick={step(1)} aria-label="Next">
                <Chevron dir="next" />
              </button>
            </>
          )}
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

// The AI FAQ: one question per row, each opens on tap.
function Faq({ items }) {
  return (
    <section className="tm-side tm-faq" id="ai-faq" aria-labelledby="ai-faq-title">
      <div className="tm-side__head">
        <span className="tm-eyebrow tm-eyebrow--red">The fine print</span>
        <h2 id="ai-faq-title">AI FAQ</h2>
      </div>
      <div className="tm-faq__list">
        {items.map((item) => (
          <details key={item.q} className="tm-faq__item">
            <summary>
              <span>{item.q}</span>
              <span className="tm-faq__icon" aria-hidden="true" />
            </summary>
            <p>
              {[].concat(item.a).map((part, i) =>
                typeof part === 'string' ? (
                  part
                ) : (
                  <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
                    {part.text}
                  </a>
                ),
              )}
            </p>
          </details>
        ))}
      </div>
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
  // { list, index } of what the viewer shows, or null when it's closed.
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const stepBy = useCallback(
    (d) => setOpen((o) => o && { ...o, index: (o.index + d + o.list.length) % o.list.length }),
    [],
  );
  const openPhoto = useCallback((list, index) => setOpen({ list, index }), []);
  const openTrack = useCallback((track) => setOpen({ list: albumItems, index: albumItems.indexOf(track) }), []);

  useEffect(() => {
    document.title = `${content.title} — Holiday ${content.year}`;
  }, []);

  return (
    <div className="tm">
      <Hero />
      <main>
        <Snapshots photos={content.photos} onOpen={openPhoto} />
        <Side label="The album" title="Liner notes" items={content.tracks} onOpen={openTrack} />
        <Side label="Side B" title="Odd jobs" items={content.sideB} wide offset={content.tracks.length} onOpen={openTrack} />
        <Side
          label="Bonus tracks"
          title="Also this year"
          items={content.bonus}
          wide
          offset={content.tracks.length + content.sideB.length}
          onOpen={openTrack}
        />
        {content.faq?.length > 0 && <Faq items={content.faq} />}
      </main>
      <Footer />
      <Lightbox
        track={open ? open.list[open.index] : null}
        position={open ? { index: open.index, total: open.list.length } : null}
        onClose={close}
        onStep={stepBy}
      />
    </div>
  );
}
