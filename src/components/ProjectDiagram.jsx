import './project-diagrams.css';

// The connector endpoints sit on the centers of the two or three equal columns.
function Branches({ count, merge = false }) {
  const outer = count === 2 ? 75 : 50;
  const middle = count === 3 ? 'M150 14V28' : '';
  return (
    <svg className={merge ? 'map-lines map-merge' : 'map-lines'} viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={`M150 0V14 ${middle} M${outer} 28V22Q${outer} 14 ${outer + 8} 14H${292 - outer}Q${300 - outer} 14 ${300 - outer} 22V28`}
        fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const symbols = {
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  pointer: 'M6 5l15 7-7 2-2 7ZM3 8H1M8 3V1M3 3 1 1',
  target: 'M20 11a8 8 0 1 1-7-7M16 12a4 4 0 1 1-4-4M12 12l9-9M17 7V3M17 7h4',
  mail: 'M2 5h20v14H2ZM2 5l10 8 10-8',
  profile: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 20a8 6 0 0 1 16 0Z',
  key: 'M11 16a6 6 0 1 1 4-4l-4 4v3H8v2H3v-4l6-6',
  scan: 'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M6 12h12',
  edit: 'M4 16 17 3l4 4-13 13-5 1ZM14 6l4 4',
  list: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
  compare: 'M3 7h17l-4-4M21 17H4l4 4',
  check: 'M3 12l6 6L21 6',
  retry: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2',
};

function Flow({ start, paths, end, kind }) {
  const label = [start, ...paths.map(([, title, detail]) => title + ', ' + detail), end].filter(Boolean).join('. ');
  return (
    <div className={`case-map ${kind === 'sequence' ? 'map-sequence' : ''}`} role="img" aria-label={label}>
      {start && <div className="map-hub">{start}</div>}
      {start && <Branches count={paths.length} />}
      <div className="map-paths" style={{ '--columns': paths.length }}>
        {paths.map(([symbol, title, detail]) => (
          <div className="map-path" key={title}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={symbols[symbol]} />
            </svg>
            <strong>{title}</strong>
            <span>{detail}</span>
          </div>
        ))}
      </div>
      {end && <Branches count={paths.length} merge />}
      {end && <div className="map-hub map-outcome">{end}</div>}
    </div>
  );
}

function Estimates({ values }) {
  return (
    <div className="case-map map-estimates">
      {values.map(([percent, label]) => (
        <div className="estimate" key={label}>
          <strong>{percent}%</strong>
          <span>{label}</span>
          <svg viewBox="0 0 200 10" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <circle key={i} cx={5 + i * 10} cy="5" r="3.7" fill={i * 5 < percent ? 'currentColor' : '#e6dfe1'} />
            ))}
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function ProjectDiagram({ project, diagram }) {
  return (
    <figure className={`project-figure project-diagram diagram-${project}`}>
      {diagram.kind === 'estimates' ? <Estimates {...diagram} /> : <Flow {...diagram} />}
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
