// Used only by build-css.mjs. The compiled styles are stored inside index.html.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').replace(/<style[\s\S]*?<\/style>/g, '');

module.exports = {
  content: [{ raw: html, extension: 'html' }],
  theme: { extend: {
  colors: { stone: '#e9f0f2', ink: '#0b0d0e', paper: '#fcfcfc', muted: '#414b4f', label: '#526066', ice: '#cce4e8', deep: '#2b6b7e' },
  fontFamily: { display: ['"Inter Tight"', 'sans-serif'], sans: ['Archivo', 'sans-serif'], mono: ['"IBM Plex Mono"', 'monospace'] },
  spacing: { section: '144px', 'section-sm': '88px' },
  borderRadius: { panel: '6px', card: '12px' }
} }
};
