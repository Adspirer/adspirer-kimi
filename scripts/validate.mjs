// Validates the Kimi plugin package. Run from the repository root.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const read = p => fs.readFileSync(p, 'utf8');
const m = JSON.parse(read('kimi.plugin.json'));
assert.match(m.name, /^[A-Za-z0-9_-]+$/);
assert.equal(m.mcpServers['adspirer-ads'].url, 'https://mcp.adspirer.com/mcp');
const skills = fs.readdirSync(m.skills);
for (const n of skills) {
  const t = read(path.join(m.skills, n, 'SKILL.md'));
  const fm = t.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(fm, n + ': frontmatter');
  assert.ok(new RegExp('^name:\\s*"?' + n + '"?\\s*$', 'm').test(fm[1]), n + ': name must match folder');
  assert.match(fm[1], /^description:\s*\S/m, n + ': description');
  for (const r of t.matchAll(/references\/[a-z0-9-]+\.md/g))
    assert.ok(skills.some(s => fs.existsSync(path.join(m.skills, s, r[0]))), n + ': missing ' + r[0]);
}
assert.match(read('skills/adspirer-mcp/SKILL.md'), /Never buy/, 'purchase rule');
console.log(`PASS: ${m.name} ${m.version}: ${skills.length} skills`);
