import { Weapon } from "../js/rpg/weapons/weapon.js";
import { Arm, Bow, Sword, Knife, Staff, LongBow, Axe, StormStaff } from "../js/rpg/weapons/index.js";

describe("Weapon", () => {
    test("оружие теряет прочность, а сломанное не наносит урон", () => {
        const weapon = new Weapon("Оружие", 10, 20, 2);
        
        weapon.takeDamage(5);
        expect(weapon.durability).toBe(15);
        expect(weapon.getDamage()).toBe(10);
        expect(weapon.isBroken()).toBe(false);
        
        weapon.takeDamage(20);
        expect(weapon.durability).toBe(0);
        expect(weapon.getDamage()).toBe(0);
        expect(weapon.isBroken()).toBe(true);
    });

    test("урон уменьшается при прочности ниже 30%", () => {
        const weapon = new Weapon("Оружие", 10, 100, 1);
        weapon.takeDamage(71);
        
        expect(weapon.getDamage()).toBe(5);
    });

    test("у оружия с бесконечной прочностью прочность не меняется", () => {
        const arm = new Arm();
    
        arm.takeDamage(100);
        expect(arm.durability).toBe(Infinity);
        expect(arm.isBroken()).toBe(false);
    });

    test.each([
        [Bow, "Лук", 10, 200, 3],
        [Sword, "Меч", 25, 500, 1],
        [Knife, "Нож", 5, 300, 1],
        [Staff, "Посох", 8, 300, 2],
        [LongBow, "Длинный лук", 15, 200, 4],
        [Axe, "Секира", 27, 800, 1],
        [StormStaff, "Посох Бури", 10, 300, 3]
    ])("%s создаётся с нужными характеристиками", (WeaponClass, name, attack, durability, range) => {
        const weapon = new WeaponClass();
    
        expect(weapon.name).toBe(name);
        expect(weapon.attack).toBe(attack);
        expect(weapon.durability).toBe(durability);
        expect(weapon.range).toBe(range);
    });
})