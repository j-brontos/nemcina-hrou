import {PlacementGame} from './PlacementGame.js';
import {assignmentRound,assignmentTopics} from '../data/numberAssignment.js';
import {numbers} from '../data/expandedVocabulary.js';

export class NumberAssignmentGame extends PlacementGame {
  roundId=0;
  advanced=false;
  finished=false;

  get pools() {
    const {topics,pictureRenderer}=this.context;
    return this.catalog ??= assignmentTopics(topics,pictureRenderer.images);
  }

  generateRound() {
    const {state,shuffled}=this.context;
    const topic=state.topicIndex;
    const round=assignmentRound(this.pools.get(topic),state.difficulty,this.advanced,shuffled);
    this.round={...round,topic,id:++this.roundId};
    this.placementRound=round.tasks;
    this.available=new Set(round.tiles);
    this.finished=false;
    this.resetPlacement();
  }

  get current() { return this.placementRound[this.placementStep]; }
  placementSpeech() { return this.current?.text ?? ''; }

  prompt() {
    this.context.el('message').textContent='NEJDŘÍV ČÍSLO, POTOM OBRÁZEK';
    this.context.speak(this.placementSpeech());
  }

  renderPlacement() {
    const {el,paintPicture}=this.context;
    for(const id of ['positionBoard','sceneCanvas','choices','next','spokenText','numberFinish']) el(id).classList.add('hide');
    for(const id of ['placementArea','listen','placementChoices']) el(id).classList.remove('hide');
    el('heading').textContent='PŘIŘAĎ SPRÁVNÉ ČÍSLO';
    this.updateProgress();
    const board=el('placementBoard'), tray=el('placementChoices');
    board.replaceChildren();
    tray.replaceChildren();
    board.classList.toggle('smallRound',this.round.targets.length<=6);
    for(const {word,id} of this.round.targets) {
      const button=document.createElement('button');
      button.className='placementTarget numberPicture';
      button.dataset.dir=id;
      button.setAttribute('aria-label',word[0].toLocaleUpperCase('de-DE'));
      paintPicture(button,word);
      button.addEventListener('click',()=>this.placeSelected(id,button));
      board.append(button);
    }
    for(const value of this.round.tiles) {
      const button=document.createElement('button');
      button.className='placementItem numberTile';
      button.dataset.object=value;
      button.textContent=value;
      button.setAttribute('aria-pressed','false');
      button.addEventListener('click',()=>this.selectPlacement(value,button));
      this.bindDrag(button,value);
      tray.append(button);
    }
  }

  selectPlacement(value,button) {
    super.selectPlacement(value,button);
    for(const tile of this.context.el('placementChoices').querySelectorAll('button'))
      tile.setAttribute('aria-pressed',String(Number(tile.dataset.object)===this.placementSelected));
  }

  rejectPlacement(result,value,dir,target) {
    const {playWrong,el}=this.context;
    if(result==='object' || result==='both') {
      const tile=el('placementChoices').querySelector('[data-object="'+value+'"]');
      playWrong(numbers[value].de,{highlight:tile});
    } else {
      playWrong(this.round.targets.find(t=>t.id===dir).word[0],{highlight:target});
    }
  }

  markPlacement(value,target) {
    const badge=document.createElement('span');
    badge.className='numberBadge';
    badge.textContent=value;
    target.append(badge);
    target.classList.add('correct');
    target.setAttribute('aria-label',target.getAttribute('aria-label')+' – '+value);
  }

  finishPlacement() {
    if(this.finished) return;
    this.finished=true;
    const {el,speak}=this.context;
    el('numberFinish').classList.remove('hide');
    for(const id of ['placementChoices','listen','spokenText']) el(id).classList.add('hide');
    el('message').textContent='VŠECHNA ČÍSLA JSOU NA MÍSTĚ!';
    speak('Sehr gut!',{once:true,showWord:false});
  }
}
