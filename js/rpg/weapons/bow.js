import { Weapon } from "./weapon.js";

export class Bow extends Weapon {
  constructor() {
    super("Лук", 10, 200, 3);
  }
}