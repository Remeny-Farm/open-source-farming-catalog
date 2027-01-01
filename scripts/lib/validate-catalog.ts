// Catalogue validation beyond the JSON contract: directory layout, served files and their
// hashes, photo files and dimensions, required READMEs, BOM shape and build reports.
// Erasable TypeScript only (Node runs this file with type stripping).
import { createHash } from 'node:crypto';
import { readdir, readFile, realpath, stat } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { parse } from 'csv-parse/sync';
import { projectSchema, maxFileBytes, type Photo, type Project } from '../../schema/project.ts';
import { buildSchema, buildFilePattern } from '../../schema/build.ts';

export const bomHeader = 'ref,qty,item_hu,item_en,source,notes';
export const heroSuffix = '-1200.webp';
export const thumbSuffix = '-600.webp';
const readmeStages = new Set(['built', 'field-tested']);

export interface CatalogResult { projects: Project[]; errors: string[] }
type Fail = (message: string) => void;

export async function validateCatalog(root: string): Promise<CatalogResult> {
  const errors: string[] = [];
  const projects: Project[] = [];
  const projectsDir = join(root, 'projects');
  const dirs = (await readdir(projectsDir, { withFileTypes: true })).filter(e => e.isDirectory()).map(e => e.name).sort();
  const lineage: Array<[string, string]> = [];
  for (const dir of dirs) {
    const base = join(projectsDir, dir);
    const fail: Fail = message => errors.push(`${dir}: ${message}`);
    let raw: unknown;
    try { raw = JSON.parse(await readFile(join(base, 'project.json'), 'utf8')); }
    catch (error) { fail(`project.json unreadable: ${(error as Error).message}`); continue; }
    const parsed = projectSchema.safeParse(raw);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) fail(`project.json ${issue.path.join('.') || '(root)'}: ${issue.message}`);
      continue;
    }
    const project = parsed.data;
    if (project.id !== dir) fail(`id "${project.id}" must equal the directory name`);
    // INVARIANT: a licence path points at something inside the project, and a lineage id names a catalogue project,
    // so a wrong licence or lineage claim cannot pass validation.
    for (const license of project.licenses) {
      if (!license.path) continue;
      const problem = await containment(base, license.path);
      if (problem === 'missing') fail(`licenses: path "${license.path}" does not exist inside projects/<id>/`);
      else if (problem === 'outside') fail(`licenses: path "${license.path}" resolves outside projects/<id>/`);
    }
    for (const parent of project.derivedFrom ?? []) if (parent.id) lineage.push([dir, parent.id]);
    for (const file of project.files ?? []) {
      const info = await fileInfo(join(base, file.path));
      if (!info) { fail(`files: ${file.path} is missing`); continue; }
      if (info.size > maxFileBytes) fail(`files: ${file.path} is ${info.size} bytes, above the ${maxFileBytes}-byte limit`);
      if (info.sha256 !== file.sha256) fail(`files: ${file.path} sha256 is ${info.sha256}, not ${file.sha256}`);
    }
    const photos: Array<[string, Photo]> = [];
    if (project.photo) photos.push(['photo', project.photo]);
    project.gallery?.forEach((photo, i) => photos.push([`gallery.${i}`, photo]));
    for (const [label, photo] of photos) await checkPhoto(base, label, photo, fail);
    if (readmeStages.has(project.stage)) {
      for (const lang of ['hu', 'en']) if (!(await nonEmpty(join(base, `README.${lang}.md`)))) fail(`README.${lang}.md is required for stage ${project.stage}`);
    }
    await checkBom(base, fail);
    await checkBuilds(base, fail);
    projects.push(project);
  }
  if (new Set(projects.map(p => p.id)).size !== projects.length) errors.push('duplicate project ids');
  for (const [dir, id] of lineage) if (!dirs.includes(id)) errors.push(`${dir}: derivedFrom: id "${id}" is not a catalogue project`);
  return { projects, errors };
}

async function fileInfo(path: string): Promise<{ size: number; sha256: string } | undefined> {
  try {
    const info = await stat(path);
    if (!info.isFile()) return undefined;
    const sha256 = createHash('sha256').update(await readFile(path)).digest('hex');
    return { size: info.size, sha256 };
  } catch { return undefined; }
}

async function nonEmpty(path: string): Promise<boolean> {
  try { return (await readFile(path, 'utf8')).trim().length > 0; } catch { return false; }
}

