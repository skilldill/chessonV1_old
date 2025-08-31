import { createReducer } from '@tramvai/state';
import {
  OfflineTournament,
  OfflineTournamentData,
} from 'core/services/CircleSystemTournamentService';
import { OFFLINE_TOURNAMENT_STATE_NAME } from './offlineTournamentState';
import {
  clearOfflineTournamentEvent,
  setOfflineTourmentIsOverEvent,
  setOfflineTournamentDataEvent,
  setOfflineTournamentInstanceEvent,
} from './offlineTournamentState.events';
import { FigureColor } from 'models';

export type OfflineTournamentStateData = OfflineTournamentData & {
  pairs: string[][];
  isLastRound: boolean;
  playersColorsMap: Record<string, FigureColor[]>;
};

export type OfflineTournamentState = {
  tournamentData: OfflineTournamentStateData | undefined;
  tournamentInstance: OfflineTournament | undefined;
  tournamentIsOver: boolean;
};

const OFFLINE_TOURNAMENT_INITIAL_STATE: OfflineTournamentState = {
  tournamentData: undefined,
  tournamentInstance: undefined,
  tournamentIsOver: false,
};

export const offlineTournamentReducer = createReducer(
  OFFLINE_TOURNAMENT_STATE_NAME,
  OFFLINE_TOURNAMENT_INITIAL_STATE
)
  .on(setOfflineTournamentDataEvent, (state, payload) => ({
    ...state,
    tournamentData: payload,
  }))
  .on(setOfflineTournamentInstanceEvent, (state, payload) => ({
    ...state,
    tournamentInstance: payload,
  }))
  .on(setOfflineTourmentIsOverEvent, (state, payload) => ({
    ...state,
    tournamentIsOver: payload,
  }))
  .on(clearOfflineTournamentEvent, () => ({
    tournamentData: undefined,
    tournamentInstance: undefined,
    tournamentIsOver: false,
  }));
