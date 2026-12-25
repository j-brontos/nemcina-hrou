import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {numberGame as game, state, audioFile, pictureRenderer} from '../js/application.js';
import {assignmentRound, assignmentPool, assignmentPrompt, accusative} from '../js/data/numberAssignment.js';
import {AudioManager} from '../js/classes/AudioManager.js';

test('assignment rounds are bijections, shuffled and stable across all topics and ranges',()=>{
  assert.equal(game.pools.size,15);
  for(const [topicIndex,pool] of game.pools) for(const [difficulty,advanced] of [[1,false],[2,false],[2,true]]) {
    const orders=new Set(),firstPictures=new Set(),pairs=new Set();
    Object.assign(state,{difficulty,topicIndex});
    game.advanced=advanced;
    for(let i=0;i<100;i++){
      game.generateRound();
      const {targets,tiles,tasks,limit}=game.round;
      const size=Math.min(pool.length,difficulty===1 ? 6 : 12);
      assert.equal(tasks.length,size);
      assert.equal(targets.length,size);
      assert.equal(tiles.length,size);
      assert.equal(new Set(tiles).size,size);
      assert.equal(new Set(targets.map(t=>t.id)).size,size);
      assert.deepEqual(new Set(tiles),new Set(tasks.map(q=>q.object)));
      assert.deepEqual(new Set(targets.map(t=>t.id)),new Set(tasks.map(q=>q.dir)));
      assert.ok(tiles.every(n=>n>0 && n<=limit));
      assert.equal(limit,advanced?24:12);
      assert.ok(tasks.some((q,i)=>i && tasks[i-1].object>q.object));
      assert.equal(game.placementSpeech(),game.placementSpeech());
      orders.add(tasks.map(q=>q.object).join());
      firstPictures.add(targets[0].id);
      pairs.add(tasks.find(q=>q.dir===targets[0].id).object);
      const [a,b]=tasks;
      assert.equal(game.evaluatePlacement(a.object,a.dir),'correct');
      assert.equal(game.evaluatePlacement(a.object,b.dir),'direction');
      assert.equal(game.evaluatePlacement(b.object,a.dir),'object');
      assert.equal(game.evaluatePlacement(b.object,b.dir),'both');
    }
    assert.ok(orders.size>1 && firstPictures.size>1 && pairs.size>1);
  }
  const short=game.pools.get(-1).slice(0,4);
  assert.equal(assignmentRound(short,2,true,a=>[...a]).tasks.length,4);
  assert.throws(()=>assignmentRound(short.slice(0,3),1,false,a=>a),RangeError);
  const items=[['der Weihnachtsbaum'],['der Christbaum'],['die Weihnachtskugel'],['die Glaskugel']];
  assert.equal(assignmentPool({items},pictureRenderer.images).length,2);
});

test('accusative, names and every possible spoken fragment are covered',()=>{
  const manifest=JSON.parse(execFileSync(process.execPath,['scripts/audio-manifest.mjs']));
  const paths=new Map(manifest.map(c=>[c.text,c.path]));
  assert.equal(paths.get(game.context.gameInstructions.assignment),audioFile(game.context.gameInstructions.assignment));
  for(const [de,expected] of [['Maria','Maria'],['Josef','Josef'],['der Hirte','den Hirten'],
    ['der Polizist','den Polizisten'],['der Engel','den weißen Engel'],['der Ochse','den braunen Ochsen'],
    ['der Elefant','den grauen Elefanten'],['der Stern','den Stern'],['die Kerze','die rote Kerze']])
    assert.equal(accusative(de),expected);
  for(const pool of game.pools.values()) for(const target of pool) for(const level of [1,2]){
    for(let n=1;n<=(level===1?12:24);n++){
      const {text,clips}=assignmentPrompt(n,target,level);
      if(level===2) assert.equal(text,clips.join(' '));
      for(const clip of clips)assert.equal(paths.get(clip),audioFile(clip),clip);
    }
  }
});

test('a cancelled prompt cannot start its next clip or call its completion handler',()=>{
  const previous=globalThis.Audio,played=[],words=[];
  globalThis.Audio=class {constructor(src){this.src=src} play(){played.push(this.src)} pause(){}};
  try {
    const manager=new AudioManager({el:id=>({checked:id==='voice'}),showWord:w=>words.push(w)});
    manager.context.audioFile=manager.audioFile.bind(manager);
    manager.context.stopAudio=manager.stopAudio.bind(manager);
    const clips=['Lege die Acht','auf den Stern.'];
    let ended=0;
    const start=()=>manager.speak(clips.join(' '),{clips,onEnd:()=>ended++});
    start();
    const stale=manager.audioPlayer.onended;
    manager.stopAudio();stale();
    assert.equal(played.length,1);
    start();
    manager.audioPlayer.onended();
    assert.equal(ended,0);
    manager.audioPlayer.onended();
    assert.equal(ended,1);
    assert.deepEqual(played.slice(1),clips.map(c=>manager.audioFile(c)));
    assert.deepEqual(words,[clips.join(' '),clips.join(' ')]);
  } finally {globalThis.Audio=previous}
});
