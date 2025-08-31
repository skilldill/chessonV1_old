import { declareAction } from '@tramvai/core';
import { offlineTournamentReducer } from './offlineTournamentState.reducer';
import {
  clearOfflineTournamentEvent,
  setOfflineTourmentIsOverEvent,
  setOfflineTournamentDataEvent,
  setOfflineTournamentInstanceEvent,
} from './offlineTournamentState.events';
import { OfflineTournament } from 'core/services/CircleSystemTournamentService';

const ADD_PLAYER_ACTION_NAME = 'ADD_PLAYER_ACTION';
const CREATE_OFFLINE_TOURNAMENT_ACTION_NAME =
  'CREATE_OFFLINE_TOURNAMENT_ACTION';
const NEXT_ROUND_OFFLINE_TOURNAMENT_ACTION_NAME =
  'NEXT_ROUND_OFFLINE_TOURNAMENT';
const ADD_SCORE_FOR_ROUND_ACTION_NAME = 'ADD_SCORE_FOR_ROUND';
const OVER_OFFLINE_TOURNAMENT_ACTION_NAME = 'OVER_OFFLINE_TOURNAMENT';
const REMOVE_OFFLINE_TOURNAMENT_PLAYER_ACTION_NAME =
  'REMOVE_OFFLINE_TOURNAMENT_PLAYER';
const EDIT_PLAYER_NAME_OFFLINE_TOURNAMENT_ACTION_NAME =
  'EDIT_PLAYER_NAME_OFFLINE_TOURNAMENT';

const CLEAR_OFFLINE_TOURNAMENT_DATA_ACTION_NAME =
  'CLEAR_OFFLINE_TOURNAMENT_DATA';

/**
 *  Добавляем игрока в данные для турнира
 */
export const addPlayerAction = declareAction({
  name: ADD_PLAYER_ACTION_NAME,
  fn(payload: string) {
    const { tournamentData } = this.getState(offlineTournamentReducer);

    if (!tournamentData) {
      return this.dispatch(
        setOfflineTournamentDataEvent({
          players: [payload],
          resultsMap: {},
          round: -1,
          schedule: [],
          pairs: [],
          isLastRound: false,
          playersColorsMap: {},
        })
      );
    }

    return this.dispatch(
      setOfflineTournamentDataEvent({
        ...tournamentData,
        players: [...tournamentData.players, payload],
      })
    );
  },
});

/**
 * Следующий раунд турнира
 */
export const nextRoundOfflineTournamentAction = declareAction({
  name: NEXT_ROUND_OFFLINE_TOURNAMENT_ACTION_NAME,
  fn() {
    const { tournamentInstance, tournamentData } = this.getState(
      offlineTournamentReducer
    );
    if (!tournamentInstance || !tournamentData) return;
    if (tournamentData.schedule.length === tournamentData.round) return;

    const roundData = tournamentInstance.nextRound();

    console.log(roundData);

    return this.dispatch(
      setOfflineTournamentDataEvent({
        players: tournamentData.players,
        ...roundData,

        // Так как начинаем с первого раунда
        round: roundData.round,
      })
    );
  },
});

/**
 * Создает турнир
 */
export const createOfflineTournamentAction = declareAction({
  name: CREATE_OFFLINE_TOURNAMENT_ACTION_NAME,
  fn() {
    const { tournamentData } = this.getState(offlineTournamentReducer);
    if (!tournamentData) return;
    if (tournamentData.players.length < 3) return;

    if (tournamentData.players.length % 2 > 0) {
      tournamentData.players.push('-');
    }

    const offlineTournament = new OfflineTournament(tournamentData);
    this.dispatch(setOfflineTournamentInstanceEvent(offlineTournament));

    return this.executeAction(nextRoundOfflineTournamentAction);
  },
});

/**
 * Обновляет баллы для игрока за партию
 */
export const addScoreForRoundAction = declareAction({
  name: ADD_SCORE_FOR_ROUND_ACTION_NAME,
  fn(payload: { name: string; score: number }) {
    const { tournamentData } = this.getState(offlineTournamentReducer);
    if (!tournamentData) return;

    const { round, resultsMap } = tournamentData;

    const updatedResultsMap = { ...resultsMap };

    updatedResultsMap[payload.name][round] = payload.score;

    return this.dispatch(
      setOfflineTournamentDataEvent({
        ...tournamentData,
        resultsMap: updatedResultsMap,
      })
    );
  },
});

/**
 * Удаляет игрока при создании турнира
 */
export const removeOfflineTournamentPlayerAction = declareAction({
  name: REMOVE_OFFLINE_TOURNAMENT_PLAYER_ACTION_NAME,
  fn(payload) {
    const { tournamentData } = this.getState(offlineTournamentReducer);
    if (!tournamentData) return;

    const updatedPlayers = tournamentData.players.filter(
      (player) => player !== payload
    );

    return this.dispatch(
      setOfflineTournamentDataEvent({
        ...tournamentData,
        players: updatedPlayers,
      })
    );
  },
});

/**
 * Меняет имя игрока при создании турнира
 */
export const editPlayerOfflineTournamentAction = declareAction({
  name: EDIT_PLAYER_NAME_OFFLINE_TOURNAMENT_ACTION_NAME,
  fn(payload: { prevName: string; newName: string }) {
    const { tournamentData } = this.getState(offlineTournamentReducer);
    if (!tournamentData) return;

    const foundIndex = tournamentData.players.findIndex(
      (player) => player === payload.prevName
    );
    if (foundIndex === -1) return;

    const updatedPlayers = [...tournamentData.players];
    updatedPlayers[foundIndex] = payload.newName;

    return this.dispatch(
      setOfflineTournamentDataEvent({
        ...tournamentData,
        players: updatedPlayers,
      })
    );
  },
});

/**
 * Завершение турнира
 */
export const overOfflineTournamentAction = declareAction({
  name: OVER_OFFLINE_TOURNAMENT_ACTION_NAME,
  fn() {
    return this.dispatch(setOfflineTourmentIsOverEvent(true));
  },
});

/**
 * Очистка турнира
 */
export const clearOfflineTournamentAction = declareAction({
  name: CLEAR_OFFLINE_TOURNAMENT_DATA_ACTION_NAME,
  fn() {
    return this.dispatch(clearOfflineTournamentEvent());
  },
});
