import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preview } from 'vite';
import { fileURLToPath } from 'node:url';

test('Railway preview returns real uncached health JSON before the website fallback', async () => {
  const root = fileURLToPath(new URL('.', import.meta.url));
  const server = await preview({ root, configFile: `${root}vite.config.ts`, preview: { host: '127.0.0.1', port: 18882, strictPort: true } });
  try {
    const response = await fetch('http://127.0.0.1:18882/health');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /application\/json/);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), { status: 'ok' });
    const page = await fetch('http://127.0.0.1:18882/');
    assert.equal(page.status, 200);
    assert.match(page.headers.get('content-type'), /text\/html/);
  } finally {
    await new Promise(resolve => server.httpServer.close(resolve));
  }
});
