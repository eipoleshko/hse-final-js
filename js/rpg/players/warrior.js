import { Player } from "./player.js";
import { Sword } from "../weapons/index.js";

export class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 120;
    this.life = this.maxLife;
    this.speed = 2;
    this.description = 'Воин';
    this.weapon = new Sword();
  }

  takeDamage(damage) {
    if (this.life < this.maxLife / 2 && this.getLuck() > 0.8 && this.magic > 0) {
      const absorbedDamage = Math.min(this.magic, damage);
      this.magic -= absorbedDamage;
      super.takeDamage(damage - absorbedDamage);
    } else {
      super.takeDamage(damage);
    }
  }
}