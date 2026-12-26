import {numbers} from './expandedVocabulary.js';

// Artwork id, dictionary form, plural, Czech, optional counting unit.
const units = {
  bottle:['die Flasche','Flaschen'], pack:['die Packung','Packungen'],
  piece:['das Stück','Stücke'], head:['der Kopf','Köpfe'],
  cup:['der Becher','Becher'], bar:['die Tafel','Tafeln']
};
const groups = {
  fruit:[
    ['roter-apfel','der Apfel','Äpfel','jablko'],
    ['gruene-birne','die Birne','Birnen','hruška'],
    ['banane','die Banane','Bananen','banán'],
    ['orange','die Orange','Orangen','pomeranč'],
    ['mandarine','die Mandarine','Mandarinen','mandarinka'],
    ['erdbeere','die Erdbeere','Erdbeeren','jahoda'],
    ['kirsche','die Kirsche','Kirschen','třešeň'],
    ['zitrone','die Zitrone','Zitronen','citron'],
    ['weintraube','die Weintraube','Weintrauben','bobule hroznového vína'],
    ['pflaume','die Pflaume','Pflaumen','švestka']
  ],
  food:[
    ['karotte','die Karotte','Karotten','mrkev'],
    ['gurke','die Gurke','Gurken','okurka'],
    ['tomate','die Tomate','Tomaten','rajče'],
    ['kartoffel','die Kartoffel','Kartoffeln','brambor'],
    ['paprika','die Paprika','Paprikas','paprika'],
    ['zwiebel','die Zwiebel','Zwiebeln','cibule'],
    ['salat','der Salat','Salate','salát'],
    ['brokkoli','der Brokkoli',null,'brokolice','head'],
    ['brot','das Brot','Brote','chléb'],
    ['broetchen','das Brötchen','Brötchen','houska'],
    ['ei','das Ei','Eier','vejce'],
    ['kaese','der Käse',null,'sýr','piece'],
    ['milchflasche','die Milch',null,'mléko','bottle'],
    ['butter','die Butter',null,'máslo','pack'],
    ['joghurt','der Joghurt','Joghurts','jogurt','cup'],
    ['wurst','die Wurst','Würste','uzenina'],
    ['tafel','die Schokolade','Schokoladen','čokoláda','bar'],
    ['keks','der Keks','Kekse','sušenka'],
    ['kuchen','der Kuchen','Kuchen','koláč','piece'],
    ['pizza','die Pizza','Pizzen','pizza'],
    ['nuss','die Nuss','Nüsse','ořech'],
    ['lebkuchen','der Lebkuchen','Lebkuchen','perník'],
    ['wasser','das Wasser',null,'voda','bottle'],
    ['saft','der Saft','Säfte','džus','bottle'],
    ['apfelsaft','der Apfelsaft','Apfelsäfte','jablečný džus','bottle'],
    ['orangensaft','der Orangensaft','Orangensäfte','pomerančový džus','bottle'],
    ['tee','der Tee','Tees','čaj','pack'],
    ['croissant','das Croissant','Croissants','croissant'],
    ['donut','der Donut','Donuts','kobliha s dírkou'],
    ['muffin','der Muffin','Muffins','muffin'],
    ['brezel','die Brezel','Brezeln','preclík']
  ],
  other:[
    ['kleiner-teddy','der Teddy','Teddys','medvídek'],
    ['fussball','der Fußball','Fußbälle','fotbalový míč'],
    ['puppe','die Puppe','Puppen','panenka'],
    ['auto','das Auto','Autos','auto'],
    ['zug','der Zug','Züge','vlak'],
    ['floete','die Flöte','Flöten','flétna'],
    ['springseil','das Springseil','Springseile','švihadlo'],
    ['geschenk','das Geschenk','Geschenke','dárek'],
    ['kerze','die Kerze','Kerzen','svíčka'],
    ['weihnachtskugel','die Weihnachtskugel','Weihnachtskugeln','vánoční koule'],
    ['stern','der Stern','Sterne','hvězda'],
    ['glocke','die Glocke','Glocken','zvon'],
    ['engel','der Engel','Engel','anděl']
  ],
  shop:[
    ['supermarkt','der Supermarkt','Supermärkte','supermarket'],
    ['geschaeft','das Geschäft','Geschäfte','obchod'],
    ['regal','das Regal','Regale','regál'],
    ['wagen','der Einkaufswagen','Einkaufswagen','nákupní vozík'],
    ['korb','der Einkaufskorb','Einkaufskörbe','nákupní košík'],
    ['kasse','die Kasse','Kassen','pokladna'],
    ['verkaeufer','der Verkäufer','Verkäufer','prodavač'],
    ['verkaeuferin','die Verkäuferin','Verkäuferinnen','prodavačka'],
    ['zettel','der Einkaufszettel','Einkaufszettel','nákupní seznam'],
    ['flasche','die Flasche','Flaschen','láhev'],
    ['packung','die Packung','Packungen','balení'],
    ['kuchen','das Stück','Stücke','kus'],
    ['einkauf','der Einkauf','Einkäufe','nákup'],
    ['einkauf','kaufen',null,'koupit'],['einkaufen','einkaufen',null,'nakupovat'],
    ['nehmen','nehmen',null,'vzít'],['legen','legen',null,'položit'],
    ['bringen','bringen',null,'přinést'],['bezahlen','bezahlen',null,'zaplatit'],
    ['zaehlen','zählen',null,'počítat'],['brauchen','brauchen',null,'potřebovat']
  ]
};
export const words = Object.entries(groups).flatMap(([group, entries]) =>
  entries.map(([art,de,plural,cs,unit]) => ({group,art,de,plural,cs,unit,kind:art,article:de.split(' ')[0]})));
export const goods = Object.fromEntries(words.filter(w=>w.group!=='shop').map(w=>[w.art,w]));
for (const [art,kind,color] of [['roter-apfel','roter-apfel','rot'],['gruener-apfel','roter-apfel','grün'],
  ['gruene-birne','gruene-birne','grün'],['gelbe-birne','gruene-birne','gelb'],['kerze','kerze','rot'],['auto','auto','blau']]) {
  goods[art]={...goods[kind],art,color};
}
export function quantity(item,n,colored=false) {
  const [de,plural] = item.unit ? units[item.unit] : [item.de,item.plural];
  const [article,noun] = de.split(' ');
  const one = n===1;
  const amount = one ? {der:'einen',die:'eine',das:'ein'}[article] : numbers[n].de;
  const ending = one ? {der:'en',die:'e',das:'es'}[article] : 'e';
  const adjective = colored && item.color ? item.color+ending+' ' : '';
  return amount+' '+adjective+(one?noun:plural)+(item.unit?' '+item.de.slice(4):'');
}
