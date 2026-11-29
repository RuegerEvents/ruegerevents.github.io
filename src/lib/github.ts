/**
 * Repository facts fetched from the GitHub API at build time.
 *
 * Uses GITHUB_TOKEN when set (CI passes it), otherwise the token of the GitHub CLI if one
 * is logged in, otherwise anonymous requests (60 per hour). Responses are cached on disk for
 * an hour so `astro dev` does not hit the API on every reload. Any failure yields `undefined`:
 * the page then renders without the facts instead of failing the build.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export type RepoFacts = {
  url: string;
  stars: number;
  license?: string;
  archived: boolean;
  /** Last push to any branch. */
  pushedAt: Date;
  release?: { tag: string; url: string; publishedAt: Date };
};

const CACHE_DIR = join(process.cwd(), 'node_modules', '.cache', 'github');
const CACHE_TTL_MS = 60 * 60 * 1000;

let token: string | undefined | null = null;
function getToken(): string | undefined {
  if (token !== null) return token;
  token = process.env.GITHUB_TOKEN || undefined;
  if (!token) {
    try {
      token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || undefined;
    } catch {
      token = undefined;
    }
  }
  return token;
}

let warned = false;
async function api(path: string): Promise<any | undefined> {
  const file = join(CACHE_DIR, path.replace(/[^\w.-]+/g, '_') + '.json');
  try {
    const cached = JSON.parse(readFileSync(file, 'utf8'));
    if (Date.now() - cached.time < CACHE_TTL_MS) return cached.body ?? undefined;
  } catch {
    // not cached yet
  }
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'website-build' };
  const auth = getToken();
  if (auth) headers.Authorization = `Bearer ${auth}`;
  let body: any;
  try {
    const res = await fetch(`https://api.github.com/${path}`, { headers });
    if (res.status === 404) body = null;
    else if (!res.ok) throw new Error(`HTTP ${res.status}`);
    else body = await res.json();
  } catch (err) {
    if (!warned) console.warn(`[github] ${path}: ${(err as Error).message}; building without GitHub data`);
    warned = true;
    return undefined;
  }
  mkdirSync(CACHE_DIR, { recursive: true });
  writeFileSync(file, JSON.stringify({ time: Date.now(), body }));
  return body ?? undefined;
}

const memo = new Map<string, Promise<RepoFacts | undefined>>();

export function getRepoFacts(repo: string | undefined): Promise<RepoFacts | undefined> {
  if (!repo) return Promise.resolve(undefined);
  if (!memo.has(repo)) memo.set(repo, load(repo));
  return memo.get(repo)!;
}

async function load(repo: string): Promise<RepoFacts | undefined> {
  const [info, release] = await Promise.all([api(`repos/${repo}`), api(`repos/${repo}/releases/latest`)]);
  if (!info) return undefined;
  const license = info.license?.spdx_id;
  return {
    url: info.html_url,
    stars: info.stargazers_count,
    license: license && license !== 'NOASSERTION' ? license : undefined,
    archived: info.archived,
    pushedAt: new Date(info.pushed_at),
    release: release?.tag_name ? { tag: release.tag_name, url: release.html_url, publishedAt: new Date(release.published_at) } : undefined,
  };
}
