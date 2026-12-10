import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {coloringRound,coloringSpeech,coloringScenes} from '../js/data/coloringScenes.js';
import {ColoringGame} from '../js/classes/ColoringGame.js';

test('every visible object has one task, illustration and registered recording',()=>{
 const audio=coloringSpeech();
 for(const scene of coloringScenes) for(const level of [1,2]){
   const svg=readFileSync(new URL(scene.file),'utf8');
   const round=coloringRound(scene,level,a=>[...a].reverse());
   assert.ok(round.length>=(level===1?4:6) && round.length<=(level===1?6:10));
   assert.equal(new Set(round.map(q=>q.item.id)).size,round.length);
   for(const q of round){
     assert.equal(svg.split('id="'+q.item.id+'"').length,2);
     assert.ok(audio.has(q.speech) && audio.has(q.item.noun) && audio.has(q.color));
   }
 }
});
test('zoo requires both choices, allows immediate retry, resists double scoring and cancels advancement',()=>{
 const wrong=[],correct=[],nodes=new Map();
 const el=id=>{if(!nodes.has(id))nodes.set(id,{style:{}});return nodes.get(id)};
 const g=new ColoringGame({el,playWrong:s=>wrong.push(s),giveFeedback:s=>correct.push(s)});
 g.round=coloringRound(coloringScenes[0],2,a=>[...a]);g.index=0;
 const {item,color,speech}=g.round[0];
 assert.equal(speech,'Male den Elefanten grau.');
 const fills=[];const group={setAttribute:(k,v)=>fills.push([k,v]),classList:{add(){}}};
 g.answer(item,group);g.selected='rot';g.answer(item,group);
 g.selected=color;g.answer(g.round[1].item,group);
 assert.deepEqual(wrong,['rot','der Affe']);assert.equal(fills.length,0);
 g.answer(item,group);g.answer(item,group);
 assert.equal(correct.length,1);assert.equal(el('stars').textContent,1);
 assert.equal(g.timers.size,1);g.destroy();assert.equal(g.timers.size,0);
});
