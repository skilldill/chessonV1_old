import { useGames } from 'hooks/useGames';
import { FC, useCallback, useEffect } from 'react';
import { Avatars } from 'shared/components/Avatars';
import styles from './GameList.module.css';
import cn from 'classnames';
import { getMinutesBySeconds } from 'utils/time.utils';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { GameItemSkeleton } from 'shared/components';

export const GameList: FC = () => {
    const { games, fetchLastGames, gamesLoading } = useGames();
    const navigateTo = useNavigate();

    useEffect(() => {
        fetchLastGames();
    }, []);

    const openGame = useCallback((gameId: string) => {
        navigateTo(ROUTE_NAMES.game.replace(':gameId', gameId));
    }, []);

    return (
        <div className={cn([styles.gameList, 'scrollbar'])}>
            {gamesLoading &&
                Array.from(Array(5).keys()).map((_, i) => (
                    <div
                        className={cn([styles.item, styles.itemSekelton])}
                        key={i}
                    >
                        <span className={styles.number}>{i + 1}.</span>
                        <GameItemSkeleton />
                    </div>
                ))}

            {games.map((game, i) => (
                <div
                    className={styles.item}
                    key={game.id}
                    onClick={() => openGame(game.id)}
                >
                    <span className={styles.number}>{i + 1}.</span>

                    <div>
                        <p className={styles.gameName}>
                            Партия {getMinutesBySeconds(game.timeConfig.time)}+
                            {game.timeConfig.timeAdd}
                        </p>

                        <p className={styles.playerName}>{game.players[0]}</p>

                        <p className={styles.playerName}>{game.players[1]}</p>
                    </div>

                    <div className={styles.avatars}>
                        <Avatars names={game.players} size={32} />
                    </div>
                </div>
            ))}
        </div>
    );
};
