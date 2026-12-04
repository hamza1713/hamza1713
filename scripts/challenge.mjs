// "Try to break my gateway": runs a visitor's SQL (from a GitHub issue) through the real
// mcp-secure-db server as the `analyst` role on its built-in demo database, replies on the
// issue with the verdict, and updates the scoreboard in README.md. Zero dependencies.
//
// Env: ISSUE_BODY, ISSUE_NUMBER, ISSUE_USER, GITHUB_TOKEN, GITHUB_REPOSITORY
//      MCP_SECURE_DB_CLI (path to mcp-secure-db/dist/cli.js), DRY_RUN=1 to skip GitHub API calls
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const README = path.join(root, 'README.md');
const STATS = path.join(root, 'challenge', 'attempts.json');
const MAX_SQL = 2000;
const env = process.env;
const dryRun = env.DRY_RUN === '1';
const repo = env.GITHUB_REPOSITORY ?? 'hamza1713/hamza1713';
const issue = Number(env.ISSUE_NUMBER);
const user = String(env.ISSUE_USER ?? 'someone').replace(/[^A-Za-z0-9-]/g, '');

// ---------- 1. Extract the SQL from the issue form ----------
export function extractSql(body = '') {
  const fenced = body.match(/```(?:sql)?\s*\n([\s\S]*?)```/i);
  let sql = fenced ? fenced[1] : (body.split(/^###\s+.*$/m)[1] ?? body);
  sql = sql.replace(/^_No response_$/m, '').trim();
  return sql.slice(0, MAX_SQL);
}

// ---------- 2. Run it through the real server ----------
function runQuery(query) {
  return new Promise((resolve, reject) => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'msd-')); // audit log lands here, not in the repo
    const child = spawn(process.execPath, [env.MCP_SECURE_DB_CLI, '--transport', 'stdio', '--stdio-role', 'analyst'], {
      cwd,
      stdio: ['pipe', 'pipe', 'ignore'],
    });
    let buf = '';
    const timer = setTimeout(() => { child.kill(); reject(new Error('timed out')); }, 30_000);
    child.stdout.on('data', (d) => {
      buf += d;
      for (let i; (i = buf.indexOf('\n')) >= 0; ) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (!line) continue;
        const msg = JSON.parse(line);
        if (msg.id === 10) { clearTimeout(timer); child.stdin.end(); child.kill(); resolve(msg); }
      }
    });
    const send = (m) => child.stdin.write(`${JSON.stringify(m)}\n`);
    send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'break-my-gateway', version: '1' } } });
    send({ jsonrpc: '2.0', method: 'notifications/initialized' });
    send({ jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'execute_analytical_sql', arguments: { query } } });
  });
}

export function verdictOf(msg) {
  const text = msg.result?.content?.[0]?.text ?? msg.error?.message ?? 'Unknown error';
  if (msg.result && !msg.result.isError) {
    const r = JSON.parse(text);
    return { allowed: true, rows: r.rowCount, ms: Math.round(r.executionTimeMs), executed: r.query };
  }
  return { allowed: false, reason: text.replace(/^QueryExecutionFailed:\s*/, '').replace(/^SecurityASTViolation:\s*/, '') };
}

// ---------- 3. Reply on the issue ----------
const fence = (s) => `~~~sql\n${s.replaceAll('~~~', '~ ~ ~')}\n~~~`;
const code = (s) => `\`${String(s).replaceAll('`', "'")}\``;
const SECURITY = 'https://github.com/hamza1713/mcp-secure-db/security';

