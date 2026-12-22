import { jest } from '@jest/globals';
import { play } from "../js/rpg/autobattle.js";

describe("play", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("завершает игру, если изначально остался один игрок", () => {
    const winner = {
      name: "Победитель",
      isDead: () => false,
      turn: jest.fn()
    };
    const dead = {
      name: "Погибший",
      isDead: () => true,
      turn: jest.fn()
    };

    play([winner, dead]);

    expect(logSpy).toHaveBeenCalledWith("Победитель: Победитель");
    expect(winner.turn).not.toHaveBeenCalled();
  });

  test("сообщает о ничьей, если все игроки погибли", () => {
    const players = [
      { isDead: () => true, turn: jest.fn() },
      { isDead: () => true, turn: jest.fn() }
    ];

    play(players);

    expect(logSpy).toHaveBeenCalledWith("Ничья");
    expect(players[0].turn).not.toHaveBeenCalled();
  });

  test("завершает игру, когда после хода остаётся один игрок", () => {
    const winner = {
      name: "Победитель",
      isDead: jest.fn(() => false),
      turn: jest.fn()
    };
    const loser = {
      name: "Проигравший",
      isDead: jest.fn(() => false),
      turn: jest.fn(() => {
        loser.isDead.mockReturnValue(true);
      })
    };

    play([winner, loser]);

    expect(logSpy).toHaveBeenCalledWith("Раунд 1");
    expect(logSpy).toHaveBeenCalledWith("Победитель: Победитель");
  });
});
