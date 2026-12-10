import { BaseGame } from './BaseGame.js';
import { coloringRound } from '../data/coloringScenes.js';
import { colors } from '../data/expandedVocabulary.js';

const palette = new Map(colors.map(color => [color.de,color.hex]));
const extraColors = ['schwarz','blau','orange','hellblau','hellgrün','rot','grau','braun','weiß','gelb','grün'];
export class ColoringGame extends BaseGame {
  async start(scene) {
    const {el, state, shuffled, display} = this.context;
    display('game');
    const generation = this.generation;
    this.scene = scene;
    this.round = coloringRound(scene,state.difficulty,shuffled);
    this.index = 0;
    this.selected = null;
    this.locked = true;
    for(const id of ['choices','sceneCanvas','positionBoard','placementArea','next','paintFinished']) el(id).classList.add('hide');
    for(const id of ['paintArea','listen','paintPalette']) el(id).classList.remove('hide');
    el('heading').textContent = 'MALE AUS! – '+scene.title;
    el('paintDrawing').replaceChildren();
    el('paintPalette').replaceChildren();
    this.prompt();
    try {
      const response = await fetch(scene.file);
      if (!response.ok) throw Error('scene');
      const svg = new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement;
      if (this.generation !== generation) return;
      if (svg.localName !== 'svg') throw Error('svg');
      const active = new Set(this.round.map(q=>q.item.id));
      for (const item of scene.objects) {
        const g = svg.querySelector('#'+item.id);
        if (!active.has(item.id)) { g.remove(); continue; }
        g.setAttribute('role','button');
        g.setAttribute('tabindex','0');
        g.setAttribute('aria-label',item.noun);
        g.setAttribute('class','paintObject');
        g.addEventListener('click',()=>this.answer(item,g));
        g.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' ') { event.preventDefault(); this.answer(item,g); }
        });
      }
      el('paintDrawing').replaceChildren(svg);
      for (const group of svg.querySelectorAll('.paintObject')) {
        const bounds=group.getBBox();
        const scale=group.getScreenCTM().a;
        const width=Math.max(bounds.width,44/scale), height=Math.max(bounds.height,44/scale);
        const hit=document.createElementNS(svg.namespaceURI,'rect');
        for(const [key,value] of Object.entries({x:bounds.x+(bounds.width-width)/2,y:bounds.y+(bounds.height-height)/2,width,height,fill:'transparent',stroke:'none'})) hit.setAttribute(key,value);
        group.prepend(hit);
      }
      this.makePalette();
      this.locked = false;
    } catch {
      if (this.generation===generation) el('message').textContent='OBRÁZEK SE NENAČETL. KLEPNI NA ZNOVU.';
    }
  }
  get task() { return this.round?.[this.index]?.speech || ''; }
  prompt() {
    const {el,speak}=this.context;
    el('count').textContent=(this.index+1)+' / '+this.round.length;
    el('stars').textContent=this.index;
    el('bar').style.width=(100*this.index/this.round.length)+'%';
    el('message').textContent='VYBER BARVU A KLEPNI NA OBRÁZEK';
    speak(this.task);
  }
  makePalette() {
    const {el,state,shuffled}=this.context;
    const choices=new Set(this.round.map(q=>q.color));
    if(state.difficulty===2) for(const color of shuffled(extraColors)) {
      if(choices.size>=8) break;
      choices.add(color);
    }
    for(const color of shuffled([...choices])) {
      const button=document.createElement('button');
      button.type='button';
      button.style.setProperty('--swatch',palette.get(color));
      button.setAttribute('aria-label',color);
      button.setAttribute('aria-pressed','false');
      button.addEventListener('click',()=>{
        if(this.locked) return;
        this.selected=color;
        for(const b of el('paintPalette').children) b.setAttribute('aria-pressed',String(b===button));
      });
      el('paintPalette').append(button);
    }
  }
  answer(item,group) {
    const {el,playWrong,giveFeedback,speak}=this.context;
    if(this.locked || !this.selected) return;
    const q=this.round[this.index];
    if(item.id!==q.item.id || this.selected!==q.color) {
      playWrong(item.id!==q.item.id ? item.noun : this.selected,{highlight:group});
      return;
    }
    this.locked=true;
    group.setAttribute('fill',palette.get(q.color));
    group.classList.add('painted');
    group.setAttribute('aria-label',item.noun+' – '+q.color);
    el('stars').textContent=this.index+1;
    el('bar').style.width=(100*(this.index+1)/this.round.length)+'%';
    giveFeedback(true);
    this.defer(()=>{
      this.index++;
      if(this.index===this.round.length) {
        el('paintPalette').classList.add('hide');
        el('paintFinished').classList.remove('hide');
        el('listen').classList.add('hide');
        el('message').textContent='OBRÁZEK JE HOTOVÝ!';
        speak('Sehr gut!');
        return;
      }
      this.locked=false;
      this.selected=null;
      for(const b of el('paintPalette').children) b.setAttribute('aria-pressed','false');
      this.prompt();
    },3000);
  }
}
