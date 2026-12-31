import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './tools.css';
import cornershop from '../assets/projects/cornershop-logo.webp';

const icons = import.meta.glob('../assets/tools/*.png', { eager: true, import: 'default' });
const tools = {
  granola: ['Granola', '#aec040', 'www.granola.ai', '#202218'],
  mixpanel: ['Mixpanel', '#6843e8', 'mixpanel.com'],
  maze: ['Maze', '#111', 'maze.co'],
  chatgpt: ['ChatGPT', '#137969', 'chatgpt.com'],
  codex: ['Codex', '#4863e5', 'openai.com/codex'],
  claude: ['Claude', '#d97757', 'claude.ai', '#25170f'],
  figma: ['Figma', '#27272a', 'www.figma.com'],
  warp: ['Warp', '#151515', 'www.warp.dev'],
  cursor: ['Cursor', '#252521', 'cursor.com'],
  framer: ['Framer', '#191919', 'www.framer.com'],
  lovable: ['Lovable', '#cc4d78', 'lovable.dev'],
  magic: ['Magic Patterns', '#3c756d', 'www.magicpatterns.com'],
};
const groups = [
  ['granola','mixpanel','maze','chatgpt','codex','claude'],
  ['figma','codex','claude'],
  ['codex','warp','cursor'],
];
const design = ['figma','claude','chatgpt','framer','cursor','lovable','magic'];
const text = {
  es: {
    bio: ['En las entrevistas tomo notas con ', ' Diseño en ', ' y programo con ', ' y '],
    title: 'Mi stack',
    rows: [
      ['Entrevistas e investigación', 'Comparo lo que escucho en las entrevistas con lo que observo en las pruebas y los datos de uso.'],
      ['Diseño e iteración', 'Pruebo distintas formas de recorrer un flujo y ajusto las interacciones en el prototipo.'],
      ['Desarrollo', 'Llevo el diseño al navegador para afinar el movimiento y los detalles de la interfaz.'],
    ],
    dock: 'Herramientas de diseño que uso',
  },
  en: {
    bio: ['I take interview notes with ', ' design in ', ' and turn prototypes into code with ', ' and '],
    title: 'My stack',
    rows: [
      ['Interviews & research', 'I compare what people tell me in interviews with what I see in usability tests and product data.'],
      ['Design & iteration', 'I try different paths through a flow and refine the interactions in a prototype.'],
      ['Development', 'I bring the design into the browser to fine-tune the motion and interface details.'],
    ],
    dock: 'Design tools I use',
  },
};

const brands = {
  topsort: ['#9eeefa', '#111'],
  justo: ['#191919', '#fff'],
  cornershop: ['#ff2445', '#fff'],
  itau: ['#ff6a00', '#161616'],
  imille: ['#000', '#fff'],
};

export function Company({segment, delay}) {
  const {company, text, href} = segment;
  const [color, ink] = brands[company];
  return <a href={href} className="bio-tool company reveal-word" data-company={company}
    style={{'--brand':color,'--ink-on-brand':ink,'--word-delay':delay+'ms'}} target="_blank" rel="noreferrer">
    <Mark id={company}/><span className="tool-name">{text}</span>
  </a>;
}

function Mark({ id }) {
  return <span className="tool-mark"><img src={id === 'cornershop' ? cornershop : icons['../assets/tools/' + id + '.png']} alt="" /></span>;
}

export function ToolsBio({language, reveal}) {
  const sequence = { index: 0 };
  const punctuation = language === 'es' ? ['.', '', '', '.'] : [',', ',', '', '.'];
  return <p className="tools-bio" data-text-reveal="home-intro">
    {['granola','figma','codex','cursor'].map((id,i) => {
      const [name, color, domain, ink = 'white'] = tools[id];
      return <React.Fragment key={id}>
        {reveal(text[language].bio[i],sequence)}
        <span className="tool-phrase"><a className="bio-tool reveal-word" href={'https://' + domain} target="_blank" rel="noreferrer"
          style={{'--brand':color, '--ink-on-brand':ink,'--word-delay': (60+i*20)+'ms'}}>
          <Mark id={id}/><span className="tool-name">{name}</span>
        </a>{punctuation[i]}</span>
      </React.Fragment>;
    })}
  </p>;
}

