import { Weapon } from "./weapon.js";

export class Knife extends Weapon {
  constructor() {
    super("Нож", 5, 300, 1);
  }
}