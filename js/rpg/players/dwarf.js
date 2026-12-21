import { Warrior } from "./warrior.js";
import { Axe } from "../weapons/index.js";

export class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 130;
    this.life = this.maxLife;
    this.attack = 15;
    this.luck = 20;
    this.description = "Гном";
    this.weapon = new Axe();
    this.receivedHits = 0;
  }

  takeDamage(damage) {
    this.receivedHits++;

    if (this.receivedHits % 6 == 0 && this.getLuck() > 0.5) {
      damage /= 2;
    }

    super.takeDamage(damage);
  }
}