import { FC, useMemo } from 'react';
import { Button } from '~shared/components';
import styles from './TournamentRoundPage.module.css';
import { FigureColor, PlayerScoreData } from 'models';
import { TournamentPair } from './TournamentPair';

type TournamentRoundPage = {
  pairs: string[][];
  isLastRound: boolean;
  round: number;
  playersColorsMap: Record<string, FigureColor[]>;
  onNextRound: () => void;
  onAddScore: (data: PlayerScoreData) => void;
  onOverTournament: () => void;
};

export const TournamentRoundPage: FC<TournamentRoundPage> = (props) => {
  const {
    pairs,
    onNextRound,
    onAddScore,
    isLastRound,
    onOverTournament,
    round,
    playersColorsMap,
  } = props;

  const preparedPairs = useMemo(() => {
    const copiedPairs = [...pairs];
    const diff = round >= pairs.length ? round - pairs.length : round;
    const touchedPairs = copiedPairs.splice(0, diff);

    return [...copiedPairs, ...touchedPairs];
  }, [pairs, round]);

  return (
    <div>
      <h2>Круг {round + 1}</h2>
      <div className={styles.pairsTable}>
        {preparedPairs.map(([firstPlayer, secondPlayer]) => (
          <TournamentPair
            key={firstPlayer + secondPlayer}
            firstPlayer={firstPlayer}
            secondPlayer={secondPlayer}
            onAddScore={onAddScore}
            playersColorsMap={playersColorsMap}
          />
        ))}
      </div>
      {!isLastRound && (
        <div className={styles.nextRoundButton}>
          <Button onClick={onNextRound} fluid size="s">
            Следующий круг
          </Button>
        </div>
      )}
      <div>
        <Button
          onClick={onOverTournament}
          fluid
          size="s"
          type="secondary"
          confirmOk="Завершить"
          confirmText="Вы уверены что хотите завершить турнир?"
        >
          Завершить турнир
        </Button>
      </div>
    </div>
  );
};
