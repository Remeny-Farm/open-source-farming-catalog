import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, rm, mkdir, writeFile, symlink } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { validateCatalog, webpDimensions, webpMetadata, bomHeader } from '../scripts/lib/validate-catalog.ts';

function makeVp8(w: number, h: number): Buffer {
  const b = Buffer.alloc(34);
  b.write('RIFF', 0); b.writeUInt32LE(26, 4); b.write('WEBP', 8); b.write('VP8 ', 12);
  b.set([0, 0, 0, 0x9d, 0x01, 0x2a], 20);
  b.writeUInt16LE(w, 26); b.writeUInt16LE(h, 28);
  return b;
}

function makeVp8l(w: number, h: number): Buffer {
  const b = Buffer.alloc(32);
  b.write('RIFF', 0); b.write('WEBP', 8); b.write('VP8L', 12);
  b[20] = 0x2f;
  b.writeUInt32LE((w - 1) | ((h - 1) << 14), 21);
  return b;
}

function makeVp8x(w: number, h: number): Buffer {
  const b = Buffer.alloc(32);
  b.write('RIFF', 0); b.write('WEBP', 8); b.write('VP8X', 12);
  b.writeUIntLE(w - 1, 24, 3);
  b.writeUIntLE(h - 1, 27, 3);
  return b;
}

const latchBytes = Buffer.from('solid latch\nendsolid latch\n');
const latchSha = createHash('sha256').update(latchBytes).digest('hex');

function sidecar(): string {
  return `${JSON.stringify({ provenance: 'Photo supplied by Tester, 2026-10-21; cropped 4:3 and re-encoded, metadata stripped.', createdAt: '2026-10-21T00:00:00.000Z' })}\n`;
}

function baseProject(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: 2,
    id: 'sample-latch',
    title: { hu: 'Példa retesz', en: 'Sample latch' },
    description: { hu: 'Leírás.', en: 'Description.' },
    category: 'mechanical',
    stage: 'prototype',
    version: '0.1.0',
    topics: ['poultry'],
    requires: ['3d-printer'],
    maintainers: [{ name: 'Tester' }],
    licenses: [{ identifier: 'CC-BY-SA-4.0' }],
    files: [{ path: 'export/latch.stl', sha256: latchSha, role: 'export' }],
    limitations: { hu: 'Csak teszt.', en: 'Test only.' },
    ...overrides,
  };
}

async function withCatalog(fn: (root: string) => Promise<void>) {
  const root = await mkdtemp(join(tmpdir(), 'catalog-'));
  await mkdir(join(root, 'projects'), { recursive: true });
  try {
    await fn(root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

async function setupProject(root: string, id = 'sample-latch', json: unknown = baseProject()) {
  const dir = join(root, 'projects', id);
  await mkdir(join(dir, 'export'), { recursive: true });
  await writeFile(join(dir, 'export', 'latch.stl'), latchBytes);
  if (json !== null) await writeFile(join(dir, 'project.json'), typeof json === 'string' ? json : JSON.stringify(json));
  return dir;
}

test('webpDimensions parses lossy VP8 buffer', () => {
  assert.deepEqual(webpDimensions(makeVp8(1200, 900)), { width: 1200, height: 900 });
});

test('webpDimensions parses lossless VP8L buffer', () => {
  assert.deepEqual(webpDimensions(makeVp8l(800, 600)), { width: 800, height: 600 });
});

test('webpDimensions parses extended VP8X buffer', () => {
  assert.deepEqual(webpDimensions(makeVp8x(1920, 1080)), { width: 1920, height: 1080 });
});

test('webpDimensions returns undefined for invalid buffers', () => {
  assert.equal(webpDimensions(Buffer.alloc(20)), undefined);
  assert.equal(webpDimensions(Buffer.from('RIFF1234NOTWVP8 ')), undefined);
  const badSig = makeVp8(100, 100); badSig[23] = 0x00;
  assert.equal(webpDimensions(badSig), undefined);
  const badVp8l = makeVp8l(100, 100); badVp8l[20] = 0x00;
  assert.equal(webpDimensions(badVp8l), undefined);
});

test('validateCatalog rejects non-WebP and truncated data with a .webp extension', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  await mkdir(join(dir, 'photos'), { recursive: true });

  for (const invalid of [
    Buffer.from('not a WebP image'),
    Buffer.from('RIFF\x1a\x00\x00\x00WEBPVP8X'),
  ]) {
    await writeFile(join(dir, 'photos', 'latch-1200.webp'), invalid);
    const { errors } = await validateCatalog(root);
    assert.ok(
      errors.some(error => error.includes('latch-1200.webp is missing or not a WebP file')),
      errors.join('\n'),
    );
  }
}));

test('validateCatalog succeeds on a valid project', () => withCatalog(async root => {
  await setupProject(root);
  const { projects, errors } = await validateCatalog(root);
  assert.equal(errors.length, 0);
  assert.equal(projects.length, 1);
  assert.equal(projects[0].id, 'sample-latch');
}));

test('validateCatalog detects unreadable project.json', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', '{ invalid json ');
  const { errors } = await validateCatalog(root);
  assert.ok(errors.some(e => e.includes('project.json unreadable')));
}));

