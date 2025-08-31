import { FC, useCallback } from 'react';
import styles from './OffersNewGameList.module.css';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { OfferNewGameDto } from 'core/api/PlayersApiService';
import { PlayerInfo } from 'core/components/PlayerInfo';
import { getMatchTypeByTime, getMinutesBySeconds } from 'utils/time.utils';
import { SwordSVG } from 'shared/icons';
import { useNotifications } from 'core/context/Notifications/useNotifications';

export interface OffersNewGameListProps {
    offersNewGame: OfferNewGameDto[];
}

export const OffersNewGameList: FC<OffersNewGameListProps> = (props) => {
    const { offersNewGame } = props;

    const navigateTo = useNavigate();
    const { clearOffersNewGame } = useNotifications();

    const openOffer = useCallback((roomId: string) => {
        clearOffersNewGame();
        navigateTo(ROUTE_NAMES.room.replace(':roomId', roomId));
    }, []);

    return (
        <div className={styles.offersNewGameList}>
            <div className={styles.сontent}>
                <p className={styles.title}>Предложения игры</p>
                {offersNewGame.map((offer) => (
                    <div
                        key={offer.nickname}
                        className={styles.item}
                        onClick={() => openOffer(offer.roomId)}
                    >
                        <PlayerInfo
                            name={offer.nickname}
                            rating={offer.rating}
                            country={offer.country}
                            controls={() => (
                                <div className={styles.matchInfo}>
                                    <SwordSVG
                                        color="#3E3F4F"
                                        width={18}
                                        height={18}
                                    />
                                    <div>
                                        <p>{getMatchTypeByTime(offer.time)}</p>
                                        <p>
                                            {getMinutesBySeconds(offer.time)} +{' '}
                                            {offer.timeAdd}
                                        </p>
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
