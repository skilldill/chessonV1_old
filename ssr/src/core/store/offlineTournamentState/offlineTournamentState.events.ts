import { createEvent } from '@tramvai/state';
import { OFFLINE_TOURNAMENT_STATE_NAME } from './offlineTournamentState';
import { OfflineTournament } from 'core/services/CircleSystemTournamentService';
import { OfflineTournamentStateData } from './offlineTournamentState.reducer';

export const SET_OFFLINE_TOURNAMENT_INSTANCE_EVENT_NAME = `${OFFLINE_TOURNAMENT_STATE_NAME}/SET_OFFLINE_TOURNAMENT_INSTANCE`;
export const SET_OFFLINE_TOURNAMENT_DATA_EVENT_NAME = `${OFFLINE_TOURNAMENT_STATE_NAME}/SET_OFFLINE_TOURNAMENT_DATA`;
export const SET_OFFLINE_TOURNAMENT_IS_OVER_EVENT_NAME = `${OFFLINE_TOURNAMENT_STATE_NAME}/SET_OFFLINE_TOURNAMENT_IS_OVER`;
export const CLEAR_OFFLINE_TOURNAMENT_EVENT_NAME = `${OFFLINE_TOURNAMENT_STATE_NAME}/CLEAR_OFFLINE_TOURNAMENT`;

export const setOfflineTournamentInstanceEvent = createEvent<OfflineTournament>(
  SET_OFFLINE_TOURNAMENT_INSTANCE_EVENT_NAME
);
export const setOfflineTournamentDataEvent =
  createEvent<OfflineTournamentStateData>(
    SET_OFFLINE_TOURNAMENT_DATA_EVENT_NAME
  );
export const setOfflineTourmentIsOverEvent = createEvent<boolean>(
  SET_OFFLINE_TOURNAMENT_IS_OVER_EVENT_NAME
);

export const clearOfflineTournamentEvent = createEvent(
  CLEAR_OFFLINE_TOURNAMENT_EVENT_NAME
);
