import { test } from 'node:test';
import assert from 'node:assert/strict';
import { needsReview } from '../scripts/paths.mjs';

test('catches environment files at any depth', () => {
  for (const path of ['.env', 'web/.env.local', 'api/test/.env.production', 'x/.ENV']) {
    assert.equal(needsReview(path), true, path);
  }
});

test('allows sample configuration and ordinary source', () => {
  for (const path of ['.env.example', 'src/.env.sample', 'env.ts', 'images/key.png', 'db.sql']) {
    assert.equal(needsReview(path), false, path);
  }
});

test('catches credential files, local data and generated dependencies', () => {
  for (const path of ['config/id_ed25519', 'x/.ssh/config', 'dev.sqlite3-wal', 'old data.db',
    'client.pem', 'app/.vercel/project.json', 'service-account-dev.json', 'node_modules/foo.js']) {
    assert.equal(needsReview(path), true, path);
  }
});

test('flags SQLite journals and write-ahead logs next to .db files', () => {
  for (const path of ['test/data.db-wal', 'data.db-shm', 'cache.db-journal', 'DATA.DB-WAL']) {
    assert.equal(needsReview(path), true, path);
  }
  assert.equal(needsReview('src/data.db.ts'), false);
});
