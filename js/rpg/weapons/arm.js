import { Weapon } from "./weapon.js";

export class Arm extends Weapon {
  constructor() {
    super("Рука", 1, Infinity, 1);
  }
}