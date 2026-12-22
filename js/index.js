import { Warrior, Archer, Mage, Dwarf, Crossbowman, Demiurge } from "./rpg/players/index.js";
import { play } from "./rpg/autobattle.js";

play([
    new Warrior(0, "Воин"),
    new Archer(1, "Лучник"),
    new Mage(2, "Маг"),
    new Dwarf(4, "Гном"),
    new Crossbowman(6, "Арбалетчик"),
    new Demiurge(8, "Демиург")
]);