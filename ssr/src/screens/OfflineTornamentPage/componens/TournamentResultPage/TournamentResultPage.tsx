import { FC, useMemo } from 'react';
import styles from './TournamentResultPage.module.css';
import { OfflineTournamentResultsMap } from 'models';
import { Button } from '~shared/components';

type TournamentResultPageProps = {
  results: OfflineTournamentResultsMap;
  onClearTournamentData: () => void;
};

export const TournamentResultPage: FC<TournamentResultPageProps> = (props) => {
  const { results, onClearTournamentData } = props;

  const resultsTable = useMemo(
    () =>
      Object.keys(results)
        .map((playerName) => {
          const playerAllScores = results[playerName].reduce(
            (prev, next) => prev + next,
            0
          );
          return [playerName, ...results[playerName], playerAllScores];
        })
        .sort((a, b) => {
          if ((a[a.length - 1] as number) > (b[b.length - 1] as number))
            return -1;
          if ((a[a.length - 1] as number) < (b[a.length - 1] as number))
            return 1;

          return 0;
        })
        .filter((row) => row[0] !== '-'),
    [results]
  );

  const templateHeaderTable = useMemo(
    () => Array(resultsTable[0].length - 2).fill(1),
    [resultsTable]
  );

  return (
    <div className={styles.tourmentResults}>
      <h2>Результаты турнира</h2>
      <div className={styles.resultsTable}>
        <div
          className={styles.resultsTableRow}
          style={{
            gridTemplateColumns: `200px repeat(${resultsTable.length}, 100px) 150px`,
          }}
        >
          <div className={styles.cellHead}>Имя</div>
          {templateHeaderTable.map((_, i) => (
            <div key={`round_${i}`} className={styles.cellHead}>
              Круг {i + 1}
            </div>
          ))}
          <div className={styles.cellHead}>Кол. очков</div>
        </div>
        {resultsTable.map((playerResult) => (
          <div
            className={styles.resultsTableRow}
            key={playerResult[0]}
            style={{
              gridTemplateColumns: `200px repeat(${resultsTable.length}, 100px) 150px`,
            }}
          >
            {playerResult.map((cellData, i) => (
              <div key={`${playerResult[0]}_cell_${i}`} className={styles.cell}>
                {cellData}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.clearButtonBlock}>
        <Button
          onClick={onClearTournamentData}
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
