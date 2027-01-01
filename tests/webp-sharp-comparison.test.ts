import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { webpDimensions } from '../scripts/lib/validate-catalog.ts';

const width = 13;
const height = 7;

function image(channels: 3 | 4) {
  return {
    create: {
      width,
      height,
      channels,
      background: { r: 12, g: 34, b: 56, alpha: channels === 4 ? 0.5 : 1 },
    },
  };
}

test('header dimensions agree with sharp for fully decoded VP8 variants', async () => {
  const variants = [
    {
      name: 'VP8',
      bytes: await sharp(image(3)).webp({ lossless: false, quality: 80 }).toBuffer(),
      chunk: 'VP8 ',
    },
    {
      name: 'VP8L',
      bytes: await sharp(image(3)).webp({ lossless: true }).toBuffer(),
      chunk: 'VP8L',
    },
    {
      name: 'VP8X',
      bytes: await sharp(image(4)).webp({ lossless: false, quality: 80 }).toBuffer(),
      chunk: 'VP8X',
    },
  ];

  for (const variant of variants) {
    assert.equal(variant.bytes.toString('ascii', 12, 16), variant.chunk, variant.name);
    assert.deepEqual(webpDimensions(variant.bytes), { width, height }, variant.name);

    const metadata = await sharp(variant.bytes).metadata();
    assert.equal(metadata.format, 'webp', variant.name);
    assert.equal(metadata.width, width, variant.name);
    assert.equal(metadata.height, height, variant.name);

    const decoded = await sharp(variant.bytes).raw().toBuffer({ resolveWithObject: true });
    assert.equal(decoded.info.width, width, variant.name);
    assert.equal(decoded.info.height, height, variant.name);
    assert.equal(
      decoded.data.length,
      decoded.info.width * decoded.info.height * decoded.info.channels,
      variant.name,
    );
  }
});

test('header reader and sharp reject non-WebP and truncated inputs', async () => {
  const invalid = [
    Buffer.from('not a WebP image'),
    Buffer.from('RIFF\x1a\x00\x00\x00WEBPVP8X'),
  ];

  for (const bytes of invalid) {
    assert.equal(webpDimensions(bytes), undefined);
    await assert.rejects(sharp(bytes).metadata());
  }
});
