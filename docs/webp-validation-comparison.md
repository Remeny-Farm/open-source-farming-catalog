# WebP dimension validation: local parser and sharp

The catalogue validator reads WebP container headers to check the advertised
dimensions. This comparison checks that reader against the repository's locked
`sharp` version without adding `sharp` to the validator's runtime imports.

## Method

The fixtures were encoded with `sharp` 0.35.5 on Node.js 24.24.0. Each valid
fixture was checked three ways: the catalogue's `webpDimensions` reader,
`sharp().metadata()`, and a complete `sharp().raw().toBuffer()` decode. The
last check matters because readable metadata alone does not prove that an image
can be decoded.

## Results

| Input | Local reader | `sharp().metadata()` | Full pixel decode |
| --- | --- | --- | --- |
| VP8 lossy, 13×7 | 13×7 | WebP, 13×7 | 273 bytes, 3 channels |
| VP8L lossless, 13×7 | 13×7 | WebP, 13×7 | 273 bytes, 3 channels |
| VP8X with alpha, 13×7 | 13×7 | WebP, 13×7 | 364 bytes, 4 channels |
| Non-WebP bytes named `.webp` | rejected | rejected | not attempted |
| Truncated RIFF/WEBP header | rejected | rejected | not attempted |

The fixtures and assertions are in `tests/webp-sharp-comparison.test.ts` and
`tests/validate.test.ts`.

## Decision

Keep the current header reader. It returned the same dimensions for all three
valid variants and rejected both invalid inputs. The validator continues to
require WebP bytes, not just a `.webp` filename. `sharp` remains a development
dependency used by the image generator and this comparison; the validator does
not need its native runtime bindings to inspect dimensions.

The full-decode check is evidence about these generated fixtures only. The
validator still does not claim that a header read proves every catalogue image
can be fully decoded.
