// Run after changing classes in index.html:  node build-css.mjs
// Compiles only the Tailwind classes the page uses and writes them into <style id="tailwind">.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url)), page = root + 'index.html';
const css = execFileSync('npx', ['-y', 'tailwindcss@3.4.17', '-c', 'tailwind.config.js', '-i', '-', '--minify'],
  { cwd: root, input: '@tailwind base;@tailwind components;@tailwind utilities;', stdio: ['pipe', 'pipe', 'ignore'], shell: process.platform === 'win32' }).toString().trim();
const html = readFileSync(page, 'utf8'), slot = /(<style id="tailwind">)[\s\S]*?(<\/style>)/;
if (!slot.test(html) || css.length < 5000) throw new Error('Nothing written: style slot missing or CSS suspiciously small');
writeFileSync(page, html.replace(slot, (_, a, b) => a + css + b));
console.log(`Tailwind CSS: ${(css.length / 1024).toFixed(1)} KB`);
