// @ts-nocheck
export class Word {
  constructor({ word, pos, he, def, sentence, answer }) {
    this.word = word;
    this.pos = pos;
    this.he = he;
    this.def = def;
    this.sentence = sentence;
    this.answer = answer;
  }
}

export class Section {
  constructor({ id, theme, total, learned, unlocked, words }) {
    this.id = id;
    this.theme = theme;
    this.total = total;
    this.learned = learned;
    this.unlocked = unlocked;
    this.words = words ? words.map(w => new Word(w)) : null;
  }
}
