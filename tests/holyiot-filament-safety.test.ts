import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const cad = 'projects/holyiot-25008-enclosure/source/cad';
// Carbon-fibre, conductive or metal-filled filament detunes the 2.4 GHz antenna and can short the coin cell.
const forbidden = /carbon|\bCF\b|conductive|metal|steel|copper|bronze|iron|magnet/i;

export function filamentProblems(catalog: any): string[] {
  const names: string[] = [];
  if (catalog?.window?.filament !== undefined) names.push(catalog.window.filament);
  else names.push('(window.filament missing)');
  for (const scheme of catalog?.schemes ?? []) for (const slot of ['base', 'a', 'b']) names.push(scheme?.[slot]?.filament ?? `(${scheme?.id}.${slot} missing)`);
  return names.filter(name => typeof name !== 'string' || !/PETG/.test(name) || forbidden.test(name));
}

test('INVARIANT: cap filaments are plain PETG (docs/requirements.md section 1)', () => {
  const catalog = JSON.parse(readFileSync(new URL(`${cad}/catalog.json`, root), 'utf8'));
  assert.ok(catalog.schemes.length > 0, 'catalog.json has no schemes');
  assert.deepEqual(filamentProblems(catalog), [], 'catalog.json names a filament that is not plain PETG');
  const settings = JSON.parse(readFileSync(new URL(`${cad}/bambu/project_settings.json`, root), 'utf8'));
  assert.ok(Array.isArray(settings.filament_type) && settings.filament_type.length > 0, 'project_settings.json has no filament_type list');
  assert.ok(settings.filament_type.every((type: unknown) => type === 'PETG'), `bambu project_settings.json filament_type is ${JSON.stringify(settings.filament_type)}, expected only PETG`);
});

test('the filament check rejects carbon-fibre, conductive and non-PETG names', () => {
  const scheme = (base: string) => ({ id: 'x', base: { filament: base }, a: { filament: 'Prusament PETG Jet Black' }, b: { filament: 'Prusament PETG Clear' } });
  const clean = { window: { filament: 'Prusament PETG Clear' }, schemes: [scheme('Bambu Lab PETG Basic White (30106)')] };
  assert.deepEqual(filamentProblems(clean), []);
  assert.deepEqual(filamentProblems({ ...clean, schemes: [scheme('Prusament Carbon Fibre PETG')] }), ['Prusament Carbon Fibre PETG']);
  assert.deepEqual(filamentProblems({ ...clean, schemes: [scheme('Conductive PETG')] }), ['Conductive PETG']);
  assert.deepEqual(filamentProblems({ ...clean, schemes: [scheme('PETG-CF')] }), ['PETG-CF']);
  assert.deepEqual(filamentProblems({ ...clean, schemes: [scheme('Generic PLA Black')] }), ['Generic PLA Black']);
  assert.deepEqual(filamentProblems({ ...clean, window: { filament: 'Metal-filled PETG' } }), ['Metal-filled PETG']);
});
