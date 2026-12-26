// One persistent collection per mission. Only checkout can award points.
export class CollectionEngine {
  constructor(scenario, level, shuffle, count = scenario.count ?? 5) {
    this.scenario = scenario;
    this.level = level;
    const {stock, orders, capacity} = scenario.levels[level];
    this.stock = shuffle(stock);
    this.capacity = capacity;
    if (!Number.isInteger(count) || count < 1 || count > orders.length) throw RangeError('Invalid mission count');
    this.orders = shuffle(orders).slice(0, count);
    this.score = 0;
    this.contents = [];
    this.phase = 'collect';
  }

  get order() { return this.orders[this.phase === 'collect' ? this.score : this.score - 1]; }

  change(id, remove = false) {
    if (this.phase !== 'collect' || !this.stock.includes(id)) return false;
    if (remove) {
      const index = this.contents.lastIndexOf(id);
      if (index < 0) return false;
      this.contents.splice(index, 1);
    } else {
      if (this.contents.length >= this.capacity) return false;
      this.contents.push(id);
    }
    return true;
  }

  checkout() {
    if (this.phase !== 'collect') return null;
    const {required} = this.order;
    const actual = new Map();
    for (const id of this.contents) actual.set(id, (actual.get(id) ?? 0) + 1);
    const errors = [];
    for (const [id, quantity] of actual) {
      if (!required[id]) {
        const variant = Object.keys(required).some(key => this.scenario.items[key].kind === this.scenario.items[id].kind);
        errors.push({id, type:variant ? 'color' : 'wrong'});
      } else if (quantity > required[id]) errors.push({id, type:'excess'});
    }
    for (const [id, quantity] of Object.entries(required)) {
      if (!actual.has(id)) errors.push({id, type:'missing'});
      else if (actual.get(id) < quantity) errors.push({id, type:'short'});
    }
    if (!errors.length) {
      this.phase = 'reward';
      this.score++;
    }
    return errors;
  }

  advance() {
    if (this.phase !== 'reward') return false;
    if (this.score === this.orders.length) this.phase = 'finished';
    else {
      this.contents = [];
      this.phase = 'collect';
    }
    return true;
  }
}
