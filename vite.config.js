import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import progressiveImages from './scripts/progressive-images.mjs';

let updatedAt;
try {
  updatedAt = execFileSync('git', ['log', '-1', '--format=%cI'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch {
  updatedAt = new Date().toISOString();
}

export default defineConfig({
  plugins: [progressiveImages(), react()],
  define: { __SITE_UPDATED_AT__: JSON.stringify(updatedAt || new Date().toISOString()) },
  base: '/',
});
