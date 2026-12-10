// First color is the natural beginner choice. Subsequent colors are valid alternatives.
function object(id, noun, accusative, ...colors) {
  return {id, noun, accusative, colors};
}
function scene(id, title, preview, easy, objects) {
  return {id, title, preview, easy, objects, file:new URL('../../assets/coloring/'+id+'.svg',import.meta.url).href};
}
const tree = object('tree','der Baum','den Baum','grün','hellgrün');
const sun = object('sun','die Sonne','die Sonne','gelb','orange');
const cloud = object('cloud','die Wolke','die Wolke','hellblau','grau');
const grass = object('grass','das Gras','das Gras','hellgrün','grün');
export const coloringScenes = [
  scene('zoo','ZOO','elefant',['elephant','monkey','tree','sun','bush'],[
    object('elephant','der Elefant','den Elefanten','grau'),
    object('monkey','der Affe','den Affen','braun'),
    object('zebra','das Zebra','das Zebra','weiß'), tree, sun, cloud, grass,
    object('bush','der Busch','den Busch','grün','hellgrün'),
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
