import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

/**
 * Cache-busting token for the static files this theme serves directly.
 * Served with `max-age=3600`, so hashing bytes ensures new HTML never pairs
 * with stale client JS or CSS across deploys.
 */
const FILES = ['style.css', 'cms.css', 'money.js', 'app.js'];

const contents = await Promise.all(
  FILES.map((file) => readFile(new URL(`../${file}`, import.meta.url))),
);

export const assetVersion = createHash('sha256')
  .update(Buffer.concat(contents))
  .digest('hex')
  .slice(0, 10);

export const asset = (file) => `/${file}?v=${assetVersion}`;

export const staticFilesList = [...FILES];
