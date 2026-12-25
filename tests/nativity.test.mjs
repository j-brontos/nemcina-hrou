import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {nativity,hotspots,nativityReading} from '../js/data/nativity.js';
import {synonyms,worksheets} from '../js/data/winterWorksheets.js';
import {vocabulary,topics,itemsForTopic,state,pictureRenderer,audioFile} from '../js/application.js';

test('Nativity separates the manger, baby and whole scene and covers all scene instructions',()=>{
  assert.equal(nativity.words.length,16);
  assert.equal(nativity.phrases.length,24);
  assert.equal(nativityReading.lines.length,13);
  assert.equal(hotspots.length,15);
  assert.equal(new Set(hotspots.map(s=>s.id)).size,15);
  const clips=JSON.parse(execFileSync(process.execPath,['scripts/audio-manifest.mjs']));
  const paths=new Map(clips.map(c=>[c.text,c.path]));
  assert.equal(paths.size,clips.length);
  assert.equal(new Set(paths.values()).size,clips.length);
  for(const s of hotspots){
    assert.ok(s.word);
    for(const text of [s.word,...s.prompts])assert.equal(paths.get(text),audioFile(text));
  }
  for(const sheet of worksheets)for(const [de,cs] of [...sheet.words,...sheet.phrases]){
    assert.ok(cs);
    assert.equal(paths.get(de),audioFile(de));
    assert.equal(vocabulary.filter(e=>e.de===de).length,1,de);
  }
  assert.equal(new Set(['die Krippe','das Jesuskind','die Weihnachtskrippe'].map(de=>pictureRenderer.images.idFor([de]))).size,3);
});

test('article metadata and alternative names keep identical art out of scored rounds',()=>{
  const entry=de=>vocabulary.find(e=>e.de===de);
  assert.equal(entry('die Heiligen Drei Könige').plural,true);
  assert.equal(entry('der Esel').gender,'m');
  assert.equal(entry('die Krippe').gender,'f');
  assert.equal(entry('das Jesuskind').gender,'n');
  const index=topics.findIndex(t=>t.id==='christmas');
  for(const [alias,de] of synonyms){
    assert.equal(entry(alias).synonymOf,de);
    assert.equal(entry(alias).art,entry(de).art);
    for(const mode of ['explore','memory','quiz','scene']){
      Object.assign(state,{mode,difficulty:1});
      const names=itemsForTopic(index).map(w=>w[0]);
      assert.ok(names.includes(de));
      assert.equal(names.includes(alias),mode==='explore');
    }
  }
});
