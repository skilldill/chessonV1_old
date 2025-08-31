import { FC, useCallback, useState } from 'react';
import { CloseSVG, ProfileCircleSVG } from '~shared/icons';
import styles from './CreateTournamentPage.module.css';

type TournamentPlayerRowProps = {
  playerName: string;
  onRemove: (playerName: string) => void;
};

export const TournamentPlayerRow: FC<TournamentPlayerRowProps> = (props) => {
  const { playerName, onRemove } = props;

  const [showControls, setShowControls] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setShowControls(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setShowControls(false);
  }, []);

  return (
    <div
      className={styles.playerRow}
      onMouseMove={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.playerRowName}>
        <ProfileCircleSVG color="var(--color-blue-800)" />
        <p className={styles.playerName}>{playerName}</p>
      </div>
      {showControls && (
        <div className={styles.playerRowControls}>
          <CloseSVG
            color="var(--color-blue-800)"
            onClick={() => onRemove(playerName)}
          />
        </div>
      )}
    </div>
  );
};
