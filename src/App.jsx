import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { InstagramLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import { siX } from 'simple-icons';
import { content } from './content';
import { Agentation } from 'agentation';
import Sketch from './components/Sketch';
import ProgressiveImage from './components/ProgressiveImage';
import ProjectIndex, { useProjectIndex } from './components/ProjectIndex';
import { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription } from './components/ui/dialog';
import './styles.css';
import resumeEnUrl from './assets/francisco-bulnes-resume-en.pdf?url';
import cvEsUrl from './assets/francisco-bulnes-cv-es.pdf?url';
import sleepingMaltese from './assets/photos/sleeping-maltese.webp';

const showAgentation = import.meta.env.DEV || import.meta.env.MODE === 'review';
const CLOCK_FLIP_STEPS = 4;
const CLOCK_FLIP_INTERVAL = 75;
const avatar = Object.values(import.meta.glob('./assets/photos/avatar.webp', { eager: true, query: '?progressive', import: 'default' }))[0];
const homeBanner = Object.values(import.meta.glob('./assets/photos/home-banner.webp', { eager: true, query: '?progressive', import: 'default' }))[0];

function LanguageSwitch({ language, onChange, label, className = '' }) {
  return (
    <nav className={`language-switch ${className}`} aria-label={label}>
      <button type="button" lang="es" aria-pressed={language === 'es'} onClick={() => onChange('es')}>ES</button>
      <span aria-hidden="true">/</span>
      <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => onChange('en')}>EN</button>
    </nav>
  );
}

function openEmbeddedCv(event) {
  const link = event.currentTarget;
  if (link.protocol !== 'data:') return;

  // Browsers block opening data URLs in a new tab. Use the same embedded PDF as a blob.
  const base64 = link.href.slice(link.href.indexOf(',') + 1);
  const bytes = Uint8Array.from(atob(base64), character => character.charCodeAt(0));
  link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
}

function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social media">
      <a href="https://www.instagram.com/franentrenubes/" target="_blank" rel="noreferrer" aria-label="Instagram">
        <InstagramLogoIcon aria-hidden="true" focusable="false" />
      </a>
      <a href="https://www.linkedin.com/in/fcobulnes/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedInLogoIcon aria-hidden="true" focusable="false" />
      </a>
      <a href="https://x.com/franentrenubes" target="_blank" rel="noreferrer" aria-label="X">
        <svg className="social-x-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={siX.path} /></svg>
      </a>
    </nav>
  );
}

function LocalClock({ locale }) {
  const [time, setTime] = useState(new Date());
  const [flipFrame, setFlipFrame] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? CLOCK_FLIP_STEPS : 0);
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => clearInterval(interval);
    let frame = 0;
    const flip = setInterval(() => {
      frame += 1;
      setFlipFrame(frame);
      if (frame >= CLOCK_FLIP_STEPS) clearInterval(flip);
    }, CLOCK_FLIP_INTERVAL);
    return () => { clearInterval(interval); clearInterval(flip); };
  }, []);
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: content[locale].timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h12' }).formatToParts(time);
  const hour = parts.find(part => part.type === 'hour').value;
  const minute = parts.find(part => part.type === 'minute').value;
  const period = parts.find(part => part.type === 'dayPeriod').value;
  const actualTime = `${hour}:${minute}`;
  const displayTime = actualTime.split('').map((character, index) => character === ':' || flipFrame >= CLOCK_FLIP_STEPS ? character : String((Number(character) + CLOCK_FLIP_STEPS - flipFrame + index * 2) % 10));
  return <span className="local-time"><span className="time-dot" /><time className="flip-clock" dateTime={time.toISOString()} aria-label={`${actualTime} ${period}`}>{displayTime.map((character, index) => character === ':' ? <span className="flip-separator" key="separator">:</span> : <span className="flip-digit" style={{ '--flip-delay': `${index * 8}ms` }} key={`${index}-${flipFrame}`}>{character}</span>)}<span className="clock-period">{period}</span></time><span>{content[locale].location}</span></span>;
}

