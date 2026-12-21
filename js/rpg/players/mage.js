import { Player } from "./player.js";
import { Staff } from "../weapons/index.js";

export class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 70;
    this.life = this.maxLife;
    this.maxMagic = 100;
    this.magic = this.maxMagic;
    this.attack = 5;
    this.agility = 8;
    this.description = "Маг";
    this.weapon = new Staff();
  }

  takeDamage(damage) {
    if (this.magic > this.maxMagic * 0.5) {
      this.magic = Math.max(0, this.magic - 12);
      super.takeDamage(damage / 2);
    } else {
      super.takeDamage(damage);
    }
  }
}