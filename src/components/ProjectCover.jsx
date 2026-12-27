import { useEffect, useRef, useState } from 'react';
import ProgressiveImage from './ProgressiveImage';
import './project-covers.css';

export default function ProjectCover({ project, cover, copy }) {
  const frame = useRef(null);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className={`cover-scene cover-${project}`} data-running={visible && !paused}>
      <ProgressiveImage
        {...cover}
        className="project-cover"
        loading="eager"
        fallback={copy.projectImageUnavailable}
        style={{ '--cover-photo': `url("${cover.image.src}")` }}
      />
      <button
        type="button"
        className="cover-motion"
        aria-label={paused ? copy.playCover : copy.pauseCover}
        data-paused={paused}
        onClick={() => setPaused(value => !value)}
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2 14 8 4 14Z' : 'M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z'} />
        </svg>
      </button>
    </div>
  );
}
