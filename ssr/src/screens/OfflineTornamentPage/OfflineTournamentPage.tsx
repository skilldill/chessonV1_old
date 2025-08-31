import { FC } from 'react';
import styles from './OfflineTournamentPage.module.css';
import { useOfflineTournament } from 'hooks/useOfflineTournament/useOfflineTournament';
import { CreateTournamentPage } from './componens/CreateTournamentPage';
import { TournamentRoundPage } from './componens/TournamentRoundPage';
import { TournamentResultPage } from './componens/TournamentResultPage';
import cn from 'classnames';

export const OfflineTournamentPage: FC = () => {
  const {
    tournamentCreated,
    addPlayerInTournament,
    createOfflineTournament,
    addScoreForRound,
    overTournament,
    removePlayer,
    clearTournamentData,
    players,
    tournamentPairs,
    nextRoundOfflineTournament,
    isLastRound,
    tournamentIsOver,
    results,
    round,
    playersColorsMap,
  } = useOfflineTournament();

  return (
    <div
      className={cn(styles.offlineTournament, {
        [styles.showResultTable]: tournamentIsOver,
      })}
    >
      {tournamentIsOver && (
        <TournamentResultPage
          results={results}
          onClearTournamentData={clearTournamentData}
        />
      )}
      {!tournamentIsOver && (
        <>
          {tournamentCreated ? (
            <TournamentRoundPage
              round={round}
              isLastRound={!!isLastRound}
              pairs={tournamentPairs}
              onNextRound={nextRoundOfflineTournament}
              onAddScore={addScoreForRound}
              onOverTournament={overTournament}
              playersColorsMap={playersColorsMap}
            />
          ) : (
            <CreateTournamentPage
              onRemovePlayer={removePlayer}
              onAddPlayer={addPlayerInTournament}
              onCreateTournament={createOfflineTournament}
              players={players}
            />
          )}
        </>
      )}
    </div>
  );
};