test('validateCatalog detects schema violations in project.json', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', baseProject({ category: 'invalid-category' }));
  const { errors } = await validateCatalog(root);
  assert.ok(errors.some(e => e.includes('project.json category:')));
}));

test('validateCatalog checks id equals directory name', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', baseProject({ id: 'wrong-id' }));
  const { errors } = await validateCatalog(root);
  assert.ok(errors.some(e => e.includes('must equal the directory name')));
}));

test('validateCatalog checks files[] existence and sha256 mismatch', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', baseProject({
    files: [
      { path: 'export/missing.stl', sha256: latchSha, role: 'export' },
      { path: 'export/latch.stl', sha256: '0'.repeat(64), role: 'export' },
    ],
  }));
  const { errors } = await validateCatalog(root);
  assert.ok(errors.some(e => e.includes('export/missing.stl is missing')));
  assert.ok(errors.some(e => e.includes('export/latch.stl sha256 is')));
}));

test('validateCatalog checks photo suffix, missing file, and dimensions', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('src must end with')));

  await writeFile(join(dir, 'project.json'), JSON.stringify(baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  })));
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('is missing or not a WebP file')));

  await mkdir(join(dir, 'photos'), { recursive: true });
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), makeVp8(1000, 900));
  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), sidecar());
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('project.json says')));
}));

test('validateCatalog checks thumbnail sibling existence and half dimensions', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  await mkdir(join(dir, 'photos'), { recursive: true });
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), makeVp8(1200, 900));
  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), sidecar());
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('photos/latch-600.webp is missing')));

  await writeFile(join(dir, 'photos', 'latch-600.webp'), makeVp8(500, 450));
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('expected half of')));

  await writeFile(join(dir, 'photos', 'latch-600.webp'), makeVp8(600, 450));
  await writeFile(join(dir, 'photos', 'latch-600.webp.json'), sidecar());
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('validateCatalog requires provenance sidecars next to photo and thumbnail', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  await mkdir(join(dir, 'photos'), { recursive: true });
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), makeVp8(1200, 900));
  await writeFile(join(dir, 'photos', 'latch-600.webp'), makeVp8(600, 450));
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('photos/latch-1200.webp.json is missing')));
  assert.ok(res.errors.some(e => e.includes('photos/latch-600.webp.json is missing')));

  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), JSON.stringify({ createdAt: '2026-10-21T00:00:00.000Z' }));
  await writeFile(join(dir, 'photos', 'latch-600.webp.json'), 'not json');
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('photos/latch-1200.webp.json must contain a non-empty "provenance" string')));
  assert.ok(res.errors.some(e => e.includes('photos/latch-600.webp.json is not valid JSON')));

  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), sidecar());
  await writeFile(join(dir, 'photos', 'latch-600.webp.json'), sidecar());
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('validateCatalog records a sidecar that is not a JSON object instead of throwing', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  await mkdir(join(dir, 'photos'), { recursive: true });
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), makeVp8(1200, 900));
  await writeFile(join(dir, 'photos', 'latch-600.webp'), makeVp8(600, 450));
  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), 'null');
  await writeFile(join(dir, 'photos', 'latch-600.webp.json'), '["provenance"]');
  const res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('photos/latch-1200.webp.json must be a JSON object')));
  assert.ok(res.errors.some(e => e.includes('photos/latch-600.webp.json must be a JSON object')));
  assert.equal(res.projects.length, 1);
}));

