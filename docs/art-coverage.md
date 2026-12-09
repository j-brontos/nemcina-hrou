# Pokrytí ilustrací

Čtyři tematické hry vybírají ze stejné slovní zásoby pro danou lekci a obtížnost. Čísla v tabulce uvádějí velikost výběru, ze kterého hra sestaví kolo. Nabídka obsahuje 16 lekcí, dvě samostatné směrové hry a devět říkanek.

| Lekce | 1 – Slovíčka | 2 – Spojení a věty |
| --- | --- | --- |
| Barvy | 13 vzorků barev | 7 WebP |
| Počasí | 6 WebP | 6 WebP |
| Podzim | 6 WebP | 6 WebP |
| Ovoce | 6 WebP | 6 WebP |
| Jídlo | 7 WebP | 6 WebP |
| Zvířátka | 6 WebP | 6 WebP |
| Lidé | 6 WebP | 6 WebP |
| Věty a pozdravy | 8 WebP | 6 WebP |
| Věci kolem nás | 6 WebP | 6 WebP |
| Čísla a barvy | 25 číslic (0–24) | 18 barevných číslic. Prohlížení má navíc 18 vět používajících stejné číslice. |
| Oblíbené činnosti | 7 WebP | 7 WebP |
| Lidé a povolání | 6 WebP | 6 WebP |
| Zvířata v zoo | 13 | 6 |
| Vánoce a advent | 25 | 7 |
| Mikuláš | 11 | 6 |
| Hračky a vánoční přání | 10 | 6 |

Počty v nových lekcích zahrnují prohlížení. Výběrové hry vynechávají abstraktní výrazy a alternativní pokyny se stejným obrázkem. Ze 120 původních učebních obrázků se znovu používají například míč, medvídek, jablko, strom, list, sníh, dům, slunce i světle modrý mrak. Přibylo 47 průhledných WebP. Mikuláš má biskupskou mitru a berlu, Santa Claus má červenou čepici. Obě nové říkanky používají existující přehrávání celé sloky i jednotlivých řádků.

| Obrazovky | Co se kontroluje |
| --- | --- |
| Poslouchej a ukaž, Prohlížej a poslouchej, Pexeso, Najdi v obrázku | Všech 128 kombinací hry, lekce a obtížnosti dává 1082 kontrol jednotlivých kartiček. |
| Kde je co? | Všech 12 otázek má v obou obtížnostech stejný obrázek jako základní předmět. Pět pozic používá tento jediný zdroj. |
| Kam to patří? | Všech 10 předmětů má shodnou ilustraci pro název i skloňované spojení. Zdroj obrázku v nabídce a v cíli je stejný. |
| Výběr lekcí a říkanky | Validátor vykreslí všech 16 náhledů lekcí i 9 náhledů říkanek ze stejných zdrojů jako hry. |
| Číselná grafika | 25 číslic × 13 barev × dvě formulace. Všechny používají stejné souřadnice a velikost písma. |

## Knihovna a odstraněná grafika

Původní sada obsahuje 116 průhledných ilustrací o velikosti 512 × 512 a čtyři obdélníkové scény. Porovnání obsahu i dekódovaných pixelů nenašlo žádné totožné dvojice. Například samostatný zelený list, červený list a různobarevné listí učí různé výrazy. Dvojice původních obrázků dětského pokoje také zachycují rozdílné scény.

Předchozí validátor procházel 98 souborů z původních 120. Registr nyní zahrnuje i zbývajících 22 schválených souborů. K dispozici jsou také rezervní ilustrace pro další lekce. Všechny nové obrázky rozhraní definuje `js/data/interfaceArt.js`.

Z vykreslování slovní zásoby zmizely generátory SVG pro fotbalový míč, listy, stromy, ovoce, zvířata, oblečení, počasí a další jednotlivé předměty. Sedm ručně kreslených SVG činností nahradily příslušné statické obrázky. Obrázky v odpovědích, pexesu, scénách a směrových hrách se už neskládají ze systémových emoji. Starší datové dvojice mohou stále obsahovat historický symbol. Jejich vzhled určuje centrální záznam, číslo nebo název barvy. Samotný původní zvukový modul používá symboly reproduktoru ve své nouzové hlášce při nedostupnosti MP3 i hlasové syntézy.

Původní CSS obsahovalo samostatné výjimky pro `.singleEmoji`, `.footballArt`, `.sceneDecor`, `.spokenIcon` a `.medal`. Jejich vykreslování přebírají sdílené styly učebních obrázků, statická scéna, reproduktor a pohár. Výběr obrázku a pravidla barevné zpětné vazby zůstávají společné pro všechny lekce.

Bílé a černé barvy i dvojciferné hodnoty používají původní geometrické vykreslení. Ilustrace, jejich adresa a skutečný soubor se kontrolují samostatně. Chybějící herní ilustrace ukončí validaci chybou. Pokud by se do neověřeného obsahu dostal neznámý výraz, karta umí bezpečně zobrazit jeho text.

## Výrazy bez vlastní kartičky

V rozšířeném katalogu pro audio a říkanky je současně 55 výrazů bez samostatné ilustrace. Žádný z nich se v aktuálních lekcích nepoužívá jako obrázková odpověď. Přesný seznam i strojově čitelnou matici všech 128 kombinací vypíše následující příkaz na Node 22 nebo novějším.

```sh
node scripts/validate-images.mjs --coverage
```

Patří sem mimo jiné pokyny ke tleskání, otázky na počet a výrazy o hřišti či čarodějnici. Ilustrace říkanky doprovází celou sloku. Přehrávané řádky mají zachované německé znění.
