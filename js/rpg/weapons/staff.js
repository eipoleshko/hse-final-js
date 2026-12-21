import { Weapon } from "./weapon.js";

export class Staff extends Weapon {
  constructor() {
    super("Посох", 8, 300, 2);
  }
}