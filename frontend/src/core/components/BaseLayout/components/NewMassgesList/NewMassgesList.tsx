import { FC, useCallback, useMemo } from 'react';
import styles from './NewMassgesList.module.css';
import { ChatMessageListDto } from 'core/api/ChatsApiService';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { useNotifications } from 'core/context/Notifications/useNotifications';

export interface NewMassgesListProps {
    messages: ChatMessageListDto[];
}

export const NewMassgesList: FC<NewMassgesListProps> = (props) => {
    const { messages } = props;

    const title = useMemo(
        () => (messages.length > 0 ? 'Новые сообщения' : 'Новое сообщение'),
        [messages]
    );

    const navigateTo = useNavigate();
    const { clearNotificationsMessages } = useNotifications();

    const openChatWithPlayer = useCallback((playerId: string) => {
        clearNotificationsMessages();
        navigateTo(ROUTE_NAMES.chat.replace(':withPlayerId', playerId));
    }, []);

    return (
        <div className={styles.newMassgesList}>
            <div className={styles.content}>
                <p className={styles.title}>{title}</p>
                {messages.map((message) => (
                    <div
                        className={styles.item}
                        key={message.id}
                        onClick={() => openChatWithPlayer(message.playerId)}
                    >
                        <p className={styles.from}>
                            Сообщение от {message.nickname}
                        </p>
                        <a className={styles.link}>Прочитать</a>
                    </div>
                ))}
            </div>
        </div>
    );
};
