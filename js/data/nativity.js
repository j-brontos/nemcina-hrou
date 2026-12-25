// Fourth field reserves a card for guided listening when it could have multiple matches.
export const nativity = {
  id:'nativity', title:'BETLÉM', german:'die Weihnachtskrippe',
  words:[
    ['Maria','Marie','maria'], ['Josef','Josef','josef'], ['das Jesuskind','Ježíšek','jesuskind'],
    ['der Engel','anděl','engel'], ['der Esel','osel','esel'], ['der Ochse','vůl','ochse'],
    ['das Schaf','ovce','schaf'], ['der Hirte','pastýř','hirte'], ['die Krippe','jesličky','krippe'],
    ['der Stall','stáj','stall'], ['das Stroh','sláma','stroh'], ['der Stern','hvězda','stern'],
    ['die Weihnachtskrippe','betlém','weihnachtskrippe'],
    ['die Heiligen Drei Könige','tři králové','koenige'], ['das Kamel','velbloud','kamel'],
    ['das Geschenk','dárek','geschenk']
  ],
  phrases:[
    ['der kleine Esel','malý osel','esel'], ['der braune Ochse','hnědý vůl','ochse'],
    ['das weiße Schaf','bílá ovce','schaf'], ['der helle Stern','jasná hvězda','hell',true],
    ['der goldene Stern','zlatá hvězda','stern',true], ['der kleine Stall','malá stáj','stall'],
    ['das gelbe Stroh','žlutá sláma','stroh'], ['das kleine Jesuskind','malý Ježíšek','jesuskind'],
    ['die drei Könige','tři králové','koenige'], ['der weiße Engel','bílý anděl','engel'],
    ['der Stern von Bethlehem','betlémská hvězda','bethlehem'],
    ['Das Jesuskind liegt in der Krippe.','Ježíšek leží v jesličkách.','kind-krippe',true],
    ['Maria sitzt neben der Krippe.','Marie sedí vedle jesliček.','maria-krippe',true],
    ['Josef steht neben Maria.','Josef stojí vedle Marie.','paar',true],
    ['Der Esel steht im Stall.','Osel stojí ve stáji.','esel-stall',true],
    ['Der Ochse steht neben dem Esel.','Vůl stojí vedle osla.','tiere',true],
    ['Das Schaf steht vor dem Stall.','Ovce stojí před stájí.','schaf-stall',true],
    ['Der Engel fliegt über dem Stall.','Anděl letí nad stájí.','engel-stall',true],
    ['Der Stern leuchtet.','Hvězda září.','hell',true],
    ['Der Stern ist über dem Stall.','Hvězda je nad stájí.','stern-stall',true],
    ['Der Hirte kommt zum Stall.','Pastýř přichází ke stáji.','hirte-stall',true],
    ['Die drei Könige bringen Geschenke.','Tři králové přinášejí dárky.','koenige',true],
    ['Maria und Josef sind beim Jesuskind.','Marie a Josef jsou u Ježíška.','familie',true],
    ['Das Jesuskind schläft.','Ježíšek spí.','schlafkind',true]
  ]
};

// Hit areas in percent of the fixed 1000 x 1100 artwork. Roof denotes the stable.
// Basic rounds name each item. Advanced rounds use a question or an imperative.
export const hotspots = [
  ['engel',16,14,22,23,'Zeig mir den Engel.'],
  ['stern',50,7,23,14,'Wo ist der Stern?'],
  ['stall',49,24,46,16,'Zeig mir den Stall.'],
  ['kamel',88,32,22,21,'Wo ist das Kamel?'],
  ['hirte',10,51,19,29,'Zeig mir den Hirten.'],
  ['maria',30,46,20,27,'Wo ist Maria?'],
  ['jesuskind',50,48,19,14,'Zeig mir das Jesuskind.','Wo liegt das Jesuskind?'],
  ['krippe',50,61,19,12,'Zeig mir die Krippe.'],
  ['josef',69,45,19,28,'Wo ist Josef?'],
  ['ochse',89,56,21,19,'Zeig mir den Ochsen.'],
  ['esel',13,74,24,20,'Zeig mir den Esel.'],
  ['schaf',84,77,27,19,'Wo ist das Schaf?'],
  ['koenige',45,84,36,29,'Wo sind die drei Könige?'],
  ['geschenk',87,93,19,14,'Zeig mir das Geschenk.'],
  ['stroh',13,92,23,15,'Wo ist das Stroh?']
].map(([id,x,y,w,h,...prompts])=>({id,x,y,w,h,prompts,word:nativity.words.find(row=>row[2]===id)[0]}));

export const nativityReading = {
  title:'BETLÉM – DIE WEIHNACHTSKRIPPE',
  lines:nativity.phrases.filter(([de])=>de.endsWith('.')).map(([de])=>de)
};
nativityReading.speech = nativityReading.lines.join(' ');
