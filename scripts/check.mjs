import { execFileSync } from 'node:child_process';
import { needsReview } from './paths.mjs';

const paths = execFileSync('git', ['ls-files', '--cached', '-z', '--full-name', '--', ':/'], {
  encoding: 'utf8',
  maxBuffer: 32 * 1024 * 1024,
}).split('\0').filter(Boolean);

const flagged = paths.filter(needsReview);
if (flagged.length) {
  console.error('Review these tracked paths before you push:');
  for (const path of flagged) console.error('  ' + JSON.stringify(path));
  process.exitCode = 1;
} else {
  console.log(`Checked ${paths.length} tracked paths. Review file contents separately.`);
}
