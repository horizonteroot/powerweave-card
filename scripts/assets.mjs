// Renders the PNG versions of the icon and the banner. Needs rsvg-convert (librsvg).
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const assets = fileURLToPath(new URL('../assets/', import.meta.url));
const render = (svg, png, width) =>
  execFileSync('rsvg-convert', ['-w', String(width), '-o', assets + png, assets + svg]);

render('icon.svg', 'icon.png', 512);
render('icon.svg', 'icon-256.png', 256);
render('banner.svg', 'banner.png', 1280);
console.log('assets rendered');