async function checkPhoto(base: string, label: string, photo: Photo, fail: Fail): Promise<void> {
  if (!photo.src.endsWith(heroSuffix)) { fail(`${label}: src must end with ${heroSuffix} (the platform derives the ${thumbSuffix} variant name from it)`); return; }
  const hero = await readWebp(join(base, photo.src));
  if (!hero) { fail(`${label}: ${photo.src} is missing or not a WebP file`); return; }
  if (hero.width !== photo.width || hero.height !== photo.height) fail(`${label}: ${photo.src} is ${hero.width}x${hero.height}, project.json says ${photo.width}x${photo.height}`);
  await checkSidecar(base, label, photo.src, fail);
  await checkPhotoMetadata(base, label, photo.src, fail);
  const thumbSrc = photo.src.slice(0, -heroSuffix.length) + thumbSuffix;
  const thumb = await readWebp(join(base, thumbSrc));
  if (!thumb) fail(`${label}: ${thumbSrc} is missing`);
  else if (thumb.width * 2 !== hero.width || thumb.height * 2 !== hero.height) fail(`${label}: ${thumbSrc} is ${thumb.width}x${thumb.height}, expected half of ${hero.width}x${hero.height}`);
  await checkSidecar(base, label, thumbSrc, fail);
  if (thumb) await checkPhotoMetadata(base, label, thumbSrc, fail);
}

// INVARIANT: a served photo carries no EXIF or XMP block (location and device data stay out of the public
// catalogue; npm run photo strips them), so an image added by hand cannot leak them.
async function checkPhotoMetadata(base: string, label: string, src: string, fail: Fail): Promise<void> {
  let found: string | undefined;
  try { found = webpMetadata(await readFile(join(base, src))); } catch { return; }
  if (found) fail(`${label}: ${src} carries ${found}; strip photo metadata (npm run photo)`);
}

// Walks the RIFF chunks and the VP8X flags; names the first metadata it finds.
export function webpMetadata(buf: Uint8Array): string | undefined {
  const view = Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);
  if (view.length < 12 || view.toString('ascii', 0, 4) !== 'RIFF' || view.toString('ascii', 8, 12) !== 'WEBP') return undefined;
  for (let pos = 12; pos + 8 <= view.length;) {
    const id = view.toString('ascii', pos, pos + 4);
    const size = view.readUInt32LE(pos + 4);
    if (id === 'EXIF' || id === 'XMP ') return `an ${id.trim()} chunk`;
    if (id === 'VP8X' && pos + 9 <= view.length) {
      if (view[pos + 8] & 0x08) return 'the EXIF flag';
      if (view[pos + 8] & 0x04) return 'the XMP flag';
    }
    pos += 8 + size + (size & 1);
  }
  return undefined;
}

// Each served photo needs a <file>.json sidecar saying where the photo came from (npm run photo writes it).
async function checkSidecar(base: string, label: string, src: string, fail: Fail): Promise<void> {
  const sidecar = `${src}.json`;
  let raw: string;
  try { raw = await readFile(join(base, sidecar), 'utf8'); }
  catch { fail(`${label}: ${sidecar} is missing`); return; }
  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch (error) { fail(`${label}: ${sidecar} is not valid JSON: ${(error as Error).message}`); return; }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) { fail(`${label}: ${sidecar} must be a JSON object`); return; }
  const provenance = (parsed as { provenance?: unknown }).provenance;
  if (typeof provenance !== 'string' || !provenance.trim()) fail(`${label}: ${sidecar} must contain a non-empty "provenance" string`);
}

async function readWebp(path: string): Promise<{ width: number; height: number } | undefined> {
  try { return webpDimensions(await readFile(path)); } catch { return undefined; }
}

// RIFF/WEBP header parser for the three container variants; no image library needed.
export function webpDimensions(buf: Uint8Array): { width: number; height: number } | undefined {
  const view = Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);
  if (view.length < 30 || view.toString('ascii', 0, 4) !== 'RIFF' || view.toString('ascii', 8, 12) !== 'WEBP') return undefined;
  const chunk = view.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    if (view[23] !== 0x9d || view[24] !== 0x01 || view[25] !== 0x2a) return undefined;
    return { width: view.readUInt16LE(26) & 0x3fff, height: view.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    if (view[20] !== 0x2f) return undefined;
    const b0 = view[21], b1 = view[22], b2 = view[23], b3 = view[24];
    return { width: 1 + (((b1 & 0x3f) << 8) | b0), height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)) };
  }
  if (chunk === 'VP8X') return { width: 1 + view.readUIntLE(24, 3), height: 1 + view.readUIntLE(27, 3) };
  return undefined;
}

