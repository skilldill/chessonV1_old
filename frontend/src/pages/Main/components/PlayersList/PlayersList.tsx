import { FC, useCallback, useEffect } from 'react';
import styles from './PlayersList.module.css';
import cn from 'classnames';
import { usePlayers } from 'hooks/usePlayers/usePlayers';
import { PlayerInfo } from 'core/components';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { getHighRating } from 'utils/rating.utils';
import { PlayerInfoSkeleton } from 'shared/components';

export const PlayersList: FC = () => {
    const { fetchPlayers, players, playersLoading } = usePlayers();
    const navigateTo = useNavigate();

    useEffect(() => {
        fetchPlayers();
    }, []);

    const openPlayer = useCallback((nickname: string) => {
        navigateTo(ROUTE_NAMES.player.replace(':nickname', nickname));
    }, []);

    return (
        <div className={cn([styles.playersList, 'scrollbar'])}>
            {playersLoading &&
                Array.from(Array(5).keys()).map((_, i) => (
                    <div className={styles.item} key={i}>
                        <span className={styles.number}>{i + 1}.</span>
                        <PlayerInfoSkeleton />
                    </div>
                ))}

            {players.map((player, i) => (
                <div
                    className={styles.item}
                    key={player.id}
                    onClick={() => openPlayer(player.nickname)}
                >
                    <span className={styles.number}>{i + 1}.</span>
                    <PlayerInfo
                        name={player.nickname}
                        country={player.country}
                        rating={`${getHighRating(player.rating).current}${
                            getHighRating(player.rating).calibrated ? '' : '?'
                        }`}
                    />
                </div>
            ))}
        </div>
    );
};
