import {numbers} from './expandedVocabulary.js';

// Only add attributes verified against the corresponding illustration.
const descriptions = new Map([
  ['die Kerze','die rote Kerze'], ['der Engel','den weißen Engel'],
  ['der Apfel','den roten Apfel'], ['der Elefant','den grauen Elefanten'],
  ['das Schaf','das weiße Schaf'], ['der Ochse','den braunen Ochsen'],
  ['der Hut','den schwarzen Hut'], ['das Buch','das blaue Buch'],
  ['der Schmetterling','den bunten Schmetterling'], ['der Esel','den kleinen Esel']
]);
const weak = new Map([
  ['Affe','Affen'],['Elefant','Elefanten'],['Hirte','Hirten'],['Ochse','Ochsen'],
  ['Junge','Jungen'],['Polizist','Polizisten']
]);
const names = new Set(['Maria','Josef']);
const unsuitable = new Set(['die Weihnachtskrippe','der Zoo','das Muster','das Kind','das Glöckchen','der Tannenbaum']);

export function accusative(de) {
  if(descriptions.has(de)) return descriptions.get(de);
  if(!de.startsWith('der ')) return de;
  const noun=de.slice(4);
  return 'den '+(weak.get(noun) ?? noun);
}

export function assignmentPool(topic,images) {
  const unique=new Map();
  for(const word of topic.items) {
    const de=word[0];
    if(!/^(der|die|das) /.test(de) && !names.has(de)) continue;
    if(topic.exploreOnly?.includes(de) || unsuitable.has(de)) continue;
    const id=images.idFor(word);
    if(id && !unique.has(id)) unique.set(id,{id,word,phrase:'auf '+accusative(de)+'.'});
  }
  return [...unique.values()];
}

export function assignmentTopics(topics,images) {
  const pools=new Map();
  const all=new Map();
  topics.forEach((topic,index)=>{
    const pool=assignmentPool(topic,images);
    if(pool.length>=4) pools.set(index,pool);
    for(const entry of pool) all.set(entry.id,entry);
  });
  // The generic person can also describe a named figure or a profession.
  for(const id of ['baby','mann','frau','junge','maedchen']) all.delete(id);
  pools.set(-1,[...all.values()]);
  return pools;
}

function title(value) {
  const de=numbers[value].de;
  return de[0].toUpperCase()+de.slice(1);
}

export function assignmentPrompt(value,target,level) {
  const name=title(value);
  if(level===1) return {text:name+' – '+target.word[0],clips:[numbers[value].de,target.word[0]]};
  const clips=['Lege die '+name,target.phrase];
  return {text:clips.join(' '),clips};
}

// The manifest and runtime use the same generator. Count grows with N + M.
export function assignmentSpeech(pool) {
  const clips=new Set();
  for(const target of pool) {
    clips.add(target.word[0]);
    clips.add(target.phrase);
  }
  for(const n of numbers.slice(1,25)) {
    clips.add(n.de);
    clips.add('Lege die '+title(n.value));
  }
  return clips;
}

export function assignmentRound(pool,level,advanced,shuffle) {
  const limit=level===2 && advanced ? 24 : 12;
  const count=Math.min(pool.length,level===1 ? 6 : 12);
  if(count<4) throw new RangeError('At least four pictures are required');
  const pictures=shuffle(pool).slice(0,count);
  const values=shuffle(numbers.slice(1,limit+1)).slice(0,count).map(n=>n.value);
  const tasks=shuffle(pictures.map((target,i)=>({
    dir:target.id,object:values[i],...assignmentPrompt(values[i],target,level)
  })));
  // Even an unlucky shuffle should not produce a counting exercise.
  if(tasks.every((t,i)=>!i || tasks[i-1].object<t.object)) [tasks[0],tasks[1]]=[tasks[1],tasks[0]];
  return {level,limit,targets:shuffle(pictures),tiles:shuffle(values),tasks};
}