function ToolGroup({ids, dock = false}) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    if (!current) return;
    const dismiss = e => { if (e.key === 'Escape') setCurrent(null); };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [current]);
  return <div className={dock ? 'tool-dock' : 'tool-group'} onPointerLeave={e => {
    if(e.pointerType === 'mouse') setCurrent(null);
  }}>
    {ids.map((id,i) => {
      const [name, color] = tools[id];
      return <React.Fragment key={id}>
        {!dock && i > 0 && <span aria-hidden="true" className="tool-plus">+</span>}
        <button type="button" aria-label={name} data-active={current === id}
          className="tool-button" style={{'--brand':color, '--word-delay':i*34+'ms'}}
          onPointerEnter={e => {if(e.pointerType === 'mouse') setCurrent(id);}}
          onFocus={e => {if(e.target.matches(':focus-visible')) setCurrent(id);}}
          onClick={e => {e.currentTarget.focus({preventScroll:true}); setCurrent(id);}}
          onBlur={() => setCurrent(null)}>
          <span className="reveal-word"><Mark id={id}/></span>
          <span className="tool-tip" aria-hidden="true">{name}</span>
        </button>
      </React.Fragment>;
    })}
  </div>;
}

function useStackEntrance(ref) {
  useLayoutEffect(() => {
    const section = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !window.IntersectionObserver) return;

    const blocks = [...section.children];
    blocks.forEach(block => { block.dataset.entrance = 'waiting'; });
    let started = false;
    let nextStart = 0;
    const observer = new IntersectionObserver(entries => {
      const now = performance.now();
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        // Keep a short stagger when a fast scroll brings several rows into view.
        const delay = Math.max(0, nextStart - now);
        target.style.setProperty('--entry-delay', delay + 'ms');
        target.dataset.entrance = 'shown';
        nextStart = now + delay + 85;
      }
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0.12 });

    const resize = window.ResizeObserver ? new ResizeObserver(start) : null;
    function stopWaiting() {
      window.removeEventListener('scroll', start);
      window.removeEventListener('resize', start);
      resize?.disconnect();
    }
    function start() {
      if (started) return;
      // A tall screen may fit the entire page without any scrolling.
      if (window.scrollY <= 0 && document.documentElement.scrollHeight > window.innerHeight + 1) return;
      started = true;
      stopWaiting();
      blocks.forEach(block => observer.observe(block));
    }
    function showAll() {
      stopWaiting();
      observer.disconnect();
      blocks.forEach(block => {
        delete block.dataset.entrance;
        block.style.removeProperty('--entry-delay');
      });
    }
    window.addEventListener('scroll', start, { passive: true });
    window.addEventListener('resize', start);
    resize?.observe(document.body);
    section.addEventListener('focusin', showAll);
    motion.addEventListener('change', showAll);
    start();
    return () => {
      showAll();
      section.removeEventListener('focusin', showAll);
      motion.removeEventListener('change', showAll);
    };
  }, [ref]);
}

export function Stack({language, reveal}) {
  const copy = text[language];
  const ref = useRef(null);
  useStackEntrance(ref);
  return <section ref={ref} className="section stack" aria-labelledby="stack-title">
    <div className="section-heading"><h2 id="stack-title">{reveal(copy.title)}</h2></div>
    {copy.rows.map(([title, description],i) => <div key={i} className="stack-row">
      <ToolGroup ids={groups[i]} />
      <div className="stack-info"><h3>{reveal(title)}</h3><p>{reveal(description)}</p></div>
    </div>)}
    <div className="design-tools">
      <h3>{reveal(copy.dock)}</h3>
      <ToolGroup ids={design} dock />
    </div>
  </section>;
}
