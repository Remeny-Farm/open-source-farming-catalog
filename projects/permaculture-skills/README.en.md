# Keyline design skills for coding agents

[permaculture-skills](https://github.com/godavid/permaculture-skills) is a pair of skills for coding agents (Claude Code, Codex and others that read `SKILL.md`) that help people plan rows on sloping land. The code, its tests and its full documentation live in that repository; this page only describes the entry.

| Skill | What it does |
|---|---|
| `keyline-design` | From the outline of the land to two or three measured keyline row plans, with a map, KML, GPX, GeoPackage and a stake-out table. Needs no keyline knowledge; experts can override every step. |
| `keyline-simulation` | Lets rain fall on finished plans in a computer model and compares how much water soaks in, and how evenly. Runs only when you ask for it. |

## State

- **Prototype, experimental.** The software runs, but no plan staked out on real land is documented.
- Version `2027-01-01` is commit [`bc31798`](https://github.com/godavid/permaculture-skills/commit/bc31798f5c10aefa36ddee67e5686108854823e8). The repository has no releases yet.
- On 1 January 2027 the drawing benchmark was run on the commit before it, [`e0f60b9`](https://github.com/godavid/permaculture-skills/commit/e0f60b9f6da62047033bc4bee41b3e576a83fbb6), without rain. It drew nine plans on three made-up terrains; eight passed every geometry check, and it recommended one plan for each terrain. Made-up terrains are simpler than real land.

## What you need

- A computer with Linux or macOS, a coding agent and [`uv`](https://docs.astral.sh/uv/). The simulation also needs a C++17 compiler.
- The outline of the land as KML, GeoJSON or GeoPackage.
- A bare-earth terrain model with cells of 1 m or finer. The skill downloads one for the Netherlands and for the parts of the United States that have 1 m data. Elsewhere you supply it: an open national survey or your own drone or lidar survey. Coarser data give a sketch of valleys, ridges and possible keypoints, not rows.
- For Hungary the project found only a 5 m national model, so rows need your own survey. The [DIY RTK GNSS survey pole](../diy-rtk-gnss-survey-pole/README.en.md) in this catalogue was used to measure ground control points for a drone survey.

## Using it

1. Install the skills: `npx skills add godavid/permaculture-skills`. The command installs the latest state of the repository, which may be newer than the version described here.
2. Ask your agent, in any language: "Make a keyline plan for my land", and give it the outline.
3. Answer its questions about the use, the widest machine, and what must stay clear.
4. Read the map and its "Check these" list. Red stretches are too steep or lead water towards a valley: do not rip there.
5. Check the levels on site, then try one group of rows first.

## Watch out for

- Check every level on site before you dig or plant. Buried utilities and permits are yours to check.
- The sources behind the method give no controlled measurements of its effect on soil water or yield. Do not expect a promised gain.
- Never use the simulation to size a dam, culvert or spillway, or to judge flood or erosion safety.
- When the skill downloads terrain, the data provider receives the rectangle around the land.

## Licence

The linked skills are MIT. This page is CC BY-SA 4.0. Terrain data keep their own licences.
