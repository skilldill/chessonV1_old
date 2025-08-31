import { FC, ReactNode, useCallback } from 'react';
import styles from './FriendsList.module.css';
import { PlayerListDto } from 'core/api/PlayersApiService';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { PlayerInfo } from 'core/components';
import cn from 'classnames';
import { PlayerInfoSkeleton } from 'shared/components';

export interface FriendsListProps {
    friends: PlayerListDto[];
    loading: boolean;
    title?: string;
    itemControls?: (nickname: string) => ReactNode;
}

export const FriendsList: FC<FriendsListProps> = (props) => {
    const { friends, loading, itemControls, title = 'Друзья' } = props;

    const navigateTo = useNavigate();

    const openPlayer = useCallback((nickname: string) => {
        navigateTo(ROUTE_NAMES.player.replace(':nickname', nickname));
    }, []);

    return (
        <div className={cn([styles.friends, 'scrollbar'])}>
            <div className={styles.friendsCount}>
                <p>
                    {title}{' '}
                    <span className={styles.count}>{friends.length}</span>
                </p>
            </div>
            <div className={styles.friendsList}>
                {loading &&
                    Array.from(Array(5).keys()).map((_, i) => (
                        <div className={styles.item} key={i}>
                            <PlayerInfoSkeleton />
                        </div>
                    ))}

                {friends.map((player) => (
                    <div
                        className={styles.item}
                        key={player.id}
                        onClick={() => openPlayer(player.nickname)}
                    >
                        <PlayerInfo
                            name={player.nickname}
                            country={player.country}
                            rating={`${player.rating.rapid.current}${
                                player.rating.rapid.calibrated ? '' : '?'
                            }`}
                            controls={itemControls}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
