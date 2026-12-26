import {shops, hints, assortments} from "../js/data/shoppingScenarios.js";
import {words as shopWords} from "../js/data/shoppingVocabulary.js";
import {coloringSpeech} from "../js/data/coloringScenes.js";
import {hotspots} from "../js/data/nativity.js";
import {assignmentSpeech} from "../js/data/numberAssignment.js";
const node=()=>({dataset:{},addEventListener(){},replaceChildren(){},appendChild(){},append(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}}});
globalThis.document={getElementById:node,querySelectorAll:()=>[],createElement:node};
const a=await import('../js/application.js');
const words=new Map();
const add=(text,lang='de')=>{if(text)words.set(text,lang)};
for(const shop of [...shops,...assortments]) for(const level of Object.values(shop.levels)) for(const order of level.orders) add(order.speech);
for(const hint of Object.values(hints)) add(hint);
for(const word of shopWords) if(word.plural) add("die "+word.plural);
for(const clip of assignmentSpeech([...a.numberGame.pools.values()].flat()))add(clip);
for(const spot of hotspots)for(const prompt of spot.prompts)add(prompt);
for(const speech of coloringSpeech())add(speech);
for(const e of a.vocabulary)add(e.de);
for(const t of a.topics)for(const [w] of t.items)add(w);
for(const t of a.levelTwoItems)for(const [w] of t)add(w);
for(const q of a.positionQuestions){add(q.speech);add(q.sentence)}
for(const o of a.placementObjects){add(o.noun);for(const p of Object.values(a.placementPhrases)){add('Lege '+o.article+' '+o.noun+' '+p+'.');add('Lege '+o.article+' '+o.adjective+' '+o.noun+' '+p+'.')}}
for(const p of Object.values(a.placementPhrases))add(p);
for(const w of ['oben','unten','links','rechts','in der Mitte','Sehr gut!','Falsch!'])add(w);
for(const group of Object.values(a.feedbackMessages))for(const f of group)add(f.feedback);
if (!process.argv.includes('--game-clips')) {
  for(const r of a.rhymes){add(r.speech);for(const line of r.lines)add(line)}
  for(const w of Object.values(a.gameInstructions))add(w,'cs');
}
console.log(JSON.stringify([...words].map(([text,lang])=>({text,lang,path:a.audioFile(text)}))));
