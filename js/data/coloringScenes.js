// First color is the natural beginner choice. Subsequent colors are valid alternatives.
function object(id, noun, accusative, ...colors) {
  return {id, noun, accusative, colors};
}
function scene(id, title, easy, objects) {
  return {id, title, easy, objects, file:new URL('../../assets/coloring/'+id+'.svg',import.meta.url).href};
}
const tree = object('tree','der Baum','den Baum','grün','hellgrün');
const sun = object('sun','die Sonne','die Sonne','gelb','orange');
const cloud = object('cloud','die Wolke','die Wolke','hellblau','grau');
const grass = object('grass','das Gras','das Gras','hellgrün','grün');
export const coloringScenes = [
  scene('zoo','ZOO',['elephant','monkey','tree','sun','bush'],[
    object('elephant','der Elefant','den Elefanten','grau'),
    object('monkey','der Affe','den Affen','braun'),
    object('zebra','das Zebra','das Zebra','weiß'), tree, sun, cloud, grass,
    object('bush','der Busch','den Busch','grün','hellgrün'),
  ]),
  scene('christmas','VÁNOCE',['fir','gift','star','candle','snowman'],[
    object('fir','der Weihnachtsbaum','den Weihnachtsbaum','grün'),
    object('gift','das Geschenk','das Geschenk','rot','blau','orange'),
    object('star','der Stern','den Stern','gelb'), object('candle','die Kerze','die Kerze','rot','weiß','orange'),
    object('snowman','der Schneemann','den Schneemann','weiß'),
    object('bauble','die Weihnachtskugel','die Weihnachtskugel','rot','blau','gelb'),
  ]),
  scene('forest','LES',['tree','mushroom','hedgehog','chestnut','sun'],[
    tree, object('mushroom','der Pilz','den Pilz','rot','braun'), object('leaf','das Blatt','das Blatt','grün','gelb','orange'),
    object('hedgehog','der Igel','den Igel','braun'), object('chestnut','die Kastanie','die Kastanie','braun'), sun, cloud,
  ]),
  scene('room','DĚTSKÝ POKOJ',['teddy','ball','car','doll','book'],[
    object('teddy','der Teddy','den Teddy','braun'), object('ball','der Fußball','den Fußball','weiß'),
    object('car','das Auto','das Auto','rot','blau','schwarz'), object('doll','die Puppe','die Puppe','gelb','rot','hellblau'),
    object('book','das Buch','das Buch','blau','rot','grün'), object('top','der Kreisel','den Kreisel','gelb','orange','hellgrün'),
  ]),
  scene('farm','FARMA',['cow','barn','grass','sun','hen'],[
    object('cow','die Kuh','die Kuh','weiß','braun'), object('pig','das Schwein','das Schwein','braun','schwarz'),
    object('hen','das Huhn','das Huhn','braun','weiß'), object('barn','die Scheune','die Scheune','rot','braun'), grass, sun,
  ]),
  scene('nativity','BETLÉM',['roof','star','mantle','robe','manger','baby'],[
    object('roof','das Dach','das Dach','braun','rot'),
    object('star','der Stern','den Stern','gelb'),
    object('angel','der Engel','den Engel','weiß','hellblau'),
    object('moon','der Mond','den Mond','gelb','orange'),
    object('mantle','Marias Mantel','Marias Mantel','blau','hellblau'),
    object('robe','Josefs Gewand','Josefs Gewand','grün','braun'),
    object('manger','die Krippe','die Krippe','braun'),
    object('baby','die Decke des Jesuskindes','die Decke des Jesuskindes','hellblau','gelb'),
    object('sheep','das Schaf','das Schaf','weiß'),
    object('donkey','der Esel','den Esel','grau')
  ]),
];
export function instruction(item, color, level) {
  if (level === 2) return 'Male '+item.accusative+' '+color+'.';
  const capitalize = word => word[0].toUpperCase()+word.slice(1);
  return capitalize(item.noun)+'. '+capitalize(color)+'.';
}
export function coloringRound(scene, level, shuffle) {
  const active = scene.objects.filter(item => level===2 || scene.easy.includes(item.id));
  return shuffle(active).map(item => {
    const color = level===2 ? shuffle(item.colors)[0] : item.colors[0];
    return {item, color, speech:instruction(item,color,level)};
  });
}
export function coloringSpeech() {
  const words = new Set();
  for (const scene of coloringScenes) for (const item of scene.objects) {
    words.add(item.noun);
    for (const color of item.colors) {
      words.add(color);
      words.add(instruction(item,color,2));
    }
    if(scene.easy.includes(item.id)) words.add(instruction(item,item.colors[0],1));
  }
  return words;
}
