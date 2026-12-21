import { Arm } from "../weapons/index.js";

export class Player {
  constructor(position, name) {
    this.life = 100;
    this.maxLife = 100;

    this.magic = 20;
    this.maxMagic = 20;

    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;

    this.description = "Игрок";
    this.weapon = new Arm();

    this.position = position;
    this.name = name;
  }

  getLuck() {
    return ((Math.random() * 100) + this.luck) / 100;
  }

  getDamage(distance) {
    if(distance > this.weapon.range) {
        return 0;
    }

    return (this.attack + this.weapon.getDamage()) *  getLuck() / distance;
  }

  takeDamage(damage) {
    this.life = this.life - damage;
    if(this.life < 0) {
        this.life = 0;
    }
  }

  isDead() {
    return this.life == 0;
  }
}