import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const workflow = () => readFile(new URL('../.github/workflows/production-verify.yml', import.meta.url), 'utf8');
test('production is no longer triggered by the rewritten main-looking second workflow_run', async () => {
  const yaml = await workflow();
  assert.match(yaml, /workflows:\s*\[\s*"CI"\s*\]/);
  assert.match(yaml, /github\.event\.workflow_run\.event == 'push'/);
  assert.match(yaml, /github\.event\.workflow_run\.head_branch == 'main'/);
  assert.match(yaml, /github\.event\.workflow_run\.head_repository\.id == github\.event\.repository\.id/);
  assert.equal(existsSync(new URL('../.github/workflows/deploy.yml', import.meta.url)), false);
});

test('IndexNow is downstream of both the release attestation and its final repeat', async () => {
  const yaml = await workflow();
  const first = yaml.indexOf('node scripts/verify-release.mjs');
  const recheck = yaml.indexOf('node scripts/verify-release.mjs --once');
  const submission = yaml.indexOf('node scripts/indexnow-submit.mjs');
  assert.ok(first !== -1 && first < recheck && recheck < submission);
  assert.match(yaml, /steps\.recheck\.outputs\.released == 'true'/);
});

import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { REVISION_PATH, writeReleaseMarker } from '../scripts/write-release-marker.mjs';
import { parseReleaseMarker, verifyReleaseOnce } from '../scripts/verify-release.mjs';

const sha = '1ed17ffc7f31fa4813dd887503d8c052e3c40ce1';
const other = '44f085a371a6e3a873da852e1763364b1f09ebd5';
const validMarker = { schemaVersion: 1, provider: 'cloudflare-pages', branch: 'main', sha };
const validNativeCheck = {
  id: 142681978636,
  head_sha: sha,
  name: 'Cloudflare Pages',
  app: { id: 85455, slug: 'cloudflare-workers-and-pages' },
  status: 'completed',
  conclusion: 'success',
  details_url: 'https://dash.cloudflare.com/?to=/f94dc9e270a0a5c3f12011783999a1ef/pages/view/qct-commerce-tr/28231b54-a5fb-4dd9-a2f4-363a79bf65e7',
};

const fixture = ({ main = sha, checks = [validNativeCheck], marker = validMarker } = {}) => ({
  sha,
  getJson: async path => path.endsWith('/git/ref/heads/main') ? { object: { sha: main } } : { check_runs: checks },
  getMarker: async () => marker,
});

test('matches the exact native check and live canonical marker', async () => {
  assert.deepEqual(await verifyReleaseOnce(fixture()), { status: 'released' });
});

test('a successfully deployed old main commit is superseded by current main', async () => {
  const f = fixture({ main: other });
  f.getMarker = async () => { assert.fail('Superseded commits must not probe production'); };
  assert.deepEqual(await verifyReleaseOnce(f), { status: 'superseded' });
});

test('a successful PR/other-project/spoofed check is not native production evidence', async () => {
  for (const spoof of [
    { head_sha: other },
    { app: { id: 99, slug: validNativeCheck.app.slug } },
    { details_url: validNativeCheck.details_url.replace('/qct-commerce-tr/', '/wrong-project/') },
    { details_url: validNativeCheck.details_url.replace('dash.cloudflare.com', 'other.example') },
  ]) {
    assert.equal((await verifyReleaseOnce(fixture({ checks: [{ ...validNativeCheck, ...spoof }] }))).status, 'waiting');
  }
});

test('a pending or failed native rerun cannot be masked by an earlier success', async () => {
  const newer = { ...validNativeCheck, id: validNativeCheck.id + 1 };
  assert.equal((await verifyReleaseOnce(fixture({ checks: [validNativeCheck, { ...newer, status: 'in_progress' }] }))).status, 'waiting');
  await assert.rejects(verifyReleaseOnce(fixture({ checks: [validNativeCheck, { ...newer, conclusion: 'failure' }] })), /did not succeed/);
});

test('missing, stale, or preview marker never proves release', async () => {
  for (const marker of [null, { ...validMarker, sha: other }, { ...validMarker, branch: 'preview' }]) {
    assert.equal((await verifyReleaseOnce(fixture({ marker }))).status, 'waiting');
  }
});

test('release evidence rejects a 200 fallback HTML or cacheable JSON response', async () => {
  const body = JSON.stringify(validMarker);
  assert.equal(await parseReleaseMarker(new Response(body, { headers: { 'content-type': 'text/html', 'cache-control': 'no-store' } })), null);
  assert.equal(await parseReleaseMarker(new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=3600' } })), null);
  assert.deepEqual(await parseReleaseMarker(new Response(body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })), validMarker);
});

test('only native Pages main builds produce an uncached revision file', async () => {
  const dir = await mkdtemp(resolve(tmpdir(), 'qct-release-test-'));
  try {
    const file = resolve(dir, '.' + REVISION_PATH);
    const headers = resolve(dir, '_headers');
    await writeFile(headers, '/*\n  X-Content-Type-Options: nosniff\n');
    assert.equal(await writeReleaseMarker({}, dir), false);
    assert.equal(existsSync(file), false);
    await assert.rejects(writeReleaseMarker({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main', CF_PAGES_COMMIT_SHA: 'short' }, dir), /full CF_PAGES_COMMIT_SHA/);
    assert.equal(await writeReleaseMarker({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main', CF_PAGES_COMMIT_SHA: sha }, dir), true);
    assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), validMarker);
    assert.match(await readFile(headers, 'utf8'), /X-Content-Type-Options: nosniff[\s\S]+\/\.well-known\/qct-release\.json[\s\S]+Cache-Control: no-store/);
    assert.equal(await writeReleaseMarker({ CF_PAGES: '1', CF_PAGES_BRANCH: 'preview', CF_PAGES_COMMIT_SHA: other }, dir), false);
    assert.equal(existsSync(file), false);
  } finally {
    await rm(dir, { force: true, recursive: true });
  }
});