test('validateCatalog requires hu and en READMEs for built stage', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({ stage: 'built' }));
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('README.hu.md is required for stage built')));
  assert.ok(res.errors.some(e => e.includes('README.en.md is required for stage built')));

  await writeFile(join(dir, 'README.hu.md'), 'Leírás');
  await writeFile(join(dir, 'README.en.md'), '   ');
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('README.en.md is required for stage built')));
  assert.ok(!res.errors.some(e => e.includes('README.hu.md')));

  await writeFile(join(dir, 'README.en.md'), 'Description');
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('validateCatalog validates bom.csv header, columns, and required fields', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(join(dir, 'bom.csv'), 'bad,header\n');
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('header must be')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,export/latch.stl\n`);
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('columns, expected 6')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\n,1,hu,en,export/latch.stl,note\n`);
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('ref, qty, item_hu and item_en are required')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,export/latch.stl,note\n`);
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('validateCatalog parses quoted commas, doubled quotes, and blank lines in bom.csv', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(
    join(dir, 'bom.csv'),
    `${bomHeader}\n\nr1,1,hu,"gear, hand-operated",https://example.com/part,"has ""quote"""\n\n`,
  );
  let res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,"gear, ""small"".stl",note\n`);
  res = await validateCatalog(root);
  assert.deepEqual(res.errors, ['sample-latch: bom.csv row 2: source "gear, "small".stl" does not exist inside projects/<id>/']);
}));

test('validateCatalog accepts a byte order mark, mixed line endings, and lines of spaces in bom.csv', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(join(dir, 'bom.csv'), `\uFEFF${bomHeader}\nr1,1,hu,en,,note\r\n   \r\nr2,1,hu,en,,note\n  \n`);
  let res = await validateCatalog(root);
  assert.deepEqual(res.errors, []);

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\r\n   \nr1,1,hu,en,,note\n,,,,,\n`);
  res = await validateCatalog(root);
  assert.deepEqual(res.errors, ['sample-latch: bom.csv row 3: ref, qty, item_hu and item_en are required']);

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\rr1,1,hu,en,,note\r,,,,,\r`);
  res = await validateCatalog(root);
  assert.deepEqual(res.errors, ['sample-latch: bom.csv row 3: ref, qty, item_hu and item_en are required']);
}));

test('validateCatalog rejects a bom.csv header with merged cells', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(join(dir, 'bom.csv'), `${bomHeader.replace('ref,qty', '"ref,qty"')}\nr1,1,hu,en,,note\n`);
  const res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('header must be')));
}));

test('validateCatalog rejects unterminated CSV quotes with a sanitized location', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\n   \nr1,1,hu,en,,note\nr2,1,hu,"unfinished,en,,note\nr3,1,hu,en,,note\nr4,1,hu,en,,note\n`);
  const res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('bom.csv row 3: invalid CSV (CSV_QUOTE_NOT_CLOSED)')));
  assert.ok(!res.errors.some(e => e.includes('unfinished')));
}));

test('validateCatalog treats a quoted newline as one row and rejects the single-line field', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(
    join(dir, 'bom.csv'),
    `${bomHeader}\nr1,1,hu,"first line\nsecond line",https://example.com/part,note\nr2,1,hu,en,https://example.com/part,note\n`,
  );
  const res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('bom.csv row 2: fields must not contain line breaks')));
  assert.ok(!res.errors.some(e => e.includes('bom.csv row 3:')));
}));

