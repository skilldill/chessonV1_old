import { OFFLINE_TOURNAMENT_STATE_NAME } from './offlineTournamentState';
import { OfflineTournamentState } from './offlineTournamentState.reducer';

export const offlineTournamentStateSelector = (
  state: any
): OfflineTournamentState => state[OFFLINE_TOURNAMENT_STATE_NAME];
