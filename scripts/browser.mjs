// Shared by the screenshot and performance scripts: a static server for the
// repository and a Chromium to drive with Playwright.
import { createReadStream, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
const LOCAL_CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/** Serves the repository on a free local port and returns the URL of the demo. */
export async function serve() {
  const server = createServer((req, res) => {
    const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(root) || !existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  return { server, base: `http://127.0.0.1:${server.address().port}/demo/index.html` };
}

/**
 * CHROME picks a browser binary. Otherwise the installed Chrome is used where there
 * is one, and the Chromium that Playwright downloads elsewhere (as in CI).
 */
export async function launch(args = []) {
  const { chromium } = await import('playwright-core');
  const options = process.env.CHROME
    ? { executablePath: process.env.CHROME }
    : existsSync(LOCAL_CHROME)
      ? { channel: 'chrome' }
      : {};
  return chromium.launch({ ...options, args });
}
