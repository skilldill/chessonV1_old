import { FC, useEffect } from 'react';
import styles from './GameAnalize.module.css';
import { useGames } from 'hooks';
import { GameAnalizeField } from './components';
import { useRoute } from '@tramvai/module-router';

export const GameAnalize: FC = () => {
  const route = useRoute();
  const { gameId } = route.params;
  const { fetchGame, game } = useGames();

  useEffect(() => {
    if (gameId) fetchGame(gameId);
  }, [gameId]);

  return (
    <div className={styles.GameAnalize}>
      <GameAnalizeField game={game} />
    </div>
  );
};
