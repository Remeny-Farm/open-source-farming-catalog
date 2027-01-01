# openpasture és OpenCollar: nyílt virtuális kerítés

A virtuális kerítés drót helyett nyakörvvel tartja a marhákat egy térképen megrajzolt határon belül. Az [openpasture](https://openpasture.dev) mindkét felét nyíltan fejleszti:

- **openpasture**, a szoftver: térkép a szakaszokról és a gulyáról, legeltetési napló és javaslat a következő legelőváltásra. Minden váltást te hagysz jóvá, vagy beállítod, hogy időzítve vagy azonnal életbe lépjen. A saját gépeden fut: macOS-alkalmazásként, vagy szerverként Linuxon és macOS-en. Windowsos változat nincs.
- **OpenCollar**, a nyakörv: ház, elektronika, firmware és egy közzétett protokoll, amelyet más szoftver is használhat.

Ez külső projekt, Cody Menefee indította és ő tartja karban. Ez a bejegyzés a 2027-01-01-jén közzétett állapotot írja le, és a projektre hivatkozik; fájlt nem másoltunk ide. A projekt gyorsan változik, az aktuális állapotot az [építési naplójában](https://openpasture.dev/notes) nézd meg.

## Állapot

- **Prototípus.** Működő nyakörv még nem készült. Állatra ne tegyél ilyet.
- Az első kutatási nyakörv házának kemény alkatrészei és a második nyakörv két tokja ki van nyomtatva, de összeszerelt ház még nincs. Az áztatási, ejtési és fagyasztási próba hátravan. A hordozópanelt még nem rendelték meg és nem tesztelték.
- Az akkumulátor és a töltése nincs jóváhagyva a nyakörvhöz, és a pánt nem old ki, ha az állat beakad.
- A most készülő öt kutatási nyakörv meglévő kerítésen belül követi majd a marhákat. Hangot, rezgést vagy áramütést nem ad.
- A szoftver eddig csak szimulált nyakörvekkel futott, állatokkal nem.

## Hol találod

| Cél | Link |
|---|---|
| Szoftver: forráskód és letöltés | [open-pasture/openpasture](https://github.com/open-pasture/openpasture) |
| Nyakörv: CAD, elektronika, firmware, protokoll | [open-pasture/opencollar](https://github.com/open-pasture/opencollar) |
| Alkatrészlista árakkal | [openpasture.dev/collar/build](https://openpasture.dev/collar/build) |
| Nyitott feladatok | [openpasture.dev/involved](https://openpasture.dev/involved) |

## Mit tehetsz ma

1. Próbáld ki a szoftvert szimulált gulyával. A lépéseket a [letöltési oldal](https://openpasture.dev/download) írja le; nyakörv nem kell hozzá.
2. Nyomtasd ki a nyakörvház egyik sarkát, és jelezd, hogy összezáródik-e. Zárt, a szabadba szellőztetett 3D nyomtató kell hozzá, mert az ASA nyomtatás közben gőzöket bocsát ki, továbbá kevesebb mint 18 g ASA, egy M3 × 16-os csavar, egy vékony M3-as négyzetes anya és nagyjából egy óra. A fájlokat a [feladatok oldala](https://openpasture.dev/involved) linkeli.
3. Ha nyakörvet építesz, tartsd a munkaasztalon. A projekt egy prototípus alkatrészeit kb. 620 dollárra teszi (2026. december, szállítás és adó nélkül).

## Licenc

- Szoftver: AGPL-3.0; a protokoll- és geometriakönyvtára Apache-2.0.
- A nyakörv firmware-e, scriptjei és protokollja: Apache-2.0.
- A nyakörv hardvere és CAD-je: CERN-OHL-W-2.0.
- A nyakörv dokumentációja, fotói és renderei: CC BY 4.0.
- Az openpasture és az OpenCollar névre és a logóra ezek a licencek nem vonatkoznak.
- Ez a leírás: CC BY-SA 4.0.
