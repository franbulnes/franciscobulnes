// GitHub Pages serves directories directly, without a single-page app fallback.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { projectPath } from '../src/routes.js';
import { registerHooks } from 'node:module';

// Read the same project list as the app without loading binary media in Node.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('./assets/')) {
      return { url: 'data:text/javascript,export default null', shortCircuit: true };
    }
    return next(specifier, context);
  },
});
const { content } = await import('../src/content.js');
const html = await readFile('dist/index.html', 'utf8');
for (const project of content.en.projects) {
  const base = projectPath(project.id);
  const page = html.replaceAll('https://franciscobulnes.cl/"', 'https://franciscobulnes.cl' + base + '"')
    .replace('<title>', '<title>' + project.title + ' | ');
  for (const path of [base, ...project.sections.map(s => projectPath(project.id, s.anchor))]) {
    await mkdir('dist' + path, { recursive: true });
    await writeFile('dist' + path + 'index.html', page);
  }
}
