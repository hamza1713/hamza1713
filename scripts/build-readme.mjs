// Rewrites the auto-generated blocks in README.md from live GitHub data.
// Zero dependencies (Node 20+ fetch). Run by .github/workflows/update-readme.yml.
//   GITHUB_TOKEN=... node scripts/build-readme.mjs
import fs from 'node:fs';
import path from 'node:path';

const USER = 'hamza1713';
const README = path.join(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))), '..', 'README.md');
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('GITHUB_TOKEN is required');

async function gql(query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-readme-builder' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json));
  return json.data;
}

const PRS = `query($q: String!) {
  search(query: $q, type: ISSUE, first: 40) {
    nodes { ... on PullRequest { title url number state merged mergedAt createdAt repository { nameWithOwner owner { login } } } }
  }
}`;

const day = (iso) => iso.slice(0, 10);
const clean = (t) => t.replace(/[\[\]|<>]/g, '').replace(/\s+/g, ' ').trim();
const short = (t, n = 90) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

// 1. Recently shipped: latest merged PRs in my own repos (profile repo excluded)
const mine = (await gql(PRS, { q: `author:${USER} user:${USER} is:pr is:merged sort:updated-desc -repo:${USER}/${USER}` })).search.nodes
  .filter((p) => p.mergedAt)
  .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
  .filter(((seen) => (p) => (seen[p.repository.nameWithOwner] = (seen[p.repository.nameWithOwner] ?? 0) + 1) <= 2)({}))
  .slice(0, 5);

const shipped = mine
  .map((p) => `- \`${day(p.mergedAt)}\` **${p.repository.nameWithOwner.split('/')[1]}** · [${short(clean(p.title))}](${p.url})`)
  .join('\n');

// 2. Open source: PRs to repos I don't own. Merged and open shown; closed-unmerged hidden.
const ext = (await gql(PRS, { q: `author:${USER} is:pr -user:${USER} sort:created-desc` })).search.nodes
  .filter((p) => p.url && (p.merged || p.state === 'OPEN'))
  .slice(0, 8);

const badge = (p) => (p.merged ? '✅ merged' : '🟡 in review');
const oss = ext.length
  ? ext.map((p) => `- **${p.repository.nameWithOwner}** · [#${p.number} ${short(clean(p.title), 80)}](${p.url}) · ${badge(p)}`).join('\n')
  : '- Contributions in progress. See [my pull requests](https://github.com/pulls?q=author%3Ahamza1713+is%3Apr).';

// 3. Replace marked blocks
function replaceBlock(src, name, body) {
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(src)) throw new Error(`marker ${name} missing`);
  return src.replace(re, `$1\n${body}\n$2`);
}

let readme = fs.readFileSync(README, 'utf8');
const before = readme;
readme = replaceBlock(readme, 'shipped', shipped || '- Nothing merged recently.');
readme = replaceBlock(readme, 'oss', oss);
if (readme !== before) {
  fs.writeFileSync(README, readme, 'utf8');
  console.log('README.md updated.');
} else {
  console.log('README.md already current.');
}
