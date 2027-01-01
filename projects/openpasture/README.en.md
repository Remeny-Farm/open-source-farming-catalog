# openpasture and OpenCollar: open virtual fencing

A virtual fence keeps cattle inside a boundary drawn on a map, with a collar instead of wire. [openpasture](https://openpasture.dev) is building both halves in the open:

- **openpasture**, the software: a map of paddocks and the herd, grazing records, and a proposal for the next move. You approve each move, or let moves apply on a timer or at once. It runs on your own machine: a macOS app, or a server on Linux or macOS. There is no Windows version.
- **OpenCollar**, the collar: case, electronics, firmware and a published protocol that other software can use too.

This is a third-party project, started and maintained by Cody Menefee. This entry describes its published state on 2027-01-01 and links to it; no file is copied here. The project moves fast, so check its [build log](https://openpasture.dev/notes) for the current state.

## State

- **Prototype.** No working collar has been built. Do not put one on an animal.
- The hard case parts of the first research collar and the pods of the second are printed, but no case is assembled. The soak, drop and freeze tests are still to do. The carrier board has not been ordered or tested.
- The battery and its charging are not approved for the collar, and the strap has no breakaway.
- The five research collars being built now are meant to track cattle inside an existing fence. They give no sound, vibration or shock.
- The software has only run with simulated collars, not with animals.

## Where to find it

| Purpose | Link |
|---|---|
| Software: source code and downloads | [open-pasture/openpasture](https://github.com/open-pasture/openpasture) |
| Collar: CAD, electronics, firmware, protocol | [open-pasture/opencollar](https://github.com/open-pasture/opencollar) |
| Parts list with prices | [openpasture.dev/collar/build](https://openpasture.dev/collar/build) |
| Open jobs | [openpasture.dev/involved](https://openpasture.dev/involved) |

## What you can do today

1. Try the software with a simulated herd. The [download page](https://openpasture.dev/download) gives the steps; you need no collar.
2. Print one corner of the collar case and report whether it closes. You need an enclosed 3D printer vented outdoors, because ASA gives off fumes, plus under 18 g of ASA, an M3 × 16 screw, a thin M3 square nut and about an hour. The [jobs page](https://openpasture.dev/involved) links the files.
3. Keep any collar you build on the bench. The project prices the parts for one prototype at about $620 (December 2026, before shipping and tax).

## Licence

- Software: AGPL-3.0; its protocol and geometry libraries are Apache-2.0.
- Collar firmware, scripts and protocol: Apache-2.0.
- Collar hardware and CAD: CERN-OHL-W-2.0.
- Collar documentation, photos and renders: CC BY 4.0.
- The names openpasture and OpenCollar and the logo are not covered by these licences.
- This description: CC BY-SA 4.0.
