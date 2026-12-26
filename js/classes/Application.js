import { lessonPreviews, rhymePreviews } from "../data/interfaceArt.js";

export class Application {
constructor(context){this.context=context;}


cancelAdvance(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
if(state.advanceTimer!==null){clearTimeout(state.advanceTimer);state.advanceTimer=null}}
scheduleAdvance(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
cancelAdvance();state.advanceTimer=setTimeout(()=>{state.advanceTimer=null;if(!el("game").classList.contains("hide"))next()},3000)}
showWord(word){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
if(el("game").classList.contains("hide"))return;
const label = el("spokenWords");
const upper = word.toLocaleUpperCase("de-DE");
const article = state.mode==="explore" && /^(der|die|das) /.exec(word);
if(article){
  const prefix=document.createElement("span");
  prefix.dataset.article=article[1];
  prefix.textContent=upper.slice(0,3);
  label.replaceChildren(prefix, upper.slice(3));
} else label.textContent=upper;
el("spokenText").classList.remove("hide")}
currentTaskSpeech(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;

 if(state.mode==="shopping")return this.context.shoppingGame.task;
 if(state.mode==="assignment")return this.context.numberGame.placementSpeech();
 if(state.mode==="paint")return this.context.coloringGame.task;
 if(state.mode==="placement")return placementSpeech();
 if(state.mode==="position")return positionSpeech();
 if(state.mode==="scene")return sceneGame.task;
 if(state.mode==="quiz")return state.round[state.step]?.[0]||"";
 return "";
}
playInstructions(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
speak(gameInstructions[state.mode],{once:true,showWord:false})}
display(id){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
if (!el("home").classList.contains("hide")) {
  this.homeScroll = window.scrollY;
  this.homeControl = document.activeElement;
}
el("shopArea").classList.add("hide");
document.body.classList.toggle("shopping",id==="game" && state.mode==="shopping");
el("otherShop").classList.toggle("hide",id!=="finish" || state.mode!=="shopping");
el("paintArea").classList.add("hide");
for(const game of [this.context.shoppingGame,this.context.numberGame,this.context.coloringGame,this.context.quizGame,this.context.exploreGame,this.context.memoryGame,this.context.sceneGame,this.context.positionGame,this.context.placementGame])game.destroy();clearWrongHighlight();cancelAdvance();clearTimeout(state.wrongAnswerWatchdog);state.wrongAnswerWatchdog=null;stopAudio();state.audioBusy=false;if(id!=="game")el("spokenText").classList.add("hide");for(const name of ["home","game","finish","rhymes"])el(name).classList.toggle("hide",name!==id);if(id!=="game"){el("positionBoard").classList.add("hide");el("placementArea").classList.add("hide")}
document.body.dataset.screen = id;
document.body.classList.toggle("assigning",id==="game" && state.mode==="assignment");
el("placementChoices").classList.remove("hide");
el("numberFinish").classList.add("hide");
el("game").dataset.mode = state.mode;
const focus = id === "home" ? this.homeControl : el(id).querySelector("button");
focus?.focus({preventScroll: true});
window.scrollTo(0, id === "home" ? this.homeScroll || 0 : 0);
}
topicsUI(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
const area = el("topics");
area.replaceChildren();
const assignment=state.mode==="assignment";
const list=topics.map((topic,index)=>({topic,index}));
if(assignment) list.unshift({topic:{title:"SMÍŠENÁ SLOVNÍ ZÁSOBA"},index:-1});
list.forEach(({topic,index})=>{
  if(assignment && !this.context.numberGame.pools.has(index))return;
  const button = document.createElement("button");
  button.className = "topic";
  const picture = document.createElement("span");
  const entries = index===-1 ? [["der Apfel"],["der Stern"],["der Esel"]] : lessonPreviews[index];
  button.dataset.topic=index;
  picture.className = entries.length > 1 ? "picture multi" : "picture";
  for (const word of entries) {
    const part = document.createElement("span");
    part.className = "learnPart";
    this.context.paintPicture(part, word);
    picture.appendChild(part);
  }
  const label = document.createElement("span");
  label.textContent = topic.title;
  button.append(picture, label);
  button.addEventListener("click", () => start(index));
  area.appendChild(button);
});
}

start(i){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
if(state.mode==="assignment"){
  state.topicIndex=i;
  state.reset();
  display("game");
  this.context.numberGame.startPlacement();
  return;
}
clearWrongHighlight();cancelAdvance();stopAudio();state.audioBusy=false;state.topicIndex=i;state.reset(shuffled(itemsForTopic(i)).slice(0,6));display("game");if(state.mode==="position")startPosition();else if(state.mode==="placement")startPlacement();else if(state.mode==="memory")startMemory();else if(state.mode==="explore")renderExplore();else if(state.mode==="scene")startScene();else{render();speak(state.round[state.step][0])}}
next(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
clearWrongHighlight();cancelAdvance();stopAudio();state.audioBusy=false;if(state.mode==="shopping"){this.context.shoppingGame.advance();return}if(state.mode==="assignment"){this.context.numberGame.nextPlacement();return}if(state.mode==="placement"){nextPlacement();return}if(state.mode==="position"){nextPosition();return}if(state.mode==="scene"){nextScene();return}if(state.mode==="memory"){state.score=memoryGame.pairsFound;finishGame(4);return}state.step++;if(state.step<state.round.length){render();speak(state.round[state.step][0]);return}el("bar").style.width="100%";try{const key="nemcina-hrou-"+state.difficulty+"-"+state.topicIndex;localStorage.setItem(key,String(Math.max(state.score,Number(localStorage.getItem(key)||0))))}catch(e){}el("result").textContent=state.score+" / "+state.round.length;display("finish");speak("Sehr gut!")}
startPositionFromHome(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
stopAudio();display("game");if(state.mode==="placement")startPlacement();else startPosition()}
setDifficulty(value){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
state.difficulty=value;el("numberRange").classList.toggle("hide",state.mode!=="assignment" || value!==2);stopAudio();for(const n of [1,2]){const button=el("level"+n);button.classList.toggle("active",n===value);button.setAttribute("aria-pressed",String(n===value))}el("levelHelp").textContent=value===1?"JEDNODUCHÁ SLOVÍČKA A OBRÁZKY":"BAREVNÉ LISTY, ČERNÝ KLOBOUK, SLUNCE SVÍTÍ A DALŠÍ VĚTY"}
finishGame(total){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;
el("result").textContent=state.score+" / "+total;display("finish");speak("Sehr gut!")}
showRhymes(){
const { audioManager, memoryGame, sceneGame, placementGame, stopAudio, speak, clearWrongHighlight, itemsForTopic, render, renderExplore, startMemory, startScene, nextScene, startPosition, positionSpeech, nextPosition, placementSpeech, startPlacement, nextPlacement, cancelAdvance, scheduleAdvance, showWord, currentTaskSpeech, playInstructions, display, topicsUI, start, next, startPositionFromHome, setDifficulty, finishGame, showRhymes, topics, el, shuffled, gameInstructions, rhymes, state } = this.context;

 stopAudio();display("rhymes");const area=el("rhymeList");area.replaceChildren();
 rhymes.forEach((r, index) => {
  const card = document.createElement("article");
  card.className = "rhymeCard";
  const header = document.createElement("header");
  const icon = document.createElement("span");
  this.context.paintPicture(icon, rhymePreviews[index]);
  const title = document.createElement("h3");
  title.textContent = r.title;
  header.append(icon, title);
  card.appendChild(header);
  const lineButtons = r.lines.map((line, i) => {
    const b = document.createElement("button");
    b.className = "rhymeLine";
    b.lang = "de";
    b.textContent = line.toLocaleUpperCase("de-DE");
    b.addEventListener("click", () => playLine(i));
    card.appendChild(b);
    return b;
  });
  function highlight(i){lineButtons.forEach((b,j)=>b.classList.toggle("active",i===j))}
  function playLine(i){highlight(i);speak(r.lines[i])}
  const tools=document.createElement("div");tools.className="rhymeTools";
  const full=document.createElement("button");full.textContent=r.title.startsWith("BETLÉM")?"VŠECHNY VĚTY":"CELÁ ŘÍKANKA";full.addEventListener("click",()=>{highlight(-1);speak(r.speech)});
  const lineStep=document.createElement("button");lineStep.textContent="PO ŘÁDCÍCH";lineStep.addEventListener("click",()=>{
   function playIndex(i){if(i>=r.lines.length){highlight(-1);return}highlight(i);speak(r.lines[i],{once:true,onEnd:()=>{audioManager.repeatTimer=setTimeout(()=>playIndex(i+1),900)}})}
   playIndex(0)
  });
  tools.append(full,lineStep);card.appendChild(tools);area.appendChild(card)
 })
}
}
