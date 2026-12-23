// Builds docs/test-matrix.md from the spec files, so the two cannot drift apart.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const rows = [];
for (const file of readdirSync('tests/e2e', { recursive: true }).filter((f) => f.endsWith('.spec.ts'))) {
  const path = `tests/e2e/${file.replaceAll('\\', '/')}`;
  const source = readFileSync(path, 'utf8');
  let module = '';
  for (const line of source.split('\n')) {
    module = line.match(/test\.describe\('([^']+)'/)?.[1] ?? module;
    const t = line.match(/test\('(TC-\d+) ([^']+)', \{ tag: '@(\w+)'/);
    if (t) rows.push([t[1], t[2], module, t[3], path]);
    const r = line.match(/\['(TC-\d+)', '([^']+)', /);
    if (r) rows.push([r[1], `rejects a ${r[2]}`, module, 'high', path]);
  }
}
rows.sort((a, b) => a[0].localeCompare(b[0]));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
writeFileSync('docs/test-matrix.md', `# Test Case Matrix\n\n| ID | Title | Module | Priority | Spec file |\n| --- | --- | --- | --- | --- |\n${rows
  .map(([id, title, mod, pri, path]) => `| ${id} | ${cap(title)} | ${mod} | ${cap(pri)} | \`${path}\` |`).join('\n')}\n`);
console.log(`${rows.length} test cases written`);
