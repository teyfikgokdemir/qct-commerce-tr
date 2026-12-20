import { appendFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const REVISION_PATH = '/.well-known/qct-release.json';
export const PRODUCTION_BRANCH = 'main';
export const isFullSha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);

export async function writeReleaseMarker(env, dist) {
  const marker = resolve(dist, '.' + REVISION_PATH);
  if (env.CF_PAGES !== '1' || env.CF_PAGES_BRANCH !== PRODUCTION_BRANCH) {
    // A reused output directory must not turn an old production proof into a preview.
    await rm(marker, { force: true });
    return false;
  }
  if (!isFullSha(env.CF_PAGES_COMMIT_SHA)) {
    throw new Error('Cloudflare Pages production builds must expose a full CF_PAGES_COMMIT_SHA.');
  }
  await mkdir(resolve(dist, '.well-known'), { recursive: true });
  await writeFile(marker, JSON.stringify({
    schemaVersion: 1,
    provider: 'cloudflare-pages',
    branch: PRODUCTION_BRANCH,
    sha: env.CF_PAGES_COMMIT_SHA,
  }) + '\n');
  // Append only to the generated output, retaining all repository header rules.
  await appendFile(resolve(dist, '_headers'), '\n' + REVISION_PATH +
    '\n  Cache-Control: no-store\n  X-Robots-Tag: noindex\n');
  return true;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const generated = await writeReleaseMarker(process.env, resolve('dist'));
  if (generated) console.log('Wrote production revision marker from native Cloudflare Pages build metadata.');
}
