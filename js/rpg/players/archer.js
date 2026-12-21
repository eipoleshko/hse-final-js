import { Player } from "./player.js";
import { Bow } from "../weapons/index.js";

export class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 80;
    this.life = this.maxLife;
    this.maxMagic = 35;
    this.magic = this.maxMagic;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
  }

  getDamage(distance) {
    if(distance > this.weapon.range) return 0;

    return (this.attack + this.weapon.getDamage()) * this.getLuck() * distance / this.weapon.range;
  }
}