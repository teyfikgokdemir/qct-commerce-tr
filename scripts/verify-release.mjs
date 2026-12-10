import { appendFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { isFullSha, PRODUCTION_BRANCH, REVISION_PATH } from './write-release-marker.mjs';

const repository = 'teyfikgokdemir/qct-commerce-tr';
const githubOrigin = 'https://api.github.com';
const canonicalOrigin = 'https://qctcommerce.com';
const projectName = 'qct-commerce-tr';
const cfAppId = 85455;
const isProjectDashboard = link => {
  try {
    const url = new URL(link);
    const path = url.searchParams.get('to') ?? url.pathname;
    return url.origin === 'https://dash.cloudflare.com' &&
      new RegExp('^/[0-9a-f]{32}/pages/view/' + projectName + '/[0-9a-f-]{36}/?$').test(path);
  } catch { return false; }
};

export function latestPagesCheck(checks, sha) {
  return [...checks]
    .filter(check =>
      check.head_sha === sha &&
      check.name === 'Cloudflare Pages' &&
      check.app?.id === cfAppId &&
      check.app?.slug === 'cloudflare-workers-and-pages' &&
      isProjectDashboard(check.details_url))
    .sort((left, right) => right.id - left.id)[0];
}

export async function verifyReleaseOnce({ sha, getJson, getMarker }) {
  if (!isFullSha(sha)) throw new Error('Expected a full release SHA.');
  const root = '/repos/' + repository;
  const main = await getJson(root + '/git/ref/heads/' + PRODUCTION_BRANCH);
  if (!isFullSha(main?.object?.sha)) throw new Error('Unable to resolve the canonical main branch.');
  if (main.object.sha !== sha) return { status: 'superseded' };

  const data = await getJson(root + '/commits/' + sha + '/check-runs?check_name=Cloudflare%20Pages&per_page=50&filter=all');
  if (!Array.isArray(data?.check_runs)) throw new Error('Unable to read the native Pages check.');
  const check = latestPagesCheck(data.check_runs, sha);
  if (!check || check.status !== 'completed') return { status: 'waiting', reason: 'no completed native Pages check' };
  if (check.conclusion !== 'success') throw new Error('Native Cloudflare Pages check did not succeed: ' + check.conclusion);

  const marker = await getMarker();
  if (!marker || marker.schemaVersion !== 1 || marker.provider !== 'cloudflare-pages' ||
      marker.branch !== PRODUCTION_BRANCH || marker.sha !== sha) {
    return { status: 'waiting', reason: 'canonical site does not serve the expected main commit marker' };
  }
  return { status: 'released' };
}

export async function parseReleaseMarker(response) {
  if (response.status !== 200 || !/^application\/json\b/i.test(response.headers.get('content-type') ?? '') ||
      !/\bno-store\b/i.test(response.headers.get('cache-control') ?? '')) return null;
  try { return await response.json(); } catch { return null; }
}

async function main(env, once) {
  const sha = env.EXPECTED_RELEASE_SHA;
  if (env.GITHUB_REPOSITORY !== repository || !env.GH_TOKEN || !isFullSha(sha) || !env.GITHUB_OUTPUT) {
    throw new Error('Trusted QCT repository, exact release SHA and GitHub workflow credentials are required.');
  }
  const localHead = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (localHead !== sha) throw new Error('Checked-out commit does not match the release candidate.');

  const getJson = async path => {
    const reply = await fetch(githubOrigin + path, {
      headers: {
        accept: 'application/vnd.github+json',
        authorization: 'Bearer ' + env.GH_TOKEN,
        'x-github-api-version': '2022-11-28',
      },
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });
    if (!reply.ok) throw new Error('GitHub release evidence request failed: HTTP ' + reply.status);
    return reply.json();
  };
  const getMarker = async () => {
    const url = new URL(REVISION_PATH, canonicalOrigin);
    url.searchParams.set('expected', sha);
    url.searchParams.set('probe', String(Date.now()));
    return parseReleaseMarker(await fetch(url, {
      headers: { accept: 'application/json', 'cache-control': 'no-cache, no-store' },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    }));
  };
  const tries = once ? 1 : 18;
  for (let attempt = 1; attempt <= tries; attempt++) {
    const result = await verifyReleaseOnce({ sha, getJson, getMarker });
    if (result.status === 'superseded') {
      console.log('Another commit is now on main. Skipping release verification and IndexNow for ' + sha + '.');
      await appendFile(env.GITHUB_OUTPUT, 'released=false\n');
      return;
    }
    if (result.status === 'released') {
      console.log('Native Pages check succeeded and qctcommerce.com serves ' + sha + '.');
      await appendFile(env.GITHUB_OUTPUT, 'released=true\n');
      return;
    }
    console.log('Awaiting release (' + attempt + '/' + tries + '): ' + result.reason + '.');
    if (attempt === tries) throw new Error('Release not verified for ' + sha + ': ' + result.reason + '.');
    await delay(20000);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main(process.env, process.argv.includes('--once'));
}
