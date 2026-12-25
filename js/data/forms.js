import {colors,numbers} from './expandedVocabulary.js';

const counted = (n,color,plural,cs,art) => {
  const adjective = colors.find(c=>c.de===color).adjective;
  return [numbers[n].de+' '+adjective+' '+plural,cs,art+n];
};

export const forms = {
  id:'forms', title:'TVARY', german:'Formen',
  words:[
    ['der Kreis','kruh','kreis'], ['das Dreieck','trojúhelník','dreieck'],
    ['das Quadrat','čtverec','quadrat'], ['das Rechteck','obdélník','rechteck'],
    ['der Stern','hvězda','stern'], ['das Herz','srdce','herz'],
    ['der Strich','čára','strich'], ['der Punkt','tečka','punkt'], ['das Muster','vzor','muster']
  ],
  phrases:[
    ['ein rotes Dreieck','červený trojúhelník','dreieck'], ['ein grüner Kreis','zelený kruh','kreis'],
    ['ein blaues Quadrat','modrý čtverec','quadrat'], ['ein gelber Stern','žlutá hvězda','stern'],
    counted(2,'rot','Herzen','dvě červená srdce','herz'),
    counted(3,'grün','Kreise','tři zelené kruhy','kreis'),
    counted(4,'blau','Quadrate','čtyři modré čtverce','quadrat')
  ]
};
