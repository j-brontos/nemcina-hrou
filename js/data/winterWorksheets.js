// Each row contains natural speech, its Czech meaning and the shared illustration ID.
// The optional fourth column reserves a contextual illustration for guided listening.
const zoo = [
  ['der Zoo','zoologická zahrada','zoo'], ['der Affe','opice','affe'],
  ['der Elefant','slon','elefant'], ['das Zebra','zebra','zebra'],
  ['der Baum','strom','gruener-baum'], ['der Ast','větev','ast'],
  ['das Blatt','list','blatt'], ['der Busch','keř','busch'], ['das Gras','tráva','gras'],
  ['der Zaun','plot','zaun'], ['der Weg','cesta','weg'], ['die Sonne','slunce','sonne'],
  ['die Wolke','mrak','wolke'],
];
const christmas = [
  ['Weihnachten','Vánoce','weihnachten',true], ['der Advent','advent','adventskranz',true],
  ['der Adventskalender','adventní kalendář','adventskalender'],
  ['der Adventskranz','adventní věnec','adventskranz'],
  ['der Weihnachtsbaum','vánoční stromeček','weihnachtsbaum'],
  ['der Weihnachtsmann','Santa Claus','weihnachtsmann'], ['das Christkind','Ježíšek','christkind'],
  ['das Geschenk','dárek','geschenk'], ['die Kerze','svíčka','kerze'],
  ['das Licht','světlo','licht',true], ['der Stern','hvězda','stern'],
  ['die Sternschnuppe','padající hvězda','sternschnuppe'], ['der Engel','anděl','engel'],
  ['das Rentier','sob','rentier'], ['der Schneemann','sněhulák','schneemann'],
  ['die Schneeflocke','sněhová vločka','schneeflocke'], ['die Schneekugel','sněžítko','schneekugel'],
  ['der Schlitten','sáňky','schlitten'], ['der Schlittschuh','brusle','schlittschuh'],
  ['die Weihnachtskugel','vánoční koule','weihnachtskugel'], ['die Glocke','zvon','glocke'],
  ['das Glöckchen','zvoneček','gloeckchen'], ['der Mond','měsíc','mond'], ['der Sack','pytel','sack'],
  ['der Lebkuchenmann','perníkový panáček','lebkuchenmann'],
];
const nicholas = [
  ['der Nikolaus','Mikuláš','nikolaus'], ['der Strumpf','punčocha','strumpf'],
  ['der Lebkuchen','perník','lebkuchen'], ['die Nuss','ořech','nuss'],
  ['der Apfel','jablko','roter-apfel'], ['die Mandarine','mandarinka','mandarine'],
  ['das Marzipan','marcipán','marzipan'], ['das Haus','dům','haus'], ['das Kind','dítě','junge'],
  ['der Schnee','sníh','schnee'], ['der Wind','vítr','wind'],
];
const toys = [
  ['das Spielzeug','hračka','spielzeug',true], ['der Wunschzettel','seznam přání','wunschzettel'],
  ['der Weihnachtswunsch','vánoční přání','weihnachtswunsch',true],
  ['die Puppe','panenka','puppe'], ['der Teddy','plyšový medvídek','kleiner-teddy'],
  ['das Springseil','švihadlo','springseil'], ['die Flöte','flétna','floete'],
  ['der Fußball','fotbalový míč','fussball'], ['das Pferd','kůň','pferd'], ['die Krone','koruna','krone'],
];
export const worksheets = [
  {id:'zoo', title:'ZVÍŘATA V ZOO', words:zoo, phrases:[
    ['der graue Elefant','šedý slon','elefant'], ['der braune Affe','hnědá opice','affe'],
    ['das schwarz-weiße Zebra','černobílá zebra','zebra'], ['die hellblaue Wolke','světle modrý mrak','wolke'],
    ['die gelbe Sonne','žluté slunce','sonne'], ['der grüne Busch','zelený keř','busch'],
  ]},
  {id:'christmas', title:'VÁNOCE A ADVENT', words:christmas, phrases:[
    ['die rote Kerze','červená svíčka','kerze'], ['der grüne Weihnachtsbaum','zelený vánoční stromeček','weihnachtsbaum'],
    ['das rote Geschenk','červený dárek','geschenk'], ['der weiße Schneemann','bílý sněhulák','schneemann'],
    ['der gelbe Stern','žlutá hvězda','stern'], ['Die Kerze brennt.','Svíčka hoří.','kerze',true],
    ['Das Glöckchen klingt.','Zvoneček zvoní.','gloeckchen'],
  ]},
  {id:'nikolaus', title:'MIKULÁŠ', words:nicholas, phrases:[
    ['das große Haus','velký dům','grosse-haus'],
    ['der kalte Schnee','studený sníh','schnee',true], ['Der Schnee fällt.','Padá sníh.','schnee'],
    ['Der Nikolaus kommt.','Mikuláš přichází.','nikolaus'], ['der rote Apfel','červené jablko','roter-apfel'],
    ['die braune Nuss','hnědý ořech','nuss'], ['der rote Strumpf','červená punčocha','strumpf'],
  ]},
  {id:'toys', title:'HRAČKY A VÁNOČNÍ PŘÁNÍ', words:toys, phrases:[
    ['das rote Geschenk','červený dárek','geschenk'],
    ['der braune Teddy','hnědý medvídek','kleiner-teddy'], ['Ich wünsche mir einen Teddy.','Přeji si medvídka.','kleiner-teddy',true],
    ['Ich wünsche mir einen Fußball.','Přeji si fotbalový míč.','fussball'], ['Ich wünsche mir eine Puppe.','Přeji si panenku.','puppe'],
    ['das braune Pferd','hnědý kůň','pferd'], ['die goldene Krone','zlatá koruna','krone'],
  ]},
];
export const winterRhymes = [
  {title:'ADVENT, ADVENT',lines:['Advent, Advent,','ein Lichtlein brennt!','Erst eins,','dann zwei,','dann drei,','dann vier,','dann steht das Christkind vor der Tür!']},
  {title:'GLÖCKCHEN KLINGT',lines:['Glöckchen klingt von Haus zu Haus.','Heute kommt der Nikolaus.','Kommt durch Schnee, kommt durch Wind.','Kommt zu jedem braven Kind.']},
].map(r => ({...r, speech:r.lines.join(' ')}));
