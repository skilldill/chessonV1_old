import { GameType } from 'models/CreateGame.models';
import { FC, useCallback, useMemo, useState } from 'react';
import { Button, Modal } from 'shared/components';
import styles from './CustomGames.module.css';
import { MockPage } from 'shared/components/MockPage/MockPage';
import { GameWithFriend } from '../GameWithFriend';

export interface CustomGamesProps {
    onCreateFriend: (time: number, timeAdd: number) => void;
}

export const CustomGames: FC<CustomGamesProps> = (props) => {
    const { onCreateFriend } = props;

    const [showModal, setShowModal] = useState(false);
    const [gameType, setGameType] = useState<GameType>('friend');

    const openModal = useCallback((gameType: GameType) => {
        setGameType(gameType);
        setShowModal(true);
    }, []);

    const modalContent = useMemo(() => {
        switch (gameType) {
            case 'custom':
                return <MockPage />;

            case 'friend':
                return <GameWithFriend onCreate={onCreateFriend} />;

            case 'robot':
                return <MockPage />;
        }
    }, [gameType, onCreateFriend]);

    return (
        <>
            <div className={styles.customGames}>
                <div className={styles.settingCard}>
                    <div>
                        <h4 className={styles.cardTitle}>Создать игру</h4>
                        <p className={styles.cardDescription}>
                            Создайте игру со своим временем
                        </p>
                    </div>

                    <div>
                        <Button
                            fluid
                            size="s"
                            onClick={() => openModal('custom')}
                        >
                            Играть
                        </Button>
                    </div>
                </div>

                <div className={styles.settingCard}>
                    <div>
                        <h4 className={styles.cardTitle}>Играть с другом</h4>
                        <p className={styles.cardDescription}>
                            Бросьте вызов игроку из списка друзей
                        </p>
                    </div>

                    <div>
                        <Button
                            fluid
                            size="s"
                            onClick={() => openModal('friend')}
                        >
                            Играть
                        </Button>
                    </div>
                </div>

                <div className={styles.settingCard}>
                    <div>
                        <h4 className={styles.cardTitle}>
                            Играть с компьютером
                        </h4>
                        <p className={styles.cardDescription}>
                            Проверьте свои силы
                        </p>
                    </div>

                    <div>
                        <Button
                            fluid
                            size="s"
                            onClick={() => openModal('robot')}
                        >
                            Играть
                        </Button>
                    </div>
                </div>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)}>
                {modalContent}
            </Modal>
        </>
    );
};
