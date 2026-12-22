import { jest } from '@jest/globals';
import { Player } from "../js/rpg/players/player.js";
import { Arm, Knife, Sword } from '../js/rpg/weapons/index.js';

describe("Player", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("создаёт игрока с начальными характеристиками", () => {
        const player = new Player(4, "Игрок");

        expect(player.position).toBe(4);
        expect(player.name).toBe("Игрок");
        expect(player.life).toBe(100);
        expect(player.weapon).toBeInstanceOf(Arm);
    });

    test("getLuck учитывает luck", () => {
        jest.spyOn(Math, "random").mockReturnValue(0.5);
        const player = new Player(0, "Игрок");

        expect(player.getLuck()).toBe(0.6);
    });

    test("урон ограничен дальностью и зависит от расстояния", () => {
        jest.spyOn(Math, "random").mockReturnValue(0);
        const player = new Player(0, "Игрок");

        expect(player.getDamage(2)).toBe(0);
        expect(player.getDamage(1)).toBe(1.1);
    });

    test("перемещение ограничено скоростью и учитывает направление", () => {
        const player = new Player(5, "Игрок");

        player.moveLeft(3);
        expect(player.position).toBe(4);

        player.moveRight(3);
        expect(player.position).toBe(5);

        player.move(10);
        expect(player.position).toBe(6);

        player.move(-10);
        expect(player.position).toBe(5);
    });

    test("при атаке с той же позиции враг отодвигается, а урон удваивается", () => {
        const player = new Player(0, "Игрок");
        const enemy = new Player(0, "Враг");

        jest.spyOn(player, "getDamage").mockReturnValue(10);
        jest.spyOn(enemy, "takeAttack").mockImplementation(() => {});
        jest.spyOn(console, "log").mockImplementation(() => {});

        player.tryAttack(enemy);

        expect(enemy.position).toBe(1);
        expect(enemy.takeAttack).toHaveBeenCalledWith(20);
    });

    test("получение урона не уменьшает здоровье ниже нуля", () => {
        const player = new Player(0, "Игрок");
        jest.spyOn(console, "log").mockImplementation(() => { });

        player.takeDamage(150);

        expect(player.life).toBe(0);
        expect(player.isDead()).toBe(true);
    });

    test("выбор врага пропускает себя и погибших игроков", () => {
        const player = new Player(0, "Первый");
        const enemy = new Player(1, "Враг");
        const dead = new Player(2, "Погибший");
        dead.life = 0;

        expect(player.chooseEnemy([player, enemy, dead])).toBe(enemy);
        expect(player.chooseEnemy([player])).toBeNull();
    });

    test("блок ломает оружие, а поломка заменяет его", () => {
        const player = new Player(0, "Игрок");
        player.weapon = new Sword();
        player.weapon.durability = 1;

        jest.spyOn(player, "isAttackBlocked").mockReturnValue(true);
        jest.spyOn(player, "dodged").mockReturnValue(false);
        jest.spyOn(console, "log").mockImplementation(() => { });

        player.takeAttack(2);

        expect(player.weapon).toBeInstanceOf(Knife);
    });

    test("поломка ножа заменяет его рукой", () => {
        const player = new Player(0, "Игрок");
        player.weapon = new Knife();
        player.weapon.durability = 0;
        jest.spyOn(console, "log").mockImplementation(() => { });

        player.checkWeapon();

        expect(player.weapon).toBeInstanceOf(Arm);
    });

    test("уклонение не наносит урон, а попадание уменьшает здоровье", () => {
        const player = new Player(0, "Игрок");
        jest.spyOn(player, "isAttackBlocked").mockReturnValue(false);
        jest.spyOn(player, "dodged").mockReturnValue(true);
        jest.spyOn(console, "log").mockImplementation(() => { });

        player.takeAttack(10);
        expect(player.life).toBe(100);

        player.dodged.mockReturnValue(false);
        player.takeAttack(10);
        expect(player.life).toBe(90);
    });

    test("ход перемещает игрока к врагу и атакует его", () => {
        const player = new Player(0, "Игрок");
        const enemy = new Player(2, "Враг");

        jest.spyOn(Math, "random").mockReturnValue(0);
        jest.spyOn(console, "log").mockImplementation(() => {});

        player.turn([player, enemy]);

        expect(player.position).toBe(1);
        expect(enemy.life).toBeLessThan(100);
    });

    test("атака не срабатывает на погибшего врага или вне дальности", () => {
        const player = new Player(0, "Игрок");
        const enemy = new Player(3, "Враг");

        player.tryAttack(enemy);
        expect(enemy.life).toBe(100);

        enemy.life = 0;
        player.tryAttack(enemy);
        expect(enemy.life).toBe(0);
    });

    test("атака в пределах дальности наносит урон", () => {
        const player = new Player(0, "Игрок");
        const enemy = new Player(1, "Враг");
        jest.spyOn(Math, "random").mockReturnValue(0);
        jest.spyOn(console, "log").mockImplementation(() => { });

        player.tryAttack(enemy);

        expect(enemy.life).toBeLessThan(100);
    });

    test("ход пропускается для погибшего игрока и без врагов", () => {
        const player = new Player(0, "Игрок");
        const enemy = new Player(1, "Враг");

        player.life = 0;
        player.turn([player, enemy]);
        expect(enemy.life).toBe(100);

        player.life = 100;
        player.turn([player]);
        expect(player.position).toBe(0);
    });

    test("chooseEnemy выбирает живого врага с наименьшим здоровьем", () => {
        const player = new Player(0, "Игрок");
        const strongEnemy = new Player(1, "Сильный");
        const weakEnemy = new Player(2, "Слабый");
        const mediumEnemy = new Player(3, "Средний");

        strongEnemy.life = 80;
        weakEnemy.life = 30;
        mediumEnemy.life = 50;

        expect(
            player.chooseEnemy([player, strongEnemy, weakEnemy, mediumEnemy])
        ).toBe(weakEnemy);
    });
});