<div align="center">

# Open Source Farming

**Gazdaságban használható eszközök, amelyeket magad is megépíthetsz: valódi fotók, letölthető fájlok és egyenes válasz arra, mi nincs még bizonyítva.**

[Tervek böngészése](https://opensource.remeny.farm) · [Oszd meg a terved](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=new-design.yml) · [Kérdezz](https://github.com/Remeny-Farm/open-source-farming-catalog/discussions) · [In English](README.md)

[![Katalógus-ellenőrzés](https://github.com/Remeny-Farm/open-source-farming-catalog/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/Remeny-Farm/open-source-farming-catalog/actions/workflows/validate.yml) [![Tartalom: CC BY-SA 4.0](https://img.shields.io/badge/content-CC%20BY--SA%204.0-2f6f4e)](LICENSE) [![MIT](https://img.shields.io/badge/scripts-MIT-2f6f4e)](LICENSE-MIT)

<img src="projects/diy-rtk-gnss-survey-pole/photos/diy-rtk-gnss-survey-pole-1200.webp" width="680" alt="A szerző függőlegesen tartja a kb. 2 méteres farudat egy száraz, dombos legelőn; a rúd tetején az antenna, középen a telefon és a vevő doboza.">

<sub>RTK mérőrúd, amelyet Plicher Levente a szakdolgozatához rakott össze, nagyjából 250 euróból. Az építési útmutató <a href="projects/diy-rtk-gnss-survey-pole/README.hu.md">ebben a katalógusban van</a>.</sub>

</div>

A jó gazdasági eszköz gyakran egyszer készül el, egyetlen udvaron, és soha senki nem írja le. Ez a katalógus leírja. Megkapod a fájlokat, az anyagjegyzéket, a valódi tárgy fotóit és a készítő által ismert korlátokat, így még az első alkatrész megvétele előtt eldöntheted, megéri-e megépíteni.

## Megépíthető tervek

| Terv | Mit kapsz |
|---|---|
| <img src="projects/diy-rtk-gnss-survey-pole/photos/diy-rtk-gnss-survey-pole-600.webp" width="300" alt="A szerző függőlegesen tartja a kb. 2 méteres farudat egy száraz, dombos legelőn; a rúd tetején az antenna, középen a telefon és a vevő doboza."> | **[Saját összeállítású RTK GNSS mérőrúd](projects/diy-rtk-gnss-survey-pole/README.hu.md)**<br>Pontok bemérése a terepen RTK-korrekcióval, saját bázisállomás nélkül. Az alkatrészek kb. 250 euróba kerülnek, telefon nélkül.<br><br>`field-tested` Egy terepnap, öt illesztőpont. Ismert koordinátájú alapponton nem ellenőrizték. Légvezeték közelében ne használd.<br><br>Ez kell hozzá: simpleRTK2B készlet, farúd, Android-telefon mobilnettel, és egy windowsos gép, ha a vevő firmware-e régi |
| <img src="projects/holyiot-25008-enclosure/photos/holyiot-25008-enclosure-600.webp" width="300" alt="A nyitott tok: a fekete alsó részben a kék Holyiot 25008 panel, mellette az átlátszó kupak, fa asztalon."> | **[Tyúkjelölő tok a Holyiot 25008 modulhoz](projects/holyiot-25008-enclosure/README.hu.md)**<br>Elfordítással záródó tok egy Bluetooth-szenzorhoz és egy gombelemhez, tojótyúkokra tervezve. A parametrikus CAD-et átalakíthatod.<br><br>`built` Az alkatrészeket kinyomtattuk és összeillesztettük. A zárt összeállítás, a vízállóság és a hámot tartó fülek nincsenek tesztelve, és tyúk még nem viselte. Vezető vagy szénszálas filamentből tilos nyomtatni.<br><br>Ez kell hozzá: 3D nyomtató, PETG, Holyiot 25008 modul, CR2032 elem, O-gyűrű, gumis hám |
| <img src="projects/tin-can-cigarette-butt-collector/photos/tin-can-cigarette-butt-collector-600.webp" width="300" alt="A csikkgyűjtő rozsdás konzervdobozon, fekete nyomtatott tetővel és cigarettajellel, fa oszlopra szerelve a szabadban."> | **[Konzervdobozos csikkgyűjtő](projects/tin-can-cigarette-butt-collector/README.hu.md)**<br>Egy nyomtatott tető kültéri csikkgyűjtővé alakítja az üres konzervdobozt. A csikk fémbe esik, nem műanyagba.<br><br>`field-tested` Kültéri használatban a Remény Farmon. A tető éghető, ezért a csikket előbb nyomd el. Az elhasználódást nem mértük.<br><br>Ez kell hozzá: 3D nyomtató és egy megfelelő méretű konzervdoboz (egyetlen dobozon próbáltuk) |
| Szoftver, nincs fotó | **[Keyline-tervező skillek kódoló ágensekhez](projects/permaculture-skills/README.hu.md)**<br>A területed határvonalából és egy részletes terepmodellből kimért keyline-sorterveket készít, térképpel, valamint GPS- és térinformatikai fájlokkal.<br><br>`prototype` Kísérleti. Terepi kitűzése nincs dokumentálva. Ásás vagy ültetés előtt minden szintet ellenőrizz a helyszínen.<br><br>Ez kell hozzá: linuxos vagy macOS-es számítógép, kódoló ágens és egy legfeljebb 1 m-es cellaméretű terepmodell |

## Még fejlesztés alatt

Kész eszközként még nem építhető meg, de követheted, kipróbálhatod vagy segíthetsz benne.

| Projekt | Mi lesz belőle |
|---|---|
| **[openpasture és OpenCollar](projects/openpasture/README.hu.md)**<br>az [openpasture.dev](https://openpasture.dev) projektje | Nyílt virtuális kerítés szakaszos legeltetéshez: szoftver, amely javaslatot tesz a következő legelőváltásra, és egy nyílt hardverű nyakörv.<br><br>`prototype` Működő nyakörv még nincs, ezért állatra soha ne tegyél ilyet. A szoftver eddig csak szimulált nyakörvekkel futott.<br><br>Ma ezt teheted: kipróbálod a szoftvert szimulált gulyával, vagy próbaként kinyomtatod ASA-ból a nyakörvház egyik sarkát (zárt, a szabadba szellőztetett nyomtatóval) |

## Miért bízhatsz az itteni leírásokban

- **A korlátokat előre látod.** Minden terv feltünteti az állapotát (`concept`, `prototype`, `built`, `field-tested`) és azt, ami nincs tesztelve. Semmit nem szépítünk.
- **A fotó a valódi tárgyat mutatja.** Nincs stock fotó és nincs generált kép.
- **A fájlok ellenőrzöttek.** Minden listázott fájlnak van sha256 ellenőrzőösszege, és minden pull requesten automatikus ellenőrzés fut.
- **A licenc egyértelmű.** Fájlonként tudod, mit másolhatsz, módosíthatsz és adhatsz tovább.
- **Két nyelven olvasható.** Minden terv leírása elérhető magyarul és angolul.

## Kapcsolódj be

| Ezt szeretnéd | Itt kezdd |
|---|---|
| Megépítenél valamit | Válassz a fenti tervek közül, olvasd el a korlátait, majd nyisd meg a `bom.csv` fájlját és a terv fájljait. |
| Megosztanál egy saját eszközt | Nyiss egy [új terv issue-t](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=new-design.yml). Add meg a fájlokat, egy fotót, a licencet és az ismert korlátokat, elég egy nyelven. JSON-t nem kell írnod, a pull requestet a lektor készíti el. Ha ismered a gitet, [küldd be te a pull requestet](SUBMITTING.md). |
| Elmondanád, hogy sikerült az építés | Küldj [építési jelentést](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=build-report.yml). A kudarc ugyanolyan hasznos, mint a siker. |
| Javítanál egy terven | Nyiss [javítási issue-t](https://github.com/Remeny-Farm/open-source-farming-catalog/issues/new?template=fix-design.yml), vagy küldj pull requestet. |
| Saját alkalmazásban használnád az adatokat | Olvasd a JSON-t az [`/api/v1/projects.json`](https://opensource.remeny.farm/api/v1/projects.json) címen, a [sémájával](https://opensource.remeny.farm/api/v1/project.schema.json) együtt. |

A mostani terveken ez a három munka segítene a legtöbbet:

- Az RTK mérőrúd összemérése egy ismert koordinátájú alapponttal.
- A tyúkjelölő tok O-gyűrűs tömítésének próbája munkaasztalon, nem tyúkon.
- Szerkeszthető CAD-változat a konzervdoboz tetejéhez, amely ma csak STL-ként létezik.

GitHub-fiók szükséges; e-mailes vagy webes űrlapos beküldés nincs. Minden bejegyzést a karbantartó lektorál, mielőtt beolvad és megjelenik. A folyamatot embereknek a [CONTRIBUTING.hu.md](CONTRIBUTING.hu.md) írja le, a pontos szerződés ágenseknek és scripteknek a [SUBMITTING.md](SUBMITTING.md), a repót karbantartó ágensek pedig az [AGENTS.md](AGENTS.md) fájlnál kezdenek.

Ha ismersz valakit, aki megépítené valamelyiket, küldd el neki a linket. Egy csillag segít, hogy más gazdálkodók is rátaláljanak a katalógusra.

## Szerkezet

Ebből a repóból épül az [opensource.remeny.farm](https://opensource.remeny.farm) (magyar) és az [opensource.mootopia.wtf](https://opensource.mootopia.wtf) (angol). A weboldal ennek a repónak egy rögzített commitjából épül (git submodule), amelyet a weboldal repójában egy automatikus pull request léptet előre; az itt beolvasztott változás csak annak a pull requestnek a beolvasztása után kerül élesbe. Az API ugyanezekből a fájlokból származik.

<details>
<summary>Könyvtárfa</summary>

```
schema/project.ts            projektszerződés (Zod), 2-es sémaverzió
schema/build.ts              „én is megépítettem” jelentés szerződése
schema/README.md             a séma nyilvános API-ja és importszabályai (a weboldal újraexportálja a project.ts-t)
projects/<id>/
  project.json               metaadat: cím, leírás, állapot, témák, licencek, fájlok, linkek, fotó, korlátok
  README.hu.md, README.en.md mi ez, milyen állapotban van, hogyan építhető meg („built” állapottól kötelező)
  bom.csv                    ref,qty,item_hu,item_en,source,notes
  CHANGELOG.md               verziótörténet
  source/                    a projekt saját fája: szerkeszthető CAD, kód, dokumentáció, bizonyítékok
  export/                    származtatott fájlok (STL, STEP, PDF, gerber) forrásfa nélküli projektekhez
  photos/                    <név>-1200.webp, <név>-600.webp és mindegyikhez egy eredetigazoló sidecar
  builds/                    <éééé-hh-nn>-<slug>.json jelentések azoktól, akik megépítették
scripts/validate.mjs         lefuttatja a katalógus-ellenőrzéseket (bármilyen hibánál 1-es kilépési kód)
scripts/lib/validate-catalog.ts  az ellenőrzések: szerkezet, hash-ek, fotók és sidecarok, README, BOM, építési jelentések
scripts/hash.mjs             „files” bejegyzéseket ír ki sha256-tal a project.json-hoz
scripts/photo.mjs            fotópárt készít egy eredetiből (sharp kell hozzá)
scripts/release-check.mjs    egy „<project-id>/<version>” taget vet össze a project.json-nal (kiadási workflow)
tests/                       a validátor egységtesztjei; a Holyiot-szerkesztő adatparitása
```

</details>

A weboldal a `project.json` `files` listájában szereplő fájlokat szolgálja ki a `/projects/<id>/<útvonal>` címen, mindegyiket sha256-tal, és ezen felül a `photos/` teljes tartalmát, a git által figyelmen kívül hagyott `photos/originals/` kivételével. A nagy binárisok fájlonként 20 MB alatt maradnak; ami nagyobb, az egy `links`-ben megadott tükrön él.

## Ellenőrzések

```sh
npm ci
npm test          # a validátor egységtesztjei és a Holyiot-szerkesztő adatparitás-ellenőrzése
npm run validate  # a teljes katalógus
```

Node 22.18 vagy újabb kell (a scriptek közvetlenül TypeScriptet importálnak).

## Kiadások

A karbantartó egy `<project-id>/<version>` taget pushol (a projekt `project.json`-jában szereplő `version`). A `.github/workflows/release.yml` ellenőrzi a katalógust, és a `projects/<id>/` megváltoztathatatlan zipjét GitHub Release-ként közzéteszi. Hozzájárulók és ágensek nem pusholnak taget.

## Licencek

- Katalógus-metaadat, dokumentáció és fotók: [CC BY-SA 4.0](LICENSE).
- A repó scriptjei és sémája: [MIT](LICENSE-MIT).
- Az egyes projektek fájljai a saját `project.json` `licenses` mezőjükben megadott licenceket viselik; a `path`-szal ellátott licenc arra a fájlra vagy könyvtárra, a `path` nélküli az egész projektre vonatkozik.

Karbantartó: [Remény Farm](https://github.com/Remeny-Farm).
