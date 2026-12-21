import { Weapon } from "./weapon.js";

export class Sword extends Weapon {
  constructor() {
    super("Меч", 25, 500, 1);
  }
}