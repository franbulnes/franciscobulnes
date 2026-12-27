// Aurora's interactive demo already occupies /aurora/.
const slugs = {
  aurora: 'aurora-design', topsort: 'topsort', justo: 'justo', cornershop: 'cornershop',
};
const sectionSlugs = {
  'seccion-5': 'website', 'seccion-1': 'inventory', 'seccion-2': 'plans',
  'seccion-3': 'kiosk', 'seccion-4': 'marketing', 'punto-de-partida': 'visual-direction',
  guia: 'guide', fecha: 'rescheduling', traslado: 'travel', enfermeria: 'nursing',
  documentos: 'documents', prototipo: 'prototype',
};

export function projectPath(id, anchor) {
  const base = '/' + slugs[id] + '/';
  return anchor ? base + (sectionSlugs[anchor] || anchor) + '/' : base;
}

export function readRoute(projects) {
  const [legacy, section] = location.hash.slice(1).split('/');
  const old = projects.find(p => p.id === legacy);
  if (old) {
    const target = old.sections.find(s => old.id + '-' + s.anchor === section);
    const path = projectPath(old.id, target?.anchor);
    writePath(path);
    return path;
  }
  if (location.protocol === 'file:') return history.state?.path || '/';
  return location.pathname.replace(/\/?$/, '/');
}

export function writePath(path, push = false) {
  const url = location.protocol === 'file:' ? location.pathname : path;
  history[push ? 'pushState' : 'replaceState']({ path }, '', url + location.search);
}

export function plainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
}
