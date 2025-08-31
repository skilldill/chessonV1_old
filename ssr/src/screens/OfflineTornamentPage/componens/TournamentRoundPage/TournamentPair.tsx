import { FigureColor, PlayerScoreData } from 'models';
import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import styles from './TournamentRoundPage.module.css';
import { FlagSVG, HandshakeSVG } from '~shared/icons';
import { Tooltip } from '~shared/components';
import cn from 'classnames';

type TournamentPairProps = {
  firstPlayer: string;
  secondPlayer: string;
  playersColorsMap: Record<string, FigureColor[]>;
  onAddScore: (data: PlayerScoreData) => void;
};

const EMPTY_TOURNAMENT_PLAYER = '-';

export const TournamentPair: FC<TournamentPairProps> = (props) => {
  const { firstPlayer, secondPlayer, onAddScore, playersColorsMap } = props;

  const [selectedPlayer, setSelectedPlayer] = useState<string>();

  useEffect(() => {
    if (firstPlayer === EMPTY_TOURNAMENT_PLAYER) {
      setSelectedPlayer(secondPlayer);
      onAddScore({ name: secondPlayer, score: 1 });
    }

    if (secondPlayer === EMPTY_TOURNAMENT_PLAYER) {
      setSelectedPlayer(firstPlayer);
      onAddScore({ name: firstPlayer, score: 1 });
    }
  }, [firstPlayer, secondPlayer]);

  const hasEmptyPlayer = useMemo(
    () =>
      firstPlayer === EMPTY_TOURNAMENT_PLAYER ||
      secondPlayer === EMPTY_TOURNAMENT_PLAYER,
    [firstPlayer, secondPlayer]
  );

  const handleAddScore = useCallback(
    (firstPlayerScore: PlayerScoreData, secondPlayerScore: PlayerScoreData) => {
      if (hasEmptyPlayer) return;

      if (firstPlayerScore.score === 1) setSelectedPlayer(firstPlayer);

      if (secondPlayerScore.score === 1) setSelectedPlayer(secondPlayer);

      if (firstPlayerScore.score === 0.5 && secondPlayerScore.score === 0.5)
        setSelectedPlayer('draw');

      // Так сделано чтобы можно было поменять места в случае ошибки
      onAddScore(firstPlayerScore);
      onAddScore(secondPlayerScore);
    },
    [hasEmptyPlayer]
  );

  return (
    <div className={styles.tournamentPair}>
      <div
        className={styles.playerBlock}
        onClick={() =>
          handleAddScore(
            { name: firstPlayer, score: 1 },
            { name: secondPlayer, score: 0 }
          )
        }
      >
        {firstPlayer !== EMPTY_TOURNAMENT_PLAYER ? (
          <Tooltip text={`Победил ${firstPlayer}`}>
            <FlagSVG
              color={
                selectedPlayer === firstPlayer
                  ? 'var(--color-blue-800)'
                  : 'var(--color-grey-300)'
              }
            />
          </Tooltip>
        ) : (
          <div />
        )}
        <div className={styles.playerNameBlock}>
          <p className={styles.playerName}>{firstPlayer}</p>
          {hasEmptyPlayer ? (
            <div style={{ width: 24 }}></div>
          ) : (
            <div
              className={cn([
                `king-${
                  playersColorsMap[firstPlayer][
                    playersColorsMap[firstPlayer].length - 1
                  ]
                }`,
                styles.figure,
              ])}
            />
          )}
        </div>
      </div>

      <div className={styles.drawButton}>
        {!hasEmptyPlayer && (
          <Tooltip text="Ничья">
            <HandshakeSVG
              onClick={() =>
                handleAddScore(
                  { name: firstPlayer, score: 0.5 },
                  { name: secondPlayer, score: 0.5 }
                )
              }
              color={
                selectedPlayer === 'draw'
                  ? 'var(--color-blue-800)'
                  : 'var(--color-grey-300)'
              }
            />
          </Tooltip>
        )}
      </div>

      <div
        className={styles.playerBlock}
        onClick={() =>
          handleAddScore(
            { name: firstPlayer, score: 0 },
            { name: secondPlayer, score: 1 }
          )
        }
      >
        <div className={styles.playerNameBlock}>
          {hasEmptyPlayer ? (
            <div style={{ width: 24 }}></div>
          ) : (
            <div
              className={cn([
                `king-${
                  playersColorsMap[secondPlayer][
                    playersColorsMap[secondPlayer].length - 1
                  ]
                }`,
                styles.figure,
              ])}
            />
          )}
          <p className={styles.playerName}>{secondPlayer}</p>
        </div>
        {secondPlayer !== EMPTY_TOURNAMENT_PLAYER ? (
          <Tooltip text={`Победил ${secondPlayer}`}>
            <FlagSVG
              color={
                selectedPlayer === secondPlayer
                  ? 'var(--color-blue-800)'
                  : 'var(--color-grey-300)'
              }
            />
          </Tooltip>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
