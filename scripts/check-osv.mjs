// Query OSV batch API for every package in package-lock.json; exit 1 on any advisory.
import { readFile } from 'node:fs/promises';

const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
const packages = new Map();
for (const [path, info] of Object.entries(lock.packages ?? {})) {
  if (!path.includes('node_modules/') || !info.version) continue;
  const name = path.split('node_modules/').pop();
  packages.set(`${name}@${info.version}`, { name, version: info.version });
}
const queries = [...packages.values()].map((p) => ({
  package: { name: p.name, ecosystem: 'npm' },
  version: p.version,
}));
let vulnerable = 0;
for (let i = 0; i < queries.length; i += 500) {
  const res = await fetch('https://api.osv.dev/v1/querybatch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ queries: queries.slice(i, i + 500) }),
  });
  if (!res.ok) throw new Error(`OSV query gagal: HTTP ${res.status}`);
  const { results } = await res.json();
  results.forEach((result, index) => {
    const vulns = result.vulns ?? [];
    if (vulns.length) {
      vulnerable += 1;
      const p = queries[i + index];
      console.error(`${p.package.name}@${p.version}: ${vulns.map((v) => v.id).join(', ')}`);
    }
  });
}
console.log(`OSV: ${queries.length} paket diperiksa, ${vulnerable} paket punya advisory.`);
process.exit(vulnerable ? 1 : 0);
