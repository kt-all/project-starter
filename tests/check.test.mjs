import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const checker = join(import.meta.dirname, '..', 'scripts', 'check.mjs');

test('checks the Git index even when an ignored file is missing from disk', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'starter-index-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  // A Git hook can pass its own index and working tree to child processes.
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith('GIT_')) delete env[key];
  }
  const options = { cwd, env, encoding: 'utf8' };
  const git = (...args) => execFileSync('git', args, options);
  const check = () => spawnSync(process.execPath, [checker], options);

  git('init', '--quiet');
  writeFileSync(join(cwd, '.gitignore'), '.env.local\n');
  writeFileSync(join(cwd, '.env.local'), '');
  git('add', '-f', '--', '.gitignore');

  const clean = check();
  assert.equal(clean.status, 0, clean.stderr);
  assert.doesNotMatch(clean.stderr, /\.env\.local/);

  git('add', '-f', '--', '.env.local');
  rmSync(join(cwd, '.env.local'));

  const flagged = check();
  assert.equal(flagged.status, 1, flagged.stderr);
  assert.match(flagged.stderr, /"\.env\.local"/);
});
