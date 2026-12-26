import {BaseGame} from './BaseGame.js';
import {CollectionEngine} from './CollectionEngine.js';
import {shops,hints,assortments} from '../data/shoppingScenarios.js';

export class ShoppingGame extends BaseGame {
  get task() { return this.round?.order.speech ?? ''; }

  bind() {
    const {el,display}=this.context;
    for (const shop of shops) {
      const button=document.createElement('button');
      button.className='paintTheme';
      button.dataset.shop=shop.id;
      button.title=shop.german;
      button.append(this.image(shop.art),shop.title);
      button.addEventListener('click',()=>this.start(shop));
      el('shopThemes').append(button);
    }
    el('otherShop').addEventListener('click',()=>{
      display('home');
      el('shopMenu').scrollIntoView({block:'center'});
    });
    el('checkout').addEventListener('click',()=>this.checkout());
    const area=el('shopArea');
    area.addEventListener('click',e=>{
      const button=e.target.closest('[data-good]');
      if(button && (!e.detail || button!==this.suppress)) this.move(button);
    });
    area.addEventListener('pointerdown',e=>{
      const button=e.target.closest('[data-good]');
      if(!button || !e.isPrimary || e.button!==0 || this.round?.phase!=='collect') return;
      this.suppress=null;
      button.setPointerCapture(e.pointerId);
      this.drag={button,id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    area.addEventListener('pointermove',e=>{
      const d=this.drag;
      if(!d || d.id!==e.pointerId) return;
      if(!d.ghost && Math.hypot(e.clientX-d.x,e.clientY-d.y)<8) return;
      if(!d.ghost) {
        d.ghost=d.button.firstChild.cloneNode();
        d.ghost.className='shopGhost';
        document.body.append(d.ghost);
        this.suppress=d.button;
      }
      d.ghost.style.left=e.clientX+'px';
      d.ghost.style.top=e.clientY+'px';
    });
    area.addEventListener('pointerup',e=>{
      const d=this.drag;
      if(!d || d.id!==e.pointerId) return;
      const zone=d.button.closest('#basket')?'#shelves':'#basket';
      this.cancelDrag();
      if(d.ghost && document.elementFromPoint(e.clientX,e.clientY)?.closest(zone)) this.move(d.button);
    });
    for(const event of ['pointercancel','lostpointercapture']) area.addEventListener(event,e=>{
      if(this.drag?.id===e.pointerId) this.cancelDrag();
    });
  }

  cancelDrag() {
    this.drag?.ghost?.remove();
    this.drag=null;
  }

  destroy() {
    super.destroy();
    this.cancelDrag();
    this.round=null;
    this.suppress=null;
  }

  image(id) {
    const image=document.createElement('img');
    image.src=this.context.pictureRenderer.images.urlForId(id);
    image.alt='';
    image.draggable=false;
    return image;
  }

  product(id,remove=false) {
    const item=this.shop.items[id];
    const button=document.createElement('button');
    button.dataset.good=id;
    const name={ 'roter-apfel':'ČERVENÉ JABLKO','gruener-apfel':'ZELENÉ JABLKO','gelbe-birne':'ŽLUTÁ HRUŠKA','gruene-birne':'ZELENÁ HRUŠKA' };
    button.setAttribute('aria-label',(remove?'ODEBRAT ':'PŘIDAT ')+(name[id] ?? item.cs.toUpperCase()));
    button.append(this.image(id));
    return button;
  }

  start(shop=this.shop) {
    const {display,state,el,shuffled}=this.context;
    display('game');
    state.reset();
    this.shop=shop;
    const [scenario]=shuffled([shop,...assortments.filter(s=>s.id===shop.id)]);
    this.round=new CollectionEngine(scenario,state.difficulty,shuffled);
    for(const id of ['choices','next','placementArea','positionBoard','sceneCanvas']) el(id).classList.add('hide');
    for(const id of ['shopArea','listen']) el(id).classList.remove('hide');
    el('heading').textContent='NAKUPOVÁNÍ · '+shop.title;
    const shelf=el('shelves');
    shelf.style.setProperty('--across',Math.ceil(this.round.stock.length/2));
    shelf.replaceChildren(...this.round.stock.map(id=>this.product(id)));
    this.prompt();
  }

  prompt() {
    const {speak,el}=this.context;
    el('shopArea').classList.remove('paid');
    el('message').textContent='';
    el('basket').replaceChildren();
    this.progress();
    speak(this.task);
  }

  progress() {
    const {state,el}=this.context;
    const {score,orders}=this.round;
    state.score=score;
    el('stars').textContent=score;
    el('count').textContent=score+' / '+orders.length;
    el('bar').style.width=100*score/orders.length+'%';
  }

  move(button) {
    const {el,clearWrongHighlight,stopAudio,showWord}=this.context;
    const basket=el('basket'), id=button.dataset.good;
    const remove=button.parentElement===basket;
    if(!this.round?.change(id,remove)) {
      if(this.round?.phase==='collect') el('message').textContent='KOŠÍK JE PLNÝ';
      return;
    }
    if(basket.classList.contains('wrong')) {
      stopAudio();
      clearWrongHighlight();
      showWord(this.task);
    }
    el('message').textContent='';
    const start=button.getBoundingClientRect();
    const target=remove ? el('shelves').querySelector('[data-good="'+id+'"]') : this.product(id,true);
    if(remove) button.remove(); else basket.append(target);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const end=target.getBoundingClientRect();
      target.firstChild.animate([
        {transform:'translate('+(start.x-end.x)+'px,'+(start.y-end.y)+'px) scale(1.16)'},
        {transform:'none'}
      ],{duration:210,easing:'ease-out'});
    }
  }

  checkout() {
    const {el,playWrong,giveFeedback,scheduleAdvance}=this.context;
    const errors=this.round?.checkout();
    if(!errors) return;
    this.cancelDrag();
    if(errors.length) {
      const basket=el('basket');
      for(const button of basket.children) button.classList.toggle('bad',errors.some(e=>e.id===button.dataset.good));
      const first=errors[0];
      playWrong(hints[first.type] ?? this.shop.items[first.id].de,{highlight:basket});
      return;
    }
    this.progress();
    el('shopArea').classList.add('paid');
    giveFeedback(true);
    scheduleAdvance();
  }

  advance() {
    if(!this.round?.advance()) return;
    if(this.round.phase==='finished') this.context.finishGame(this.round.orders.length);
    else this.prompt();
  }
}