test('validateCatalog checks bom.csv source paths', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,export/missing.stl,note\n`);
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('source "export/missing.stl" does not exist inside projects/<id>/')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,../../etc/passwd,note\n`);
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('must not contain ".."')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,https://example.com/part,note\n`);
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('validateCatalog rejects a bom.csv source that a symlink resolves outside the project', () => withCatalog(async root => {
  const dir = await setupProject(root);
  await mkdir(join(root, 'outside'), { recursive: true });
  await writeFile(join(root, 'outside', 'README.en.md'), 'Elsewhere');
  await symlink(join('..', '..', 'outside'), join(dir, 'linked'));
  await symlink('export', join(dir, 'alias'));
  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,linked/README.en.md,note\nr2,1,hu,en,linked,note\n`);
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('row 2: source "linked/README.en.md" resolves outside projects/<id>/')));
  assert.ok(res.errors.some(e => e.includes('row 3: source "linked" resolves outside projects/<id>/')));

  await writeFile(join(dir, 'bom.csv'), `${bomHeader}\nr1,1,hu,en,alias/latch.stl,note\nr2,1,hu,en,linked/missing.md,note\n`);
  res = await validateCatalog(root);
  assert.deepEqual(res.errors, ['sample-latch: bom.csv row 3: source "linked/missing.md" does not exist inside projects/<id>/']);
}));

test('validateCatalog validates build reports filename, schema, and date match', () => withCatalog(async root => {
  const dir = await setupProject(root);
  const buildsDir = join(dir, 'builds');
  await mkdir(buildsDir, { recursive: true });

  await writeFile(join(buildsDir, 'badname.json'), '{}');
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('file name must be')));
  await rm(join(buildsDir, 'badname.json'));

  const validBuild = { schemaVersion: 1, date: '2026-05-01', builder: { name: 'Builder' }, notes: { en: 'Built fine' } };
  await writeFile(join(buildsDir, '2026-05-01-build.json'), JSON.stringify({ ...validBuild, schemaVersion: 2 }));
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('builds/2026-05-01-build.json schemaVersion:')));

  await writeFile(join(buildsDir, '2026-05-01-build.json'), JSON.stringify({ ...validBuild, date: '2026-05-02' }));
  res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('does not match the file name')));

  await writeFile(join(buildsDir, '2026-05-01-build.json'), JSON.stringify(validBuild));
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0);
}));

test('webpMetadata finds EXIF and XMP chunks and VP8X flags, and passes clean files', () => {
  assert.equal(webpMetadata(makeVp8(100, 100)), undefined);
  assert.equal(webpMetadata(makeVp8x(100, 100)), undefined);
  const exifFlag = makeVp8x(100, 100); exifFlag[20] = 0x08;
  assert.equal(webpMetadata(exifFlag), 'the EXIF flag');
  const xmpFlag = makeVp8x(100, 100); xmpFlag[20] = 0x04;
  assert.equal(webpMetadata(xmpFlag), 'the XMP flag');
  for (const [id, name] of [['EXIF', 'an EXIF chunk'], ['XMP ', 'an XMP chunk']]) {
    const head = makeVp8(100, 100); head.writeUInt32LE(14, 16); // VP8 chunk of 14 bytes (34 - 20), then the metadata chunk
    const extra = Buffer.alloc(12); extra.write(id, 0); extra.writeUInt32LE(4, 4);
    assert.equal(webpMetadata(Buffer.concat([head, extra])), name);
  }
});

test('validateCatalog rejects a photo that carries EXIF metadata', () => withCatalog(async root => {
  const dir = await setupProject(root, 'sample-latch', baseProject({
    photo: { src: 'photos/latch-1200.webp', width: 1200, height: 900, alt: { hu: 'A', en: 'A' } },
  }));
  await mkdir(join(dir, 'photos'), { recursive: true });
  const hero = makeVp8x(1200, 900); hero[20] = 0x08;
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), hero);
  await writeFile(join(dir, 'photos', 'latch-600.webp'), makeVp8(600, 450));
  await writeFile(join(dir, 'photos', 'latch-1200.webp.json'), sidecar());
  await writeFile(join(dir, 'photos', 'latch-600.webp.json'), sidecar());
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('photos/latch-1200.webp carries the EXIF flag')), res.errors.join('\n'));
  await writeFile(join(dir, 'photos', 'latch-1200.webp'), makeVp8x(1200, 900));
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0, res.errors.join('\n'));
}));

test('validateCatalog checks that a licence path exists inside the project', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', baseProject({ licenses: [{ path: 'LICENSE-missing', identifier: 'MIT' }, { identifier: 'CC-BY-SA-4.0' }] }));
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('licenses: path "LICENSE-missing" does not exist')), res.errors.join('\n'));
  await rm(join(root, 'projects'), { recursive: true });
  await mkdir(join(root, 'projects'));
  await setupProject(root, 'sample-latch', baseProject({ licenses: [{ path: 'export', identifier: 'MIT' }, { identifier: 'CC-BY-SA-4.0' }] }));
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0, res.errors.join('\n'));
}));

test('validateCatalog checks that derivedFrom ids name catalogue projects', () => withCatalog(async root => {
  await setupProject(root, 'sample-latch', baseProject({ derivedFrom: [{ id: 'no-such-project' }, { url: 'https://example.com/upstream' }] }));
  let res = await validateCatalog(root);
  assert.ok(res.errors.some(e => e.includes('derivedFrom: id "no-such-project" is not a catalogue project')), res.errors.join('\n'));
  await setupProject(root, 'other-latch', baseProject({ id: 'other-latch', derivedFrom: [{ id: 'sample-latch' }] }));
  await writeFile(join(root, 'projects', 'sample-latch', 'project.json'), JSON.stringify(baseProject()));
  res = await validateCatalog(root);
  assert.equal(res.errors.length, 0, res.errors.join('\n'));
}));
