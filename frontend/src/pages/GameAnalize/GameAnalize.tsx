import { FC, useEffect } from 'react';
import styles from './GameAnalize.module.css';
import { useParams } from 'react-router-dom';
import { useGames } from 'hooks';
import { GameAnalizeField } from './components';

export const GameAnalize: FC = () => {
    const { gameId } = useParams<{ gameId: string }>();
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
