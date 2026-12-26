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
  shop('produce','OVOCE A ZELENINA','OBST UND GEMÜSE','karotte',
    'gruene-birne karotte tomate zitrone gurke kirsche',
    'roter-apfel gruener-apfel gruene-birne gelbe-birne karotte tomate gurke erdbeere paprika zitrone',[
      '1roter-apfel 2gruener-apfel','2gelbe-birne 3karotte','1gruene-birne 1gurke 2tomate',
      '3erdbeere 1zitrone','2paprika 1gurke','6karotte 1gruener-apfel','2zitrone 2gelbe-birne',
      '1roter-apfel 2tomate 3erdbeere','3gruener-apfel 1gruene-birne','1paprika 2karotte'
    ]),
  shop('bakery','PEKÁRNA','BÄCKEREI','broetchen',
    'brot broetchen keks brezel croissant muffin',
    'brot broetchen croissant muffin brezel kuchen donut keks',[
      '1brot 2broetchen','2croissant 1muffin','1brezel 2kuchen','2donut 1keks 2broetchen',
      '6keks 1brot','2muffin 3brezel','1kuchen 2croissant','1brot 2muffin 1donut',
      '3broetchen 2keks','1donut 2brezel'
    ]),
  shop('toys','HRAČKÁŘSTVÍ','SPIELZEUGLADEN','kleiner-teddy',
    'kleiner-teddy fussball puppe auto zug floete',
    'kleiner-teddy fussball puppe auto zug floete springseil',[
      '2kleiner-teddy 1puppe','1auto 2fussball','1zug 1auto 1puppe','2springseil 1floete',
      '2auto 3kleiner-teddy','1puppe 2floete','3fussball 1zug','2puppe 1kleiner-teddy 2auto',
      '1springseil 6fussball','2zug 1kleiner-teddy'
    ]),
  shop('christmas','VÁNOČNÍ OBCHOD','WEIHNACHTSLADEN','geschenk',
    'geschenk kerze weihnachtskugel lebkuchen stern glocke',
    'geschenk kerze weihnachtskugel lebkuchen stern glocke engel nuss',[
      '1geschenk 2kerze','2weihnachtskugel 1stern','2lebkuchen 1glocke','1engel 3stern',
      '2kerze 1glocke 2nuss','6nuss 1geschenk','2geschenk 1engel','1kerze 2lebkuchen',
      '1stern 2nuss 1engel','1weihnachtskugel 1kerze'
    ]),
];
export const hints={missing:'Etwas fehlt.',short:'Das ist zu wenig.',excess:'Das ist zu viel.',color:'Die Farbe stimmt nicht.'};

// Additional seasonal assortments use the same shop selector and rules.
export const assortments=[
  shop('market','SUPERMARKET','SUPERMARKT','supermarkt',
    'pizza wurst joghurt saft tee tafel',
    'apfelsaft orangensaft pizza wurst joghurt tafel tee wasser milchflasche ei',[
      '2apfelsaft 1pizza','1orangensaft 3ei','2wurst 1tafel','1tee 1wasser',
      '1joghurt 1pizza','2milchflasche 1wurst','2pizza 1tafel 2ei','1tee 2joghurt',
      '2wasser 1orangensaft','1apfelsaft 1milchflasche'
    ]),
  shop('produce','OVOCE A ZELENINA','OBST UND GEMÜSE','karotte',
    'orange pflaume kartoffel zwiebel salat brokkoli',
    'pflaume mandarine weintraube kartoffel zwiebel salat brokkoli roter-apfel gruener-apfel kirsche',[
      '1salat 2zwiebel','2brokkoli 3kartoffel','3pflaume 1mandarine','1roter-apfel 2kirsche',
      '2gruener-apfel 1salat','2mandarine 3weintraube','2zwiebel 1brokkoli',
      '1salat 2kartoffel 1roter-apfel','1gruener-apfel 3pflaume','3kirsche 1weintraube'
    ])
];
