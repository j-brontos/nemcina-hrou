import {goods,quantity} from './shoppingVocabulary.js';

// Every recipe produces one complete recorded sentence. No runtime splicing.
function level(stock, recipes, colored) {
  const orders = recipes.map(recipe=>{
    const required = {};
    const parts = recipe.split(' ').map(token=>{
      const id=token.slice(1), n=Number(token[0]);
      if(!stock.includes(id) || required[id]) throw Error(token);
      required[id]=n;
      return quantity(goods[id],n,colored);
    });
    const last=parts.pop();
    const speech='Kaufe '+(parts.length ? parts.join(', ')+' und ' : '')+last+'.';
    return {required,speech};
  });
  return {stock,orders,capacity:10};
}
function shop(id,title,german,art,easy,hard,recipes) {
  const stock=easy.split(' ');
  const simple=stock.flatMap((key,i)=>[1+i%5,1+(i+2)%5].map(n=>n+key));
  return {id,title,german,art,items:goods,container:'korb',levels:{
    1:level(stock,simple,false),2:level(hard.split(' '),recipes,true)
  }};
}
export const shops=[
  shop('market','SUPERMARKET','SUPERMARKT','supermarkt',
    'roter-apfel banane gruene-birne ei erdbeere brot',
    'roter-apfel banane gruene-birne ei brot milchflasche wasser kaese butter gruener-apfel',[
      '2roter-apfel 3banane','1brot 2ei','3roter-apfel 2gruene-birne','2milchflasche 1brot',
      '1roter-apfel 2banane 3ei','2gruener-apfel 2wasser','1butter 3kaese',
      '1milchflasche 2gruener-apfel 1brot','6ei 1butter','2wasser 1kaese','3banane 1gruener-apfel'
    ]),
];
export const hints={missing:'Etwas fehlt.',short:'Das ist zu wenig.',excess:'Das ist zu viel.',color:'Die Farbe stimmt nicht.'};
