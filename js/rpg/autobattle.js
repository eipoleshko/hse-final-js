export function play(players) {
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