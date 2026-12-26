import test from 'node:test';
import assert from 'node:assert/strict';
import {shops} from '../js/data/shoppingScenarios.js';
import {goods,quantity} from '../js/data/shoppingVocabulary.js';
import {CollectionEngine} from '../js/classes/CollectionEngine.js';

test('German accusative, adjective endings, plurals and portions',()=>{
  for(const [id,n,phrase] of [['roter-apfel',1,'einen roten Apfel'],['gruener-apfel',2,'zwei grüne Äpfel'],
    ['auto',1,'ein blaues Auto'],['gruene-birne',1,'eine grüne Birne'],['ei',4,'vier Eier'],
    ['milchflasche',1,'eine Flasche Milch'],['wasser',2,'zwei Flaschen Wasser'],
    ['kaese',3,'drei Stücke Käse'],['butter',1,'eine Packung Butter']])
    assert.equal(quantity(goods[id],n,true),phrase);
});
for(const shop of shops) for(const difficulty of [1,2]) test(shop.id+' '+difficulty,()=>{
  const {stock,orders,capacity}=shop.levels[difficulty];
  assert.equal(new Set(stock).size,stock.length);
  assert.ok(stock.length>=(difficulty===1?4:6)&&stock.length<=(difficulty===1?6:12));
  assert.equal(new Set(orders.map(o=>o.speech)).size,orders.length);
  const game=new CollectionEngine(shop,difficulty,a=>[...a].reverse(),orders.length);
  const initial=[...game.stock];
  for(const [index,order] of game.orders.entries()){
    assert.equal(game.order,order);
    assert.deepEqual(game.contents,[]);
    const rows=Object.entries(order.required);
    assert.ok(difficulty===1 ? rows.length===1 : [2,3].includes(rows.length));
    for(const [id,n] of rows.reverse()){
      assert.ok(stock.includes(id)&&n>=1&&n<=difficulty+4);
      for(let j=0;j<n;j++) assert.ok(game.change(id));
    }
    assert.ok(game.contents.length<capacity);
    assert.deepEqual(game.checkout(),[]);
    assert.equal(game.checkout(),null);
    assert.equal(game.score,index+1);
    assert.equal(game.change(stock[0]),false);
    assert.equal(game.order,order);
    assert.ok(game.advance());
    assert.deepEqual(game.stock,initial);
  }
  assert.equal(game.phase,'finished');
});
test('checkout preserves basket and distinguishes simultaneous errors',()=>{
  const game=new CollectionEngine(shops[0],2,a=>[...a]);
  const check=types=>{
    const snapshot=[...game.contents];
    assert.deepEqual(game.checkout().map(e=>e.type).sort(),types.sort());
    assert.deepEqual(game.contents,snapshot);
    assert.equal(game.score,0);
  };
  check(['missing','missing']);
  for(const id of ['gruener-apfel','brot','banane']) game.change(id);
  check(['color','wrong','short','missing']);
  for(let i=0;i<3;i++) game.change('banane');
  check(['color','wrong','excess','missing']);
  for(const id of ['gruener-apfel','brot','banane']) assert.ok(game.change(id,true));
  assert.equal(game.change('brot',true),false);
  game.change('roter-apfel');game.change('roter-apfel');
  assert.deepEqual(game.checkout(),[]);
});
