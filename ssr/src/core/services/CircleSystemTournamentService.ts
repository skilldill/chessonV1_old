import {
  TournamentPlayer,
  OfflineTournamentResultsMap,
  ResultsRow,
  FigureColor,
} from 'models';
import { getRandomInt } from 'utils/math.utils';

export type OfflineTournamentData = {
  players: TournamentPlayer[];
  schedule: TournamentPlayer[][][];
  round: number;
  resultsMap: OfflineTournamentResultsMap;
};

export class OfflineTournament {
  players: TournamentPlayer[];
  schedule: TournamentPlayer[][][];
  numRounds: number = 0;
  round: number = 0;
  resultsMap: OfflineTournamentResultsMap;
  playersColorsMap: Record<string, FigureColor[]>;

  constructor({
    players,
    round = 0,
    resultsMap = {},
    schedule = [],
  }: OfflineTournamentData) {
    this.players = players;
    this.numRounds = players.length - 1;
    this.round = round;
    this.schedule = schedule;
    this.resultsMap = resultsMap;
    this.playersColorsMap = {};

    this.initResultsMap();
  }

  // Инициализаирует карту баллов игроков
  initResultsMap() {
    this.players.forEach((name) => {
      this.resultsMap[name] = [];
    });
  }

  // задает баллы игроку
  setScoreForRound(player: string, score: number) {
    this.resultsMap[player].push(score);
  }

  // TODO: добавить расстановку цветов
  genRoundPairs() {
    const playersCount = this.players.length;
    const pairs: string[][] = [];

    // Generate pairings for each round
    for (let i = 0; i < playersCount / 2; i++) {
      const firstPlayerIndex = i;
      const secondPlayerIndex = playersCount - 1 - i;

      if (this.players[firstPlayerIndex] === this.players[secondPlayerIndex]) {
        pairs.push([this.players[firstPlayerIndex], '-']);
      } else {
        pairs.push([
          this.players[firstPlayerIndex],
          this.players[secondPlayerIndex],
        ]);
      }
    }

    // Rotate players for next round
    this.players.splice(1, 0, this.players.pop()!);
    this.schedule.push(pairs);

    return pairs;
  }

  private getRandomColor(): FigureColor {
    const randomValue = getRandomInt(4);

    if (randomValue % 2 === 0) return 'white';
    else return 'black';
  }

  setColorsForPairsOnRound(pairs: string[][]) {
    pairs.forEach((pair) => {
      if (
        !!this.playersColorsMap[pair[0]] &&
        !!this.playersColorsMap[pair[1]]
      ) {
        const firstPlayerLastColor =
          this.playersColorsMap[pair[0]][
            this.playersColorsMap[pair[0]].length - 1
          ];
        const secondPlayerLastColor =
          this.playersColorsMap[pair[1]][
            this.playersColorsMap[pair[1]].length - 1
          ];

        if (firstPlayerLastColor === secondPlayerLastColor) {
          const newFirstPlayerColor = this.getRandomColor();
          const newSecondPlayerColor =
            newFirstPlayerColor === 'white' ? 'black' : 'white';

          this.playersColorsMap[pair[0]].push(newFirstPlayerColor);
          this.playersColorsMap[pair[1]].push(newSecondPlayerColor);
        } else {
          this.playersColorsMap[pair[0]].push(secondPlayerLastColor);
          this.playersColorsMap[pair[1]].push(firstPlayerLastColor);
        }
      } else {
        const newFirstPlayerColor = this.getRandomColor();
        const newSecondPlayerColor =
          newFirstPlayerColor === 'white' ? 'black' : 'white';

        this.playersColorsMap[pair[0]] = [newFirstPlayerColor];
        this.playersColorsMap[pair[1]] = [newSecondPlayerColor];
      }
    });
  }

  nextRound(): Omit<OfflineTournamentData, 'players'> & {
    pairs: string[][];
    isLastRound: boolean;
    playersColorsMap: Record<string, FigureColor[]>;
  } {
    if (this.round > 0) {
      this.players.forEach((player) => {
        // Если на начало нового раунда у игрока не заполнены
        // очки за игру значит он дисквалифицировался
        if (this.resultsMap[player][this.round] === undefined) {
          this.resultsMap[player][this.round] = 0;
        }
      });
    }

    const pairs = this.genRoundPairs();
    this.setColorsForPairsOnRound(pairs);
    this.round += 1;

    return {
      pairs,
      resultsMap: this.resultsMap,
      round: this.round,
      schedule: this.schedule,
      isLastRound: this.round + 1 === this.numRounds,
      playersColorsMap: this.playersColorsMap,
    };
  }

  getTornamentResults() {
    const results: ResultsRow[] = [];

    this.players.forEach((player) => {
      results.push([
        player,
        this.resultsMap[player].reduce((a, b) => a + b, 0),
        this.resultsMap[player],
      ]);
    });

    results.sort((a, b) => {
      if (a[1] > b[1]) return -1;
      if (a[1] < b[1]) return 1;

      return 0;
    });

    return results;
  }
}
