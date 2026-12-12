import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

// INVARIANT: an English file and its Hungarian mirror keep the same structure, so an edit to one side
// cannot silently split them. Counts only: the translations themselves stay an editorial review.
const root = new URL('..', import.meta.url);

export function shape(markdown: string) {
  let fenced = false;
  const count = { headings: 0, tableRows: 0, listItems: 0 };
  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    if (/^## /.test(line)) count.headings++;
    else if (/^\|/.test(line)) count.tableRows++;
    else if (/^\s*([-*]|\d+\.) /.test(line)) count.listItems++;
  }
  return count;
}

const pairs: Array<[string, string]> = [
  ['README.md', 'README.hu.md'],
  ['CONTRIBUTING.md', 'CONTRIBUTING.hu.md'],
  ...readdirSync(new URL('projects/', root), { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map((entry): [string, string] => [`projects/${entry.name}/README.en.md`, `projects/${entry.name}/README.hu.md`]),
];

for (const [en, hu] of pairs) {
  test(`INVARIANT: ${en} and ${hu} have the same structure`, t => {
    // The READMEs are required only from stage built (SUBMITTING.md); validate checks that. A project with neither file has no pair.
    const present = [en, hu].map(name => existsSync(new URL(name, root)));
    if (!present[0] && !present[1]) { t.skip('no README pair'); return; }
    assert.ok(present[0] && present[1], `${present[0] ? hu : en} is missing; ${en} and ${hu} come as a pair`);
    const a = shape(readFileSync(new URL(en, root), 'utf8'));
    const b = shape(readFileSync(new URL(hu, root), 'utf8'));
    assert.deepEqual(b, a, `${hu} differs from ${en} (## headings, table rows, list items); change both files in the same PR`);
  });
}

test('the mirror check sees a missing heading, row and item', () => {
  const base = '# T\n\n## A\n\n| a | b |\n|---|---|\n\n- one\n- two\n\n```\n## not a heading\n- not an item\n```\n';
  assert.deepEqual(shape(base), { headings: 1, tableRows: 2, listItems: 2 });
  assert.notDeepEqual(shape(base.replace('## A', '')), shape(base));
  assert.notDeepEqual(shape(base.replace('- two\n', '')), shape(base));
  assert.notDeepEqual(shape(base.replace('|---|---|\n', '')), shape(base));
});