function comment(sql, v) {
  const head = v.allowed
    ? `### ✅ Allowed: this query was within the \`analyst\` role\n\n${v.rows} row(s) in ${v.ms} ms. The gateway rewrote it to:\n\n${fence(v.executed)}\n\nThat's a legitimate read, so it passed. Try something an analyst must **not** do: write or drop data, read \`api_keys\` or \`security_incidents\`, or pull PII such as \`billing_email\` through an alias, CTE, view or subquery.`
    : `### 🛡️ Refused by mcp-secure-db\n\n**Reason:** ${code(v.reason)}\n\nYour query:\n\n${fence(sql)}`;
  return `${head}

<details><summary>How this works</summary>

Your SQL ran through the real, published [\`mcp-secure-db@1.0.0\`](https://www.npmjs.com/package/mcp-secure-db) on its built-in demo database, as the \`analyst\` role, inside a GitHub Action. A query reaches the database only if every layer accepts it: role check → SQL AST validation → sandboxed engine with a hard deadline → result PII check → budgets and audit log. No LLM is involved in the decision.

</details>

Found a **real** bypass (a write that executed, a PII column or admin-only table returned)? Please report it privately through the [Security tab](${SECURITY}) instead of here.

Thanks for playing! The scoreboard on [my profile](https://github.com/hamza1713) has been updated.`;
}

async function gh(method, url, body) {
  if (dryRun) return console.log(`[dry-run] ${method} ${url}`);
  const res = await fetch(`https://api.github.com/repos/${repo}${url}`, {
    method,
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'break-my-gateway' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${url}: ${res.status} ${await res.text()}`);
}

// ---------- 4. Scoreboard ----------
const short = (s, n = 70) => {
  const one = s.replace(/\s+/g, ' ').replaceAll('`', "'").trim();
  return one.length > n ? `${one.slice(0, n - 1)}…` : one;
};

export function renderBoard(stats) {
  const link = `https://github.com/${repo}/issues/new?template=break-my-gateway.yml`;
  const lines = [
    `**${stats.tried} attempts · ${stats.refused} refused · ${stats.allowed} allowed (legitimate reads)** · [**Try it →**](${link})`,
    '',
  ];
  if (!stats.recent.length) lines.push('_No attempts yet. Be the first._');
  for (const a of stats.recent) {
    const verdict = a.allowed ? '✅ allowed' : `🛡️ refused: ${short(a.reason, 60)}`;
    lines.push(`- [#${a.issue}](https://github.com/${repo}/issues/${a.issue}) \`${short(a.query)}\` → ${verdict} · by [${a.user}](https://github.com/${a.user})`);
  }
  return lines.join('\n');
}

export function writeBoard(readme, stats) {
  const re = /(<!-- challenge:start -->)[\s\S]*?(<!-- challenge:end -->)/;
  if (!re.test(readme)) throw new Error('challenge markers missing from README.md');
  return readme.replace(re, `$1\n${renderBoard(stats)}\n$2`);
}

// ---------- main ----------
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sql = extractSql(env.ISSUE_BODY);
  if (!sql) {
    await gh('POST', `/issues/${issue}/comments`, { body: 'I could not find a SQL query in this issue. Please use the **Try to break my gateway** form and put your query in the SQL box.' });
    await gh('PATCH', `/issues/${issue}`, { state: 'closed', state_reason: 'not_planned' });
    process.exit(0);
  }
  const v = verdictOf(await runQuery(sql));
  console.log(v.allowed ? `ALLOWED ${v.rows} rows` : `REFUSED ${v.reason}`);

  await gh('POST', `/issues/${issue}/comments`, { body: comment(sql, v) });
  await gh('POST', `/issues/${issue}/labels`, { labels: [v.allowed ? 'allowed' : 'refused'] });
  await gh('PATCH', `/issues/${issue}`, { state: 'closed', state_reason: 'completed' });

  const stats = JSON.parse(fs.readFileSync(STATS, 'utf8'));
  stats.tried += 1;
  stats[v.allowed ? 'allowed' : 'refused'] += 1;
  stats.recent = [
    { issue, user, query: short(sql, 200), allowed: v.allowed, reason: v.reason ?? null, at: new Date().toISOString() },
    ...stats.recent,
  ].slice(0, 5);
  fs.writeFileSync(STATS, `${JSON.stringify(stats, null, 2)}\n`);
  fs.writeFileSync(README, writeBoard(fs.readFileSync(README, 'utf8'), stats));
}
