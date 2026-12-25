# Přiřaď správné číslo – Ordne die Zahlen zu!

Hra rozšiřuje PlacementGame. Sdílí zachycení ukazatele, vyhodnocení, zámek odpovědi, mapu obsazených polí, množinu dostupných čísel, skóre a automatický postup. Při chybě obou částí se nejprve opravuje číslo. Obrázek se hodnotí s dalším pokusem. Při pokusu o přepsání zůstává původní dvojice.

## Výběr

Používají se základní pojmenování z témat, schválené obrázky a přirozené členy. Stejnou ilustraci nikdy nenabízíme dvakrát. U nových podstatných jmen se kontrolují výjimky slabého skloňování a případná nejednoznačnost v numberAssignment.js. Obecná označení lidí se ve smíšeném tématu vynechávají kvůli kolizím se jmény a povoláními. Témata pod čtyři cíle se samostatně nenabízejí. Menší témata mají tolik dvojic, kolik je vhodných obrázků.

## Audio

113 různých cílů by pro 12 krátkých a 24 dlouhých zadání vyžadovalo až 4 068 celých nahrávek. Výchozí manifest má 761 položek. Nově vzniká 24 úvodů s číslovkou, 113 předložkových spojení se správným pádem a jedna česká instrukce. Nový manifest má 899 položek. Náklady na syntézu a kontrolu souborů tak rostou o jednu frázi na nový cíl. Názvy a čísla pro první úroveň jsou již nahrané.

AudioManager načítá druhý úsek souběžně s prvním. Oba mají jeden identifikátor přehrávání, společnou rychlost a jeden callback. Celé zadání se opakuje jako jednotka. Při pomalém připojení může být mezi částmi slyšitelná prodleva. Ověření pokrytí všech variant provádí tests/numberAssignment.test.mjs. Nahrávky jsou součástí výstupu Pages stejně jako u původních her.

## Návrat

Výchozí větev backup/pre-number-assignment-2026-12-26. Pro návrat revertovat sloučení přes nový PR a po kontrolách ověřit úspěšné publikování Pages.
