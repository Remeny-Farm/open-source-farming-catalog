<div align="center">

# Open Source Farming

**Farm tools you can build yourself: real photos, downloadable files, and a straight answer about what is not proven yet.**

[Browse the designs](https://opensource.mootopia.wtf) · [Share your design](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=new-design.yml) · [Ask a question](https://github.com/Remeny-Farm/open-source-farming-catalog/discussions) · [Magyarul](README.hu.md)

[![Validate catalogue](https://github.com/Remeny-Farm/open-source-farming-catalog/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/Remeny-Farm/open-source-farming-catalog/actions/workflows/validate.yml) [![Content: CC BY-SA 4.0](https://img.shields.io/badge/content-CC%20BY--SA%204.0-2f6f4e)](LICENSE) [![MIT](https://img.shields.io/badge/scripts-MIT-2f6f4e)](LICENSE-MIT)

<img src="projects/diy-rtk-gnss-survey-pole/photos/diy-rtk-gnss-survey-pole-1200.webp" width="680" alt="The maintainer holds the roughly 2 m wooden pole upright on a dry, hilly pasture; the antenna is at the top, the phone and the receiver box halfway down.">

<sub>An RTK survey pole Levente Plicher put together for a thesis, for about €250. The build guide is <a href="projects/diy-rtk-gnss-survey-pole/README.en.md">in this catalogue</a>.</sub>

</div>

Good farm tools are often built once, in one yard, and never written down. This catalogue writes them down. You get the files, the parts list, photos of the real object and the limits its maker knows about, so you can decide whether it is worth building before you buy a single part.

## Designs you can build

| Design | What you get |
|---|---|
| <img src="projects/diy-rtk-gnss-survey-pole/photos/diy-rtk-gnss-survey-pole-600.webp" width="300" alt="The maintainer holds the roughly 2 m wooden pole upright on a dry, hilly pasture; the antenna is at the top, the phone and the receiver box halfway down."> | **[DIY RTK GNSS survey pole](projects/diy-rtk-gnss-survey-pole/README.en.md)**<br>Record points in the field with RTK corrections, without your own base station. About €250 in parts, phone not included.<br><br>`field-tested` One field day, five control points. Not checked against a known benchmark. Keep it away from power lines.<br><br>You need: simpleRTK2B kit, wooden pole, Android phone with mobile data, and a Windows PC if the receiver firmware is old |
| <img src="projects/holyiot-25008-enclosure/photos/holyiot-25008-enclosure-600.webp" width="300" alt="The open enclosure: the blue Holyiot 25008 board in the black base, the clear cap beside it, on a wooden table."> | **[Hen tag enclosure for the Holyiot 25008](projects/holyiot-25008-enclosure/README.en.md)**<br>A twist-lock case for a Bluetooth sensor and a coin cell, designed for laying hens. Parametric CAD you can change.<br><br>`built` Parts printed and fitted. The sealed assembly, water resistance and harness tabs are untested, and no hen has worn one. Never print it in conductive or carbon-fibre filament.<br><br>You need: 3D printer, PETG, Holyiot 25008 module, CR2032 cell, O-ring, elastic harness |
| <img src="projects/tin-can-cigarette-butt-collector/photos/tin-can-cigarette-butt-collector-600.webp" width="300" alt="The collector on a rusty tin can, with the black printed lid and cigarette symbol, mounted on a wooden post outdoors."> | **[Tin can cigarette butt collector](projects/tin-can-cigarette-butt-collector/README.en.md)**<br>A printed lid turns an empty can into an outdoor butt bin. Butts land in metal, not plastic.<br><br>`field-tested` In outdoor use at Remény Farm. The lid is flammable, so put butts out first. Wear has not been measured.<br><br>You need: 3D printer, a tin can that fits (tried on one can only) |
| Software, no photo | **[Keyline design skills for coding agents](projects/permaculture-skills/README.en.md)**<br>Turn the outline of your land and a detailed terrain model into measured keyline row plans, with a map and files for GPS and GIS.<br><br>`prototype` Experimental. No field stake-out is documented. Check every level on site before you dig or plant.<br><br>You need: a Linux or macOS computer, a coding agent, and a terrain model with cells of 1 m or finer |

## Still in development

Not ready to build as a working tool, but you can follow it, try it or help.

| Project | What it will be |
|---|---|
| **[openpasture and OpenCollar](projects/openpasture/README.en.md)**<br>by [openpasture.dev](https://openpasture.dev) | Open virtual fencing for rotational grazing: software that proposes the next move, and a collar with open hardware.<br><br>`prototype` No working collar exists yet, so never put one on an animal. The software has only run with simulated collars.<br><br>Today you can: try the software with a simulated herd, or test-print one corner of the collar case in ASA (enclosed printer, vented outdoors) |

## Why you can trust a page here

- **You see the limits first.** Every design states its stage (`concept`, `prototype`, `built`, `field-tested`) and what has not been tested. Nothing is embellished.
- **The photo shows the real thing.** No stock photos and no generated images.
- **The files are checked.** Each listed file has a sha256 checksum, and an automated check runs on every pull request.
- **The licence is explicit.** You know what you may copy, change and share, file by file.
- **It speaks two languages.** Every design is described in English and Hungarian.

## Take part

| You want to | Start here |
|---|---|
| Build something | Pick a design above, read its limitations, then open its `bom.csv` and files. |
| Share a tool you made | Open a [new design issue](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=new-design.yml). Bring your files, a photo, the licence and the known limits, in one language. You write no JSON; the reviewer prepares the pull request. If you know git, [send the pull request yourself](SUBMITTING.md). |
| Tell us how your build went | File a [build report](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=build-report.yml). Failures are as useful as successes. |
| Correct or improve a design | Open a [fix issue](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=fix-design.yml) or send a pull request. |
| Use the data in your own app | Read the JSON at [`/api/v1/projects.json`](https://opensource.mootopia.wtf/api/v1/projects.json) and its [schema](https://opensource.mootopia.wtf/api/v1/project.schema.json). |

Three jobs would help the current designs most:

- Measure the RTK pole against a benchmark with known coordinates.
- Test the O-ring seal of the hen tag enclosure on the bench, not on a hen.
- Draw an editable CAD version of the tin can lid, which exists only as an STL today.

A GitHub account is required; there is no e-mail or web-form intake. Every entry is reviewed by the maintainer before it is merged and published. [CONTRIBUTING.md](CONTRIBUTING.md) explains the process for people, [SUBMITTING.md](SUBMITTING.md) holds the exact contract for agents and scripts, and agents maintaining this repository start at [AGENTS.md](AGENTS.md).

If you know someone who would build one of these, send them the link. A star helps other growers find the catalogue.

## Layout

This repository feeds [opensource.mootopia.wtf](https://opensource.mootopia.wtf) (English) and [opensource.remeny.farm](https://opensource.remeny.farm) (Hungarian). The website builds from a pinned commit of this repository (a git submodule) that an automated pull request in the website's repository moves forward; a change merged here goes live only after that pull request is merged. Its API is derived from the same files.

<details>
<summary>Directory tree</summary>

```
schema/project.ts            project contract (Zod), schema version 2
schema/build.ts              "I built this" report contract
schema/README.md             schema public API and import rules (the website re-exports project.ts)
projects/<id>/
  project.json               metadata: title, description, stage, topics, licences, files, links, photo, limitations
  README.hu.md, README.en.md what it is, its state, how to build it (required from stage "built")
  bom.csv                    ref,qty,item_hu,item_en,source,notes
  CHANGELOG.md               version history
  source/                    the project's own tree: editable CAD, code, documentation, evidence
  export/                    derived files (STL, STEP, PDF, gerber) for projects without a source tree
  photos/                    <name>-1200.webp, <name>-600.webp and a provenance sidecar for each
  builds/                    <yyyy-mm-dd>-<slug>.json reports from people who built it
scripts/validate.mjs         runs the catalogue checks (exit 1 on any problem)
scripts/lib/validate-catalog.ts  the checks: layout, hashes, photos and sidecars, README, BOM, build reports
scripts/hash.mjs             prints "files" entries with sha256 for project.json
scripts/photo.mjs            derives the photo pair from an original (needs sharp)
scripts/release-check.mjs    checks a "<project-id>/<version>" tag against project.json (release workflow)
tests/                       validator unit tests; Holyiot editor data parity
```

</details>

The website serves the files listed in `project.json` `files` at `/projects/<id>/<path>`, each with its sha256, and also everything in `photos/` except the git-ignored `photos/originals/`. Large binaries stay under 20 MB per file; anything bigger lives on a mirror linked in `links`.

## Checks

```sh
npm ci
npm test          # validator unit tests and the Holyiot editor data parity check
npm run validate  # the whole catalogue
```

Node 22.18 or newer (the scripts import TypeScript directly).

## Releases

The maintainer pushes a tag `<project-id>/<version>` (the `version` in that project's `project.json`). `.github/workflows/release.yml` validates the catalogue and publishes an immutable zip of `projects/<id>/` as a GitHub Release. Contributors and agents do not push tags.

## Licences

- Catalogue metadata, documentation and photos: [CC BY-SA 4.0](LICENSE).
- Scripts and schema in this repository: [MIT](LICENSE-MIT).
- Each project's files carry the licences stated in its `project.json` `licenses`; a licence with a `path` covers that file or directory, one without covers the whole project.

Maintained by [Remény Farm](https://github.com/Remeny-Farm).
