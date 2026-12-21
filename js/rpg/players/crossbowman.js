import { Archer } from "./archer.js";
import { LongBow } from "../weapons/index.js";

export class Crossbowman extends Archer {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 85;
    this.life = this.maxLife;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
    this.weapon = new LongBow();
  }
}