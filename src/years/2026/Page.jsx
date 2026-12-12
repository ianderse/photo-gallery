import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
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

function Track({ track, flip, wide }) {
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
        {track.video ? (
          <Clip src={track.video} poster={track.image} alt={`${content.name} — ${track.title}`} />
        ) : (
          <img className="tm-track__img" src={track.image} alt={`${content.name} — ${track.title}`} loading="lazy" />
        )}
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

function Side({ label, title, items, wide, offset = 0 }) {
  return (
    <section className="tm-side">
      <div className="tm-side__head">
        <span className="tm-eyebrow tm-eyebrow--red">{label}</span>
        <h2>{title}</h2>
      </div>
      {items.map((track, i) => (
        <Track key={track.no} track={track} flip={(i + offset) % 2 === 1} wide={wide} />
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
  useEffect(() => {
    document.title = `${content.title} — Holiday ${content.year}`;
  }, []);

  return (
    <div className="tm">
      <Hero />
      <main>
        <Snapshots photos={content.photos} />
        <Side label="The album" title="Liner notes" items={content.tracks} />
        <Side label="Side B" title="Odd jobs" items={content.sideB} wide offset={content.tracks.length} />
        <Side
          label="Bonus tracks"
          title="Also this year"
          items={content.bonus}
          wide
          offset={content.tracks.length + content.sideB.length}
        />
      </main>
      <Footer />
    </div>
  );
}