async function checkBom(base: string, fail: Fail): Promise<void> {
  let text: string;
  try { text = await readFile(join(base, 'bom.csv'), 'utf8'); } catch { return; }
  let records: string[][];
  let goodRows = 0;
  try {
    records = parse(text, {
      bom: true, // Excel's "CSV UTF-8" starts with a byte order mark
      record_delimiter: ['\r\n', '\n', '\r'], // '\r' alone: Excel's "CSV (Macintosh)"
      skip_empty_lines: true,
      relax_column_count: true,
      on_record: (cells: string[]) => {
        if (cells.length === 1 && !cells[0].trim()) return null; // a line of spaces
        goodRows++;
        return cells;
      },
    });
  } catch (error) {
    // The parser's own line number is where it stopped, which can be far below an unclosed quote.
    const problem = error as { code?: unknown };
    const code = typeof problem.code === 'string' ? problem.code : 'malformed CSV';
    fail(`bom.csv row ${goodRows + 1}: invalid CSV (${code})`);
    return;
  }
  const columns = bomHeader.split(',').length;
  if (records[0]?.length !== columns || records[0].join(',') !== bomHeader) { fail(`bom.csv: header must be "${bomHeader}"`); return; }
  for (const [i, cells] of records.slice(1).entries()) {
    const row = i + 2;
    if (cells.some(cell => /[\r\n]/.test(cell))) {
      fail(`bom.csv row ${row}: fields must not contain line breaks`);
      continue;
    }
    if (cells.length !== columns) { fail(`bom.csv row ${row}: ${cells.length} columns, expected ${columns}`); continue; }
    const [ref, qty, itemHu, itemEn, source] = cells;
    if (!ref.trim() || !qty.trim() || !itemHu.trim() || !itemEn.trim()) fail(`bom.csv row ${row}: ref, qty, item_hu and item_en are required`);
    await checkBomSource(base, row, source, fail);
  }
}

// A non-empty source is either an https:// URL or a relative path to a file or directory inside projects/<id>/.
// Containment is checked on the resolved real path, so a symlink cannot point the source outside the project.
async function checkBomSource(base: string, row: number, source: string, fail: Fail): Promise<void> {
  const value = source.trim();
  if (!value || value.startsWith('https://')) return;
  if (value.startsWith('/')) { fail(`bom.csv row ${row}: source "${value}" must be a path relative to projects/<id>/`); return; }
  if (value.split('/').includes('..')) { fail(`bom.csv row ${row}: source "${value}" must not contain ".."`); return; }
  const problem = await containment(base, value);
  if (problem === 'missing') fail(`bom.csv row ${row}: source "${value}" does not exist inside projects/<id>/`);
  else if (problem === 'outside') fail(`bom.csv row ${row}: source "${value}" resolves outside projects/<id>/`);
}

async function containment(base: string, value: string): Promise<'missing' | 'outside' | undefined> {
  let target: string;
  try { target = await realpath(join(base, value)); }
  catch { return 'missing'; }
  const realBase = await realpath(base);
  return target !== realBase && !target.startsWith(realBase + sep) ? 'outside' : undefined;
}

async function checkBuilds(base: string, fail: Fail): Promise<void> {
  let names: string[];
  try { names = (await readdir(join(base, 'builds'))).filter(name => name.endsWith('.json')).sort(); } catch { return; }
  for (const name of names) {
    const match = buildFilePattern.exec(name);
    if (!match) { fail(`builds/${name}: file name must be <yyyy-mm-dd>-<slug>.json`); continue; }
    let raw: unknown;
    try { raw = JSON.parse(await readFile(join(base, 'builds', name), 'utf8')); }
    catch (error) { fail(`builds/${name}: unreadable: ${(error as Error).message}`); continue; }
    const parsed = buildSchema.safeParse(raw);
    if (!parsed.success) { for (const issue of parsed.error.issues) fail(`builds/${name} ${issue.path.join('.') || '(root)'}: ${issue.message}`); continue; }
    if (parsed.data.date !== match[1]) fail(`builds/${name}: date ${parsed.data.date} does not match the file name`);
    if (parsed.data.photo) await checkPhoto(base, `builds/${name} photo`, parsed.data.photo, fail);
  }
}
