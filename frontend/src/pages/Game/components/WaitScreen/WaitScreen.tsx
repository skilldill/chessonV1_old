import { FC, useCallback } from 'react';
import styles from './WaitScreen.module.css';
import { Button } from 'shared/components';

type WaitScreenProps = {
    roomId: string;
    isAuthorRoom: boolean;

    onRegForGame: () => void;
    onRegForWatch: () => void;
    onBack: () => void;
};

export const WaitScreen: FC<WaitScreenProps> = (props) => {
    const {
        roomId,
        isAuthorRoom,

        onRegForGame,
        onBack,
    } = props;

    const handleCopyLink = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(
                `${window.location.origin}/room/${roomId}`
            );
        } catch (error) {
            console.error(error);
            alert('Ошибка при копировании ссылки, скопируйте ссылку вручную');
        }
    }, [roomId]);

    return (
        <div className={styles.waitPage}>
            {isAuthorRoom ? (
                <>
                    <p className={styles.refTextLabel}>
                        Скопируйте ссылку и отправьте сопернику
                    </p>
                    <p className={styles.refText}>
                        {`${window.location.origin}/room/${roomId}`}
                    </p>
                    <Button fluid onClick={handleCopyLink}>
                        Копировать ссылку
                    </Button>
                </>
            ) : (
                <Button fluid onClick={onRegForGame}>
                    Войти в игру
                </Button>
            )}

            <Button fluid onClick={onBack}>
                Вернуться на главную
            </Button>
        </div>
    );
};
