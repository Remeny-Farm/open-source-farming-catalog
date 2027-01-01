# Keyline-tervező skillek kódoló ágensekhez

A [permaculture-skills](https://github.com/godavid/permaculture-skills) két skill kódoló ágenseknek (Claude Code, Codex és mások, amelyek olvassák a `SKILL.md` fájlt). Lejtős területek sorainak megtervezésében segítenek. A kód, a tesztek és a teljes, angol nyelvű dokumentáció abban a repóban van, ez az oldal csak a bejegyzést írja le.

| Skill | Mit csinál |
|---|---|
| `keyline-design` | A terület határvonalából két-három kimért keyline-sortervet készít, térképpel, KML-, GPX- és GeoPackage-fájllal, valamint kitűzési táblázattal. Nem kell hozzá keyline-ismeret, a szakértő viszont minden lépést felülbírálhat. |
| `keyline-simulation` | Számítógépes modellben esőt ejt a kész tervekre, és összeveti, mennyi víz szivárog be, és mennyire egyenletesen. Csak kérésre fut. |

## Állapot

- **Prototípus, kísérleti.** A szoftver működik, de valós területen kitűzött terv nincs dokumentálva.
- A `2027-01-01` verzió a [`bc31798`](https://github.com/godavid/permaculture-skills/commit/bc31798f5c10aefa36ddee67e5686108854823e8) commit. A repónak még nincs kiadása.
- 2027. január 1-jén a rajzoló benchmark az eggyel korábbi commiton, az [`e0f60b9`](https://github.com/godavid/permaculture-skills/commit/e0f60b9f6da62047033bc4bee41b3e576a83fbb6) állapoton futott le, eső nélkül. Három kitalált terepre kilenc tervet rajzolt; nyolc minden geometriai ellenőrzésen átment, és terepenként egy tervet ajánlott. A kitalált terepek egyszerűbbek a valódi területeknél.

## Mi kell hozzá

- Linuxos vagy macOS-es számítógép, egy kódoló ágens és az [`uv`](https://docs.astral.sh/uv/). A szimulációhoz C++17-fordító is kell.
- A terület határvonala KML-, GeoJSON- vagy GeoPackage-fájlban.
- Legfeljebb 1 m-es cellaméretű, növényzet és épületek nélküli terepmodell. Hollandiára és az Egyesült Államok 1 m-es adattal lefedett részeire a skill letölti. Máshol neked kell megadnod: nyílt országos felmérésből vagy saját drónos, illetve lézeres felmérésből. Durvább adatból csak vázlat készül a völgyekről, a gerincekről és a lehetséges kulcspontokról, sorok nem.
- Magyarországra a projekt csak 5 m-es országos modellt talált, ezért a sorokhoz saját felmérés kell. A katalógusban szereplő [saját összeállítású RTK GNSS mérőrúddal](../diy-rtk-gnss-survey-pole/README.hu.md) egy drónos felmérés illesztőpontjait mérték be.

## Használat

1. Telepítsd a skilleket: `npx skills add godavid/permaculture-skills`. A parancs a tároló legfrissebb állapotát telepíti, amely újabb lehet az itt leírt változatnál.
2. Kérd meg az ágensedet, bármilyen nyelven: „Készíts keyline-tervet a földemre”, és add meg a határvonalat.
3. Válaszolj a kérdéseire: mire használod a területet, mi a legszélesebb gép, és mit kell szabadon hagyni.
4. Nézd át a térképet és a „Check these” (ellenőrizendő) listáját. A piros szakaszok túl meredekek, vagy völgy felé vezetik a vizet: ott ne lazítsd a talajt.
5. Ellenőrizd a szinteket a helyszínen, majd először egy sorcsoportot próbálj ki.

## Mire figyelj

- Ásás vagy ültetés előtt minden szintet ellenőrizz a helyszínen. A föld alatti közművek és az engedélyek tisztázása a te dolgod.
- A módszer forrásai nem adnak kontrollált mérést a talajnedvességre és a termésre gyakorolt hatásról. Ne számíts garantált nyereségre.
- A szimulációt soha ne használd gát, áteresz vagy árapasztó méretezésére, sem árvíz- vagy erózióvédelmi döntésre.
- Amikor a skill terepadatot tölt le, a szolgáltató megkapja a terület befoglaló téglalapját.

## Licenc

A linkelt skillek MIT licencűek. Ez az oldal CC BY-SA 4.0. A terepadatokra a saját licencük érvényes.
