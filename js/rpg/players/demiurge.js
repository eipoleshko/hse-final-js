import { Mage } from "./mage.js";
import { StormStaff } from "../weapons/index.js";

export class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.maxLife = 80;
    this.life = this.maxLife;
    this.maxMagic = 120;
    this.magic = this.maxMagic;
    this.attack = 6;
    this.luck = 12;
    this.description = "Демиург";
    this.weapon = new StormStaff();
  }

  getDamage(distance) {
    let damage = super.getDamage(distance);

    if (this.magic > 0 && this.getLuck() > 0.6) {
      damage *= 1.5;
    }

    return damage;
  }
}
