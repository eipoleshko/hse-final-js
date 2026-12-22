import { Warrior, Archer, Mage, Dwarf, Crossbowman, Demiurge } from "./rpg/players/index.js";

function play(players) {
    let round = 1;

    while (true) {
        const alivePlayers = players.filter(player => !player.isDead());

        if(alivePlayers.length <= 1) {
            if(alivePlayers.length == 1) {
                const winner = alivePlayers[0];
                console.log(`Победитель: ${winner.name}`);
            } else {
                console.log('Ничья');
            }
            return;
        }
        
        console.log(`Раунд ${round}`);

        for (const player of players) {
            player.turn(players);
        }

        round++;
    }
}

play([
    new Warrior(0, "Воин"),
    new Archer(1, "Лучник"),
    new Mage(2, "Маг"),
    new Dwarf(4, "Гном"),
    new Crossbowman(6, "Арбалетчик"),
    new Demiurge(8, "Демиург")
]);