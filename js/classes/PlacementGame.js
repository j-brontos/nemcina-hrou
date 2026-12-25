import { BaseGame } from "./BaseGame.js";

const arrows = {oben:"↑", unten:"↓", links:"←", rechts:"→", mitte:"•"};

export class PlacementGame extends BaseGame {
  placementRound = [];
  occupied = new Map();
  available = new Set();
  placementStep = 0;
  placementSelected = null;
  placementPointer = null;
  placementDone = false;

  get placementScore() { return this.occupied.size; }

  generateRound() {
    const {shuffled, positionDirections, placementObjects, state} = this.context;
    const pool = shuffled(placementObjects.map((_, index) => index));
    const directions = shuffled(positionDirections);
    this.placementRound = directions.map(({id}, index) => ({dir:id, object:pool[index]}));
    const size = directions.length + (state.difficulty === 2 ? 1 : 0);
    this.available = new Set(shuffled(pool.slice(0, size)));
    this.resetPlacement();
  }

  resetPlacement() {
    const {state} = this.context;
    this.occupied.clear();
    this.placementStep = 0;
    this.placementSelected = null;
    this.placementDone = false;
    state.score = 0;
  }

  placementSpeech() {
    const {placementObjects, placementPhrases, state} = this.context;
    const question = this.placementRound[this.placementStep];
    if (!question) return "";
    const item = placementObjects[question.object];
    const adjective = state.difficulty === 2 ? item.adjective + " " : "";
    return "Lege " + item.article + " " + adjective + item.noun + " " + placementPhrases[question.dir] + ".";
  }

  startPlacement() {
    const {cancelAdvance, clearWrongHighlight, stopAudio, state} = this.context;
    cancelAdvance();
    clearWrongHighlight();
    stopAudio();
    this.endPointer();
    state.audioBusy = false;
    this.generateRound();
    this.renderPlacement();
    this.prompt();
  }

  prompt() {
    this.context.el("message").textContent = "POSLOUCHEJ A PŘESUŇ";
    this.context.speak(this.placementSpeech());
  }

  updateProgress() {
    const {el, state} = this.context;
    const total = this.placementRound.length;
    state.score = this.placementScore;
    el("count").textContent = state.score + " / " + total;
    el("stars").textContent = state.score;
    el("bar").style.width = (100 * state.score / total) + "%";
  }

  renderPlacement() {
    const {el, positionDirections, placementObjects, placementPicture} = this.context;
    for (const id of ["positionBoard","sceneCanvas","choices","next","spokenText"]) el(id).classList.add("hide");
    el("placementArea").classList.remove("hide");
    el("listen").classList.remove("hide");
    el("heading").textContent = "KAM TO PATŘÍ?";
    this.updateProgress();
    const board = el("placementBoard");
    const choices = el("placementChoices");
    board.replaceChildren();
    choices.replaceChildren();
    for (const {id,label} of positionDirections) {
      const target = document.createElement("button");
      target.className = "positionCell placementTarget";
      target.dataset.dir = id;
      target.setAttribute("aria-label", label);
      target.textContent = arrows[id];
      target.addEventListener("click", () => this.placeSelected(id,target));
      board.append(target);
    }
    for (const index of this.available) {
      const item = placementObjects[index];
      const button = document.createElement("button");
      button.className = "placementItem";
      button.innerHTML = placementPicture(item);
      button.dataset.object = index;
      button.setAttribute("aria-label", item.noun === "Fußball" ? "fotbalový míč – Fußball" : item.noun);
      button.addEventListener("click", () => this.selectPlacement(index,button));
      this.bindDrag(button,index);
      choices.append(button);
    }
  }

  targetAt(x,y) {
    return document.elementFromPoint(x,y)?.closest(".placementTarget");
  }

  endPointer() {
    this.placementPointer?.hover?.classList.remove("hover");
    this.placementPointer = null;
  }

  destroy() {
    super.destroy();
    this.endPointer();
    this.placementSelected = null;
  }

  bindDrag(button,index) {
    button.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0 || this.placementDone || this.placementPointer) return;
      button.setPointerCapture(event.pointerId);
      this.placementPointer = {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false};
    });
    button.addEventListener("pointermove", event => {
      const pointer = this.placementPointer;
      if (pointer?.id !== event.pointerId) return;
      if (!pointer.moved) {
        if (Math.hypot(event.clientX-pointer.x,event.clientY-pointer.y) <= 12) return;
        pointer.moved = true;
        this.selectPlacement(index,button);
      }
      pointer.hover?.classList.remove("hover");
      pointer.hover = this.targetAt(event.clientX,event.clientY);
      pointer.hover?.classList.add("hover");
    });
    button.addEventListener("pointerup", event => {
      const pointer = this.placementPointer;
      if (pointer?.id !== event.pointerId) return;
      this.endPointer();
      if (!pointer.moved) return;
      const target = this.targetAt(event.clientX,event.clientY);
      if (target) this.placeSelected(target.dataset.dir,target);
    });
    for (const type of ["pointercancel","lostpointercapture"]) {
      button.addEventListener(type, event => {
        if (this.placementPointer?.id === event.pointerId) this.endPointer();
      });
    }
  }

  selectPlacement(index,button) {
    if (this.placementDone || !this.available.has(index)) return;
    this.placementSelected = index;
    for (const item of this.context.el("placementChoices").children) {
      item.classList.toggle("selected", item === button);
    }
  }

  evaluatePlacement(selected,dir) {
    if (this.occupied.has(dir)) return "occupied";
    const question = this.placementRound[this.placementStep];
    if (selected !== question.object) return dir === question.dir ? "object" : "both";
    return dir === question.dir ? "correct" : "direction";
  }

  placeSelected(dir,target) {
    const {el,giveFeedback,scheduleAdvance} = this.context;
    const selected = this.placementSelected;
    if (this.placementDone || !this.available.has(selected)) return;
    const result = this.evaluatePlacement(selected,dir);
    if (result !== "correct") {
      this.rejectPlacement(result,selected,dir,target);
      return;
    }
    this.placementDone = true;
    this.occupied.set(dir,selected);
    this.available.delete(selected);
    this.placementSelected = null;
    this.markPlacement(selected,target);
    // Keep an empty grid slot so the remaining choices stay under the same fingers.
    const slot = document.createElement("span");
    slot.setAttribute("aria-hidden","true");
    el("placementChoices").querySelector('[data-object="'+selected+'"]').replaceWith(slot);
    this.updateProgress();
    giveFeedback(true);
    scheduleAdvance();
  }

  rejectPlacement(result,selected,dir,target) {
    const {placementObjects,playWrong} = this.context;
    const sayDirection = result === "occupied" || result === "direction";
    const direction = dir === "mitte" ? "in der Mitte" : dir;
    playWrong(sayDirection ? direction : placementObjects[selected].noun, {highlight:target});
  }

  markPlacement(selected,target) {
    const {placementObjects,placementPicture} = this.context;
    const object = placementObjects[selected];
    target.innerHTML = placementPicture(object);
    target.classList.add("correct");
    target.setAttribute("aria-label", target.getAttribute("aria-label") + " – " + object.noun);
  }

  finishPlacement() {
    this.context.finishGame(this.placementRound.length);
  }

  nextPlacement() {
    if (!this.placementDone) return;
    this.placementStep = this.placementScore;
    if (this.placementScore === this.placementRound.length) {
      this.finishPlacement();
      return;
    }
    this.placementDone = false;
    this.prompt();
  }
}
