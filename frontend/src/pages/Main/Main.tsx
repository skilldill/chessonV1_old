import { ROOM_CREATE_CONFIGS } from 'constants/time.consts';
import { useRoom } from 'hooks';
import { FC } from 'react';
import {
    ConfigTiles,
    GameList,
    MobileInfo,
    NewsBlock,
    PlayersList,
} from './components';
import styles from './Main.module.css';
import { CustomGames } from './components/CustomGames';
import { useProfile } from 'core/context/Profile/useProfile';
import { MainMobileLayout } from './components/MainMobileLayout';

export const Main: FC = () => {
    const { profile } = useProfile();
    const { createRoom, randomRoom, randomRoomWithRatings } = useRoom();

    const handleSearchRandomRoom = (time: number, timeAdd: number) => {
        if (!!profile) randomRoomWithRatings({ time, timeAdd });
        else randomRoom({ time, timeAdd });
    };

    const handleCreateRoom = (time: number, timeAdd: number) => {
        createRoom({ time, timeAdd });
    };

    return (
        <div className={styles.main}>
            <div className={styles.mainContent}>
                <div className={styles.mainContentTop}>
                    <NewsBlock />
                </div>

                <div className={styles.mainContentBody}>
                    <div className={styles.sideBlock}>
                        <h2 className={styles.sideTitle}>Лучшие игроки</h2>

                        <PlayersList />
                    </div>

                    <div className={styles.centerBlock}>
                        <MainMobileLayout>
                            <div className={styles.logo}>
                                <div className={styles.logoIcon} />
                                <div className={styles.logoText} />
                            </div>

                            <div className={styles.mobileInfo}>
                                <MobileInfo />
                            </div>

                            <div className={styles.timesBlock}>
                                <ConfigTiles
                                    times={ROOM_CREATE_CONFIGS}
                                    onCreateRoom={handleSearchRandomRoom}
                                />
                            </div>
                            <CustomGames onCreateFriend={handleCreateRoom} />
                        </MainMobileLayout>
                    </div>

                    <div className={styles.sideBlock}>
                        <h2 className={styles.sideTitle}>Сыгранные партии</h2>

                        <GameList />
                    </div>
                </div>
            </div>
        </div>
    );
};
