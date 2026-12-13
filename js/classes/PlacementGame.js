import { BaseGame } from "./BaseGame.js";

export class PlacementGame extends BaseGame {
constructor(context){super(context);}

placementRound=[];
placementStep=0;
placementScore=0;
placementDone=false;
placementSelected=null;
placementLocked=false;
placementPointer=null;
placementSpeech(){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;

 const q=this.placementRound[this.placementStep],o=placementObjects[q.object];
 return "Lege "+o.article+" "+(state.difficulty===2?o.adjective+" ":"")+o.noun+" "+placementPhrases[q.dir]+".";
}
startPlacement(){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;

 const objects=shuffled(placementObjects.map((_,i)=>i));
 this.placementRound=shuffled(positionDirections).map((dir,i)=>({dir:dir.id,object:objects[i]}));this.placementStep=0;this.placementScore=0;renderPlacement();
}
renderPlacement(){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;

 stopAudio();state.audioBusy=false;this.placementLocked=false;this.placementDone=false;this.placementSelected=null;this.placementPointer=null;
 el("positionBoard").classList.add("hide");el("sceneCanvas").classList.add("hide");el("choices").classList.add("hide");
 el("placementArea").classList.remove("hide");el("listen").classList.remove("hide");el("spokenText").classList.add("hide");
 el("heading").textContent="KAM TO PATŘÍ?";
 el("count").textContent=(this.placementStep+1)+" / "+this.placementRound.length;el("stars").textContent=this.placementScore;
 el("bar").style.width=this.placementStep/this.placementRound.length*100+"%";el("next").classList.add("hide");el("message").textContent="POSLOUCHEJ A PŘESUŇ";
 const q=this.placementRound[this.placementStep],board=el("placementBoard"),choices=el("placementChoices");
 board.replaceChildren();choices.replaceChildren();
 choices.classList.toggle("level2", state.difficulty === 2);
 positionDirections.forEach(d=>{
  const target=document.createElement("button");target.className="positionCell placementTarget";target.dataset.dir=d.id;
  target.setAttribute("aria-label",d.label);target.textContent=({oben:"↑",unten:"↓",links:"←",rechts:"→",mitte:"•"})[d.id];
  target.addEventListener("click",()=>placeSelected(d.id,target));
  board.appendChild(target);
 });
 shuffled(this.placementRound.map(q=>q.object)).forEach(i=>{
  const b=document.createElement("button");b.className="placementItem";b.innerHTML=placementPicture(placementObjects[i]);
  b.dataset.object=String(i);b.setAttribute("aria-label",placementObjects[i].noun==="Fußball"?"fotbalový míč – Fußball":placementObjects[i].noun);
  b.addEventListener("click",()=>selectPlacement(i,b));
  b.addEventListener("pointerdown",e=>{if(this.placementLocked||this.placementDone)return;b.setPointerCapture(e.pointerId);this.placementPointer={id:e.pointerId,x:e.clientX,y:e.clientY,i,button:b,moved:false};});
  b.addEventListener("pointermove",e=>{if(!this.placementPointer||this.placementPointer.id!==e.pointerId)return;
   if(Math.hypot(e.clientX-this.placementPointer.x,e.clientY-this.placementPointer.y)>12){this.placementPointer.moved=true;this.placementSelected=i;b.classList.add("selected");}
   if(this.placementPointer.moved){document.querySelectorAll(".placementTarget").forEach(t=>t.classList.toggle("hover",!!targetAt(e.clientX,e.clientY)&&t===targetAt(e.clientX,e.clientY)));}});
  b.addEventListener("pointerup",e=>{if(!this.placementPointer||this.placementPointer.id!==e.pointerId)return;
   const moved=this.placementPointer.moved;this.placementPointer=null;document.querySelectorAll(".placementTarget").forEach(t=>t.classList.remove("hover"));
   if(moved){const t=targetAt(e.clientX,e.clientY);if(t)placeSelected(t.dataset.dir,t);}});
  b.addEventListener("pointercancel",()=>{this.placementPointer=null;document.querySelectorAll(".placementTarget").forEach(t=>t.classList.remove("hover"))});
  choices.appendChild(b);
 });
 speak(placementSpeech());
}
targetAt(x,y){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;
return [...document.querySelectorAll(".placementTarget")].find(t=>{const r=t.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})}
selectPlacement(i,b){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;
if(this.placementLocked||this.placementDone)return;this.placementSelected=i;el("placementChoices").querySelectorAll(".placementItem").forEach(x=>x.classList.toggle("selected",x===b))}
placeSelected(dir,target){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;

 if(this.placementSelected===null||this.placementLocked||this.placementDone||target.disabled)return;
 const q=this.placementRound[this.placementStep],selected=this.placementSelected;
 const item=el("placementChoices").querySelector('[data-object="'+selected+'"]');
 if(selected===q.object&&dir===q.dir){
  this.placementDone=true;this.placementScore++;target.innerHTML=placementPicture(placementObjects[selected]);target.classList.add("correct");target.disabled=true;item?.remove();this.placementSelected=null;
  el("stars").textContent=this.placementScore;el("bar").style.width=(this.placementStep+1)/this.placementRound.length*100+"%";
  giveFeedback(true);scheduleAdvance();el("next").textContent=this.placementStep===this.placementRound.length-1?"VÝSLEDEK":"DÁL";el("next").classList.remove("hide");
 }else{
  const wrongWord=selected!==q.object?placementObjects[selected].noun:({oben:"oben",unten:"unten",links:"links",rechts:"rechts",mitte:"in der Mitte"})[dir];
  this.placementLocked=false;playWrong(wrongWord,{highlight:target});
 }
}
nextPlacement(){
const { stopAudio, speak, playWrong, giveFeedback, placementPicture, placementSpeech, startPlacement, renderPlacement, targetAt, selectPlacement, placeSelected, nextPlacement, scheduleAdvance, next, finishGame, el, shuffled, positionDirections, placementObjects, placementPhrases, state } = this.context;
if(!this.placementDone)return;this.placementStep++;if(this.placementStep<this.placementRound.length){stopAudio();state.audioBusy=false;this.placementDone=false;this.placementLocked=false;this.placementSelected=null;this.placementPointer=null;el("count").textContent=(this.placementStep+1)+" / "+this.placementRound.length;el("next").classList.add("hide");el("message").textContent="POSLOUCHEJ A PŘESUŇ";speak(placementSpeech());}else{state.score=this.placementScore;finishGame(this.placementRound.length)}}
}
