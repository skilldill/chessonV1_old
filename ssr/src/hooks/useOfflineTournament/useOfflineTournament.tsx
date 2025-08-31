import { useActions, useSelector } from '@tramvai/state';
import {
  OFFLINE_TOURNAMENT_STATE_NAME,
  addPlayerAction,
  addScoreForRoundAction,
  clearOfflineTournamentAction,
  createOfflineTournamentAction,
  editPlayerOfflineTournamentAction,
  nextRoundOfflineTournamentAction,
  offlineTournamentStateSelector,
  overOfflineTournamentAction,
  removeOfflineTournamentPlayerAction,
} from 'core/store/offlineTournamentState';

export const useOfflineTournament = () => {
  const { tournamentData, tournamentInstance, tournamentIsOver } = useSelector(
    OFFLINE_TOURNAMENT_STATE_NAME,
    offlineTournamentStateSelector
  );

  const addPlayerInTournament = useActions(addPlayerAction);
  const createOfflineTournament = useActions(createOfflineTournamentAction);
  const nextRoundOfflineTournament = useActions(
    nextRoundOfflineTournamentAction
  );
  const addScoreForRound = useActions(addScoreForRoundAction);
  const overTournament = useActions(overOfflineTournamentAction);
  const removePlayer = useActions(removeOfflineTournamentPlayerAction);
  const editNamePlayer = useActions(editPlayerOfflineTournamentAction);
  const clearTournamentData = useActions(clearOfflineTournamentAction);

  return {
    addPlayerInTournament,
    createOfflineTournament,
    nextRoundOfflineTournament,
    addScoreForRound,
    overTournament,
    removePlayer,
    editNamePlayer,
    clearTournamentData,
    tournamentCreated: !!tournamentInstance,
    tournamentPairs: tournamentData?.pairs || [],
    players: tournamentData?.players || [],
    isLastRound: tournamentData?.isLastRound,
    tournamentIsOver,
    results: tournamentData?.resultsMap || {},
    round: tournamentData?.round || 0,
    playersColorsMap: tournamentData?.playersColorsMap || {},
  };
};
