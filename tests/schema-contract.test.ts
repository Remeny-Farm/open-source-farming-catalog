import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as project from '../schema/project.ts';
import * as build from '../schema/build.ts';

// INVARIANT: the private platform re-exports schema/project.ts and resolves zod from its own dependencies,
// so the public API in schema/README.md stays exported and schema/ imports only zod or ./*.ts.
const root = new URL('..', import.meta.url);
const readme = readFileSync(new URL('schema/README.md', root), 'utf8');

// The README lists both files on one line: "From `project.ts`: a, b. From `build.ts`: c, d."
function listedNames(file: string): string[] {
  const text = readme.slice(readme.indexOf('## Public API'), readme.indexOf('## Imports'));
  const start = text.indexOf(`From \`${file}\``);
  assert.ok(start >= 0, `schema/README.md has no "From \`${file}\`" list in its public API section`);
  const rest = text.slice(start + 1);
  const next = rest.indexOf('From `');
  return [...text.slice(start, next < 0 ? undefined : start + 1 + next).matchAll(/`([A-Za-z0-9_]+)`/g)].map(m => m[1]).filter(name => !name.endsWith('.ts'));
}

// `Project` and `Photo` are types, erased at runtime: only the values are checked.
const typeOnly = new Set(['Project', 'Photo']);

export function missingExports(names: string[], mod: Record<string, unknown>): string[] {
  return names.filter(name => !typeOnly.has(name) && !(name in mod));
}

test('INVARIANT: schema/README.md public API names are exported', () => {
  const fromProject = listedNames('project.ts');
  const fromBuild = listedNames('build.ts');
  assert.ok(fromProject.length >= 10 && fromBuild.length >= 2, 'could not read the public API lists from schema/README.md');
  assert.deepEqual(missingExports(fromProject, project), [], 'schema/project.ts lost a public export');
  assert.deepEqual(missingExports(fromBuild, build), [], 'schema/build.ts lost a public export');
});

export function badImports(source: string): string[] {
  return [...source.matchAll(/^\s*(?:import|export)\b[^;]*?\bfrom\s+['"]([^'"]+)['"]/gm)]
    .map(m => m[1])
    .filter(spec => spec !== 'zod' && !/^\.\/[^/]+\.ts$/.test(spec));
}

test('INVARIANT: schema/*.ts import only zod or ./*.ts', () => {
  const files = readdirSync(new URL('schema/', root)).filter(name => name.endsWith('.ts'));
  assert.ok(files.includes('project.ts'));
  for (const name of files) {
    assert.deepEqual(badImports(readFileSync(new URL(`schema/${name}`, root), 'utf8')), [], `schema/${name} imports something other than zod or ./*.ts`);
  }
});

test('the schema checks reject a lost export and a foreign import', () => {
  assert.deepEqual(missingExports(['a', 'b', 'Project'], { a: 1 }), ['b']);
  assert.deepEqual(badImports("import { z } from 'zod';\nimport { x } from './build.ts';\n"), []);
  assert.deepEqual(badImports("import { readFile } from 'node:fs';\nimport y from '../scripts/lib/x.ts';\n"), ['node:fs', '../scripts/lib/x.ts']);
});

// A zod refine has no JSON Schema form: without the hand-written anyOf the served schema accepts
// documents that validateProjects rejects (Remeny-Farm/opensource.remeny.farm#91).
test('the JSON Schema carries the two cross-field rules of the contract', () => {
  const schema = project.projectJsonSchema as unknown as {
    anyOf?: unknown;
    properties: { derivedFrom: { items: { anyOf?: unknown } } };
  };
  assert.deepEqual(schema.anyOf, [{ required: ['files'] }, { required: ['links'] }]);
  assert.deepEqual(schema.properties.derivedFrom.items.anyOf, [{ required: ['id'] }, { required: ['url'] }]);
});
