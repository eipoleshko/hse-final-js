import { jest } from '@jest/globals';
import { Warrior, Archer, Mage, Dwarf, Crossbowman, Demiurge } from "../js/rpg/players/index.js";
import { Sword, Bow, Staff, Axe, LongBow, StormStaff } from '../js/rpg/weapons/index.js';


describe("классы персонажей", () => {
  test.each([
    [Warrior, "Воин", 120, 2, Sword],
    [Archer, "Лучник", 80, 1, Bow],
    [Mage, "Маг", 70, 1, Staff],
    [Dwarf, "Гном", 130, 2, Axe],
    [Crossbowman, "Арбалетчик", 85, 1, LongBow],
    [Demiurge, "Демиург", 80, 1, StormStaff]
  ])("%s получает свои характеристики", (Character, description, life, speed, weapon) => {
    const character = new Character(0, "Персонаж");

    expect(character.description).toBe(description);
    expect(character.life).toBe(life);
    expect(character.speed).toBe(speed);
    expect(character.weapon).toBeInstanceOf(weapon);
  });

  test("воин расходует магию, чтобы поглотить часть урона", () => {
    const warrior = new Warrior(0, "Воин");
    warrior.life = 50;
    jest.spyOn(warrior, "getLuck").mockReturnValue(0.9);
    jest.spyOn(console, "log").mockImplementation(() => { });

    warrior.takeDamage(10);

    expect(warrior.magic).toBe(10);
    expect(warrior.life).toBe(50);
  });

  test("маг тратит магию и получает половину урона", () => {
    const mage = new Mage(0, "Маг");
    jest.spyOn(console, "log").mockImplementation(() => { });

    mage.takeDamage(20);

    expect(mage.magic).toBe(88);
    expect(mage.life).toBe(60);
  });

  test("маг при низкой магии получает полный урон", () => {
    const mage = new Mage(0, "Маг");
    mage.magic = 50;
    jest.spyOn(console, "log").mockImplementation(() => {});

    mage.takeDamage(20);

    expect(mage.life).toBe(50);
    expect(mage.magic).toBe(50);
    });

  test("гном считает удары и может уменьшить урон шестого", () => {
    const dwarf = new Dwarf(0, "Гном");
    jest.spyOn(dwarf, "getLuck").mockReturnValue(0.9);
    jest.spyOn(console, "log").mockImplementation(() => { });

    for (let i = 0; i < 5; i++) dwarf.takeDamage(2);
    expect(dwarf.receivedHits).toBe(5);

    dwarf.takeDamage(10);
    expect(dwarf.receivedHits).toBe(6);
    expect(dwarf.life).toBe(115);
  });

  test("лучник наносит урон в зависимости от дистанции", () => {
    jest.spyOn(Math, "random").mockReturnValue(0);
    const archer = new Archer(0, "Лучник");

    expect(archer.getDamage(1)).toBeLessThan(archer.getDamage(3));
    expect(archer.getDamage(4)).toBe(0);
  });

  test("демиург может усилить урон", () => {
    const demiurge = new Demiurge(0, "Демиург");
    jest.spyOn(demiurge, "getLuck")
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.9);

    const normalDamage = demiurge.getDamage(1);
    const enhancedDamage = demiurge.getDamage(1);

    expect(enhancedDamage).toBeGreaterThan(normalDamage);
  });
});