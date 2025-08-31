import { FC, useCallback } from 'react';
import styles from './RequestsList.module.css';
import { PlayerListDto } from 'core/api/PlayersApiService';
import { PlayerInfo } from 'core/components/PlayerInfo';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useNotifications } from 'core/context/Notifications/useNotifications';

export interface RequestsListProps {
    friendsApproves: PlayerListDto[];
}

export const RequestsList: FC<RequestsListProps> = (props) => {
    const { friendsApproves } = props;

    const navigateTo = useNavigate();
    const { clearOffersNewFriends } = useNotifications();

    const openPlayer = useCallback((nickname: string) => {
        clearOffersNewFriends();
        navigateTo(ROUTE_NAMES.player.replace(':nickname', nickname));
    }, []);

    return (
        <div className={styles.requestsList}>
            <div className={styles.requestsListContent}>
                <p className={styles.title}>Заявки в друзья</p>
                {friendsApproves.map((friendForApprove) => (
                    <div
                        key={friendForApprove.nickname}
                        className={styles.item}
                        onClick={() => openPlayer(friendForApprove.nickname)}
                    >
                        <PlayerInfo
                            name={friendForApprove.nickname}
                            showRating={false}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