function WeatherCloud() {
  return <span className="footer-weather" aria-hidden="true">☁︎</span>;
}

function ProjectVideo({ video }) {
  const player = (
    <video
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={video.caption}
      controls
      playsInline
      preload="none"
    />
  );

  if (!video.device) return player;
  return (
    <div className={`device-stage device-${video.device}`}>
      <div className="device-shell">{player}</div>
    </div>
  );
}

function EntryDialog({ entry, open, copy, language, onLanguageChange }) {
  const { scrollRef, sections, activeSection, navigate } = useProjectIndex(entry, open, copy);
  return (
    <DialogContent lang={entry.language}>
      <DialogClose asChild><button className="dialog-close" aria-label={copy.closeDialog}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10 M15 5 5 15" /></svg></button></DialogClose>
      {!entry.language && <LanguageSwitch language={language} onChange={onLanguageChange} label={copy.languageLabel} className="dialog-language-switch" />}
      <div className="dialog-scroll" ref={scrollRef}>
        <div className="dialog-inner">
          <ProjectIndex entry={entry} sections={sections} activeSection={activeSection} navigate={navigate} copy={copy} />
          <article className="dialog-article">
            <header id={sections[0].id} tabIndex={-1} className="dialog-anchor">
              <p className="eyebrow">{entry.category}{entry.year && ` · ${entry.year}`}</p>
              <DialogTitle asChild><h2>{entry.title}</h2></DialogTitle>
              {entry.cover && <ProgressiveImage {...entry.cover} className="project-cover" loading="eager" fallback={copy.projectImageUnavailable} />}
            </header>
            <div className="dialog-doodles" aria-hidden="true">
              {entry.doodles?.map((doodle, index) => <Sketch key={doodle.kind} kind={doodle.kind} className={`dialog-doodle doodle-slot-${index + 1} doodle-${doodle.tone}`} />)}
            </div>
            <DialogDescription asChild><p className="dialog-lead">{entry.body}</p></DialogDescription>
            {entry.skills?.length > 0 && (
              <div className="project-skills">
                <h3 id={`${entry.id}-skills`}>{copy.projectSkills}</h3>
                <ul aria-labelledby={`${entry.id}-skills`}>
                  {entry.skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            )}
            {entry.website && <p><a className="inline-link" href={entry.website.href} target="_blank" rel="noreferrer">{entry.website.label}</a></p>}
            {entry.sections?.map((section, index) => (
              <section className="dialog-section dialog-anchor" id={sections[index + 1].id} tabIndex={-1} key={section.anchor}>
                <h3>{section.title}</h3>
                {section.paragraphs.map(text => <p key={text}>{text}</p>)}
                {section.image && (
                  <figure className={section.image.image.height > section.image.image.width ? 'project-figure project-figure-portrait' : 'project-figure'}>
                    <ProgressiveImage image={section.image.image} alt={section.image.alt} fallback={copy.projectImageUnavailable} />
                    <figcaption>{section.image.caption}</figcaption>
                  </figure>
                )}
                {section.video && (
                  <figure className={!section.video.device && section.video.height > section.video.width ? 'project-figure project-figure-portrait' : 'project-figure'}>
                    <ProjectVideo video={section.video} />
                    <figcaption>{section.video.caption}</figcaption>
                  </figure>
                )}
              </section>
            ))}
            <footer className="project-rights">{copy.projectRights}</footer>
          </article>
        </div>
      </div>
    </DialogContent>
  );
}

function App() {
  const [language, setLanguage] = useState(() => window.localStorage.getItem('site-language-choice') || 'en');
  const copy = content[language];
  const updatedDate = new Intl.DateTimeFormat(language === 'es' ? 'es-CL' : 'en-US', { dateStyle: 'long', timeZone: copy.timeZone }).format(new Date(__SITE_UPDATED_AT__));
  const [active, setActive] = useState(null);
  useEffect(() => {
    const sync = () => setActive(content[language].projects.find(e => e.id === window.location.hash.slice(1).split('/')[0]) || null);
    sync(); window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [language]);
  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('site-language-choice', language);
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
  }, [language, copy]);
  const close = () => { setActive(null); window.history.replaceState(null, '', window.location.pathname + window.location.search); };
  return (
    <>
      <a className="skip-link" href="#contenido">{copy.skipLink}</a>
      <div className="site-wrap" id="inicio">
        <div className="site-topbar" aria-hidden="true" />
        <div className="home-cover">
          {homeBanner && <ProgressiveImage image={homeBanner} alt="" className="home-cover-image" loading="eager" fetchPriority="high" />}
          <div className="header-actions">
            <LanguageSwitch label={copy.languageLabel} language={language} onChange={setLanguage} />
            <a
              className="cv-link"
              href={language === 'es' ? cvEsUrl : resumeEnUrl}
              target="_blank"
              rel="noreferrer"
              onClick={openEmbeddedCv}
              aria-label={copy.cvLabel}
            >{copy.cvButton}</a>
          </div>
          <SocialLinks />
        </div>
        <div className="home-copy">
          <header className="site-header">
            {avatar && <div className="avatar-scene"><img src={sleepingMaltese} className="avatar-sleeping-dog" alt="" aria-hidden="true" /><ProgressiveImage image={avatar} alt={`${copy.avatarAlt} ${copy.name}`} className="site-avatar" loading="eager" fetchPriority="high" fallback="FB" /></div>}
            <div className="profile-copy"><h1>{copy.name}</h1><p className="updated">{copy.updated} {updatedDate}</p></div>
          </header>
          <main id="contenido">
          <section className="intro" aria-label={copy.sectionLabel}>
            <div className="intro-copy">
              <p className="intro-lead">{copy.introduction}</p>
              {copy.biography.map((paragraph, index) => <p key={index}>{paragraph.map((segment, part) => {
                if (!segment.href) return <React.Fragment key={part}>{segment.text}</React.Fragment>;
                const isEmail = segment.href === 'mailto:';
                const href = isEmail
                  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(copy.email)}`
                  : segment.href;
                return <a key={part} href={href} target="_blank" rel="noreferrer">{segment.text}</a>;
              })}</p>)}
            </div>
          </section>

          <section className="projects section" id="proyectos" aria-labelledby="projects-title">
            <div className="section-heading"><h2 id="projects-title">{copy.projectsTitle}</h2></div>
            {copy.projects.length === 0 ? <div className="projects-empty" aria-label={copy.projectsEmptyAria}>
              <div className="project-list project-list-blurred" aria-hidden="true">
                {[0, 1, 2].map((row) => <div className="project-row project-row-skeleton" key={row}><span className="skeleton-year" /><div className="project-text"><span className="skeleton-title" /><span className="skeleton-category" /></div><span className="skeleton-date" /></div>)}
              </div>
              <div className="projects-empty-label">{copy.projectsEmptyLabel}</div>
            </div> : <div className="project-list">{copy.projects.map((p) => <Dialog key={p.id} open={active?.id === p.id} onOpenChange={open => open ? setActive(p) : close()}>
              <DialogTrigger asChild><a className="project-row" href={`#${p.id}`} lang={p.language}>
                <span className="project-number">
                  {p.year && <time dateTime={p.year}>{p.year}</time>}
                  {p.logo && <img className="project-logo" src={p.logo} alt="" width="32" height="32" />}
                </span>
                <div className="project-text"><h3>{p.title}</h3><p>{p.category}</p></div>{p.date && <time className="project-date" dateTime={p.dateISO}>({p.date})</time>}
              </a></DialogTrigger>
              <EntryDialog entry={p} open={active?.id === p.id} copy={content[p.language] ?? copy} language={language} onLanguageChange={setLanguage} />
            </Dialog>)}</div>}
          </section>
          </main>
          <footer className="site-footer"><LocalClock locale={language} /><WeatherCloud /></footer>
        </div>
      </div>
      {showAgentation && <Agentation appName="Fran — revisión de diseño" />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
