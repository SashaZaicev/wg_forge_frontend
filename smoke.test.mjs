import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'vite';

test('development API returns each original fixture', async t => {
  const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
  t.after(() => server.close());
  await server.listen();
  for (const file of ['orders', 'companies', 'users']) {
    const response = await fetch(server.resolvedUrls.local[0] + 'api/' + file + '.json');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), JSON.parse(readFileSync('data/' + file + '.json')));
  }
});
