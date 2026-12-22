import { Arm, Knife } from "../weapons/index.js";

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
    if (distance > this.weapon.range) {
      return 0;
    }

    return (this.attack + this.weapon.getDamage()) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    this.life = this.life - damage;
    if (this.life < 0) {
      this.life = 0;
    }
  }

  isDead() {
    return this.life == 0;
  }

  move(distance) {
    const min = Math.min(Math.abs(distance), this.speed);
    if (distance < 0) {
      this.position -= min;
    } else {
      this.position += min;
    }
  }

  moveLeft(distance) {
    this.move(-distance);
  }

  moveRight(distance) {
    this.move(distance);
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return;
    }

    if (this.dodged()) {
      return;
    }

    this.takeDamage(damage);
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) return;

    this.weapon = this.weapon instanceof Knife ? new Arm() : new Knife();
  }

  /**
   * 
   * @param {Player} enemy 
   */
  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position);

    if (this.weapon.range < distance) {
      return;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    let enemy_damage = this.getDamage(distance);

    if (this.position == enemy.position) {
      enemy.moveRight(1);
      enemy_damage = enemy_damage * 2;
    }

    enemy.takeAttack(enemy_damage);
    this.checkWeapon();
  }

  chooseEnemy(players) {
    const enemies = players.filter(
      player => player !== this && !player.isDead()
    );

    if (enemies.length === 0) return null;

    return enemies.reduce((weakest, player) =>
      player.life < weakest.life ? player : weakest
    );
  }

  moveToEnemy(enemy) {
    let distance = enemy.position - this.position;
    this.move(distance);
  }

  turn(players) {
    if (this.isDead()) return;

    const enemy = this.chooseEnemy(players);
    if (!enemy) return;

    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}