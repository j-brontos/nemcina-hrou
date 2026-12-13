import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {placementGame as game, placementObjects, placementPicture, positionDirections,
  placementPhrases, audioFile, feedbackMessages} from '../js/application.js';

for (const level of [1,2]) test('placement rounds at level '+level, () => {
  game.context.state.difficulty = level;
  const orders = new Set();
  for (let i=0;i<500;i++) {
    game.generateRound();
    const round = game.placementRound;
    orders.add(JSON.stringify(round));
    assert.equal(game.placementScore,0);
    assert.equal(round.length,5);
    assert.deepEqual(new Set(round.map(q=>q.dir)),new Set(['oben','unten','links','rechts','mitte']));
    assert.equal(new Set(round.map(q=>q.object)).size,5);
    assert.equal(game.available.size,4+level);
    assert.equal(new Set([...game.available].map(id=>placementPicture(placementObjects[id]))).size,4+level);
    for (const q of round) assert.ok(game.available.has(q.object));
    const [a,b] = round;
    assert.equal(game.evaluatePlacement(a.object,a.dir),'correct');
    assert.equal(game.evaluatePlacement(b.object,a.dir),'object');
    assert.equal(game.evaluatePlacement(a.object,b.dir),'direction');
    assert.equal(game.evaluatePlacement(b.object,b.dir),'both');
    game.occupied.set(a.dir,a.object);
    game.placementStep++;
    assert.equal(game.evaluatePlacement(b.object,a.dir),'occupied');
  }
  assert.ok(orders.size>1);
});

test('both levels have matching audio paths for every instruction and correction', () => {
  const clips = JSON.parse(execFileSync(process.execPath,['scripts/audio-manifest.mjs']));
  const paths = new Map(clips.map(c=>[c.text,c.path]));
  const check = text => assert.equal(paths.get(text),audioFile(text),text);
  for (const text of ['Falsch!','Sehr gut!',...Object.values(feedbackMessages).flat().map(x=>x.feedback)]) check(text);
  for (const {id:dir} of positionDirections) {
    check(dir==='mitte'?'in der Mitte':dir);
    for (const [object,item] of placementObjects.entries()) {
      check(item.noun);
      game.placementStep = 0;
      game.placementRound = [{object,dir}];
      for (const level of [1,2]) {
        game.context.state.difficulty = level;
        const phrase = [item.article,level===2 && item.adjective,item.noun].filter(Boolean).join(' ');
        assert.equal(game.placementSpeech(),'Lege '+phrase+' '+placementPhrases[dir]+'.');
        check(game.placementSpeech());
      }
    }
  }
});
