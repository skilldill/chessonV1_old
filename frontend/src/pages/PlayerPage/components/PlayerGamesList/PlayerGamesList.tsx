import { FC, useCallback } from 'react';
import styles from './PlayerGamesList.module.css';
import { GameListDto } from 'core/api';
import cn from 'classnames';
import { getMinutesBySeconds } from 'utils/time.utils';
import { Avatars, GameItemSkeleton } from 'shared/components';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useNavigate } from 'react-router-dom';

export interface PlayerGamesListProps {
    games: GameListDto[];
    loading?: boolean;
}

export const PlayerGamesList: FC<PlayerGamesListProps> = (props) => {
    const { games, loading } = props;
    const navigateTo = useNavigate();

    const openGame = useCallback((gameId: string) => {
        navigateTo(ROUTE_NAMES.game.replace(':gameId', gameId));
    }, []);

    return (
        <div className={styles.gamesList}>
            <div className={styles.gamesListHeader}>
                <div className={styles.gamesCount}>
                    <p>
                        Сыгранные партии{' '}
                        <span className={styles.count}>{games.length}</span>
                    </p>
                </div>
            </div>

            <div className={cn([styles.items, 'scrollbar'])}>
                {loading &&
                    Array.from(Array(5).keys()).map((_, i) => (
                        <div
                            className={cn([styles.item, styles.itemSekelton])}
                            key={i}
                        >
                            <GameItemSkeleton />
                        </div>
                    ))}

                {games.map((game) => (
                    <div
                        className={styles.item}
                        key={game.id}
                        onClick={() => openGame(game.id)}
                    >
                        <div>
                            <p className={styles.gameName}>
                                Партия{' '}
                                {getMinutesBySeconds(game.timeConfig.time)}+
                                {game.timeConfig.timeAdd}
                            </p>

                            <p className={styles.playerName}>
                                {game.players[0]}
                            </p>

                            <p className={styles.playerName}>
                                {game.players[1]}
                            </p>
                        </div>

                        <div className={styles.avatars}>
                            <Avatars names={game.players} size={32} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
